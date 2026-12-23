#!/usr/bin/env python3
"""GWB art fixes round 5 — preview pills on top, W11 m4 Broncos panel, W12 w13 layout."""
from __future__ import annotations

import subprocess
from pathlib import Path

from PIL import Image

GWB = Path(__file__).resolve().parents[2]
SRC = GWB / "scripts/slide-sources"
UPLOADS = Path("/home/ubuntu/.cursor/projects/agent-repos-ArcSignCo/uploads")
ART = Path(__file__).resolve().parent / "round4-assets"

R2 = __import__("runpy").run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round2.py"))
R4 = __import__("runpy").run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round4.py"))
master_png = R2["master_png"]
save_src = R2["save_src"]
load_rgb = R2["load_rgb"]
composite_panel = R2["composite_panel"]
restamp_preview_pill = R2["restamp_preview_pill"]
PREVIEW_LEFT = R2["PREVIEW_LEFT"]
PILL_LEFT = R2["PILL_LEFT"]
paint_clause_left = R4["paint_clause_left"]
W11_CLAUSES = R4["W11_CLAUSES"]


def restamp_left_pill_from_master(card_id: str) -> None:
    """Re-layer left pill from master chrome onto the current card (panel art stays)."""
    path = SRC / f"{card_id}.png"
    base = load_rgb(path)
    master = master_png(card_id)
    restamp_preview_pill(base, master, PILL_LEFT)
    save_src(card_id, base)


def swap_left_panel_keep_chrome(
    card_id: str, art: Path, *, anchor_y: float, repaint_footer: bool = False
) -> None:
    """Replace left preview panel only; restamp pill from pre-swap master."""
    path = SRC / f"{card_id}.png"
    base = load_rgb(path)
    master = base.copy()
    panel = load_rgb(art)
    composite_panel(base, panel, PREVIEW_LEFT, anchor_y=anchor_y)
    restamp_preview_pill(base, master, PILL_LEFT)
    if repaint_footer:
        paint_clause_left(base, W11_CLAUSES[card_id])
    save_src(card_id, base)


def stage_broncos_m4() -> Path:
    ART.mkdir(parents=True, exist_ok=True)
    src = UPLOADS / "buffalo-broncos-10-vs-w11-m4-2x3crop_b2eb.png"
    dest = ART / "buffalo-broncos-10-vs-w11-m4-2x3crop.png"
    load_rgb(src).save(dest)
    print("staged", dest.name, dest.stat().st_size)
    return dest


def render_w12_all() -> None:
    script = GWB / "scripts/w12-preview-cards/render.mjs"
    subprocess.check_call(["node", str(script)], cwd=GWB)


def main() -> None:
    restamp_left_pill_from_master("vs-w11-m1")

    broncos = stage_broncos_m4()
    swap_left_panel_keep_chrome(
        "vs-w11-m4",
        broncos,
        anchor_y=0.10,
        repaint_footer=False,
    )

    render_w12_all()
    print("round5 done")


if __name__ == "__main__":
    main()