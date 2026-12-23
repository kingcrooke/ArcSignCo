#!/usr/bin/env python3
"""GWB art fixes round 3 — w11 QB footers + w12 m2/m3 standing panels."""
from __future__ import annotations

import runpy
import subprocess
from pathlib import Path

GWB = Path(__file__).resolve().parents[2]
ROOT = GWB.parents[1]
SRC = GWB / "scripts/slide-sources"
W12_ASSETS = GWB / "scripts/w12-preview-cards/assets"

R = runpy.run_path(str(GWB / "scripts/repair-held-slides.py"))
load_rgb = R["load_rgb"]
sample_text_color = R["sample_text_color"]
inpaint_region = R["inpaint_region"]
draw_text = R["draw_text"]
FontSpec = R["FontSpec"]
fit_size = R["fit_size"]
text_size = R["text_size"]

R2 = runpy.run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round2.py"))
master_png = R2["master_png"]
save_src = R2["save_src"]
composite_panel = R2["composite_panel"]
stamp_pill = R2["stamp_pill"]
PREVIEW_LEFT = R2["PREVIEW_LEFT"]
PILL_LEFT = R2["PILL_LEFT"]
panel_from_main = R2["panel_from_main"]
LEFT_CLEAN = R2["LEFT_CLEAN"]


# First QB word boxes on main (y≈1168, h≈20); swap prefix only to keep main typography.
W11_QB_SWAP = {
    "vs-w11-m1": ((62, 1168, 224, 1188), "HERBERT"),
    "vs-w11-m2": ((61, 1168, 143, 1188), "WARD"),
    "vs-w11-m3": ((63, 1168, 219, 1188), "MCCARTHY"),
    "vs-w11-m4": ((63, 1168, 166, 1188), "NIX"),
}


def swap_qb_clause_word(img, master, box: tuple[int, int, int, int], new_word: str) -> None:
    x0, y0, x1, y1 = box
    gray = sample_text_color(master, box)
    if sum(gray) < 120:
        gray = (175, 176, 181)
    inpaint_region(img, (x0, y0, x1, y1))
    target_h = (y1 - y0) - 2
    target_w = (x1 - x0)
    size = fit_size("inter-semibold", new_word, target_h=target_h, min_s=12, max_s=24)
    for candidate in range(size, 11, -1):
        spec = FontSpec("inter-semibold", candidate, gray)
        tw, th = text_size(new_word, spec)
        if tw <= target_w + 2 and th <= target_h + 2:
            size = candidate
            break
    draw_text(img, (x0, y0), new_word, FontSpec("inter-semibold", size, gray), anchor="ls")


W11_FULL_CLAUSE = {
    "vs-w11-m3": "MCCARTHY VS RODGERS - HADY DEFENDS FIRST PLACE",
    "vs-w11-m4": "NIX VS BURROW - SOMEBODY LEAVES 4-7",
}


def paint_main_clause(img: Image.Image, master: Image.Image, line: str) -> None:
    R2["flat_plate"](img, (28, 1162, 990, 1195))
    gray = sample_text_color(master, (62, 1165, 900, 1188))
    if sum(gray) < 120:
        gray = (175, 176, 181)
    R2["paint_footer"](
        img,
        line,
        clear=(28, 1162, 990, 1195),
        x=62,
        baseline=1185,
        fill=gray,
        cap=18,
    )


def fix_vs_w11() -> None:
    for card_id, (box, new_word) in W11_QB_SWAP.items():
        master = master_png(card_id)
        base = master.copy()
        if card_id == "vs-w11-m3":
            panel = panel_from_main("vs-w13-m1", "left")
            composite_panel(base, panel, PREVIEW_LEFT, anchor_y=0.08)
            stamp_pill(base, master, PILL_LEFT)
            paint_main_clause(base, master, W11_FULL_CLAUSE[card_id])
        elif card_id == "vs-w11-m4":
            panel = panel_from_main("vs-w8-m6", "left")
            composite_panel(base, panel, PREVIEW_LEFT, anchor_y=0.1)
            stamp_pill(base, master, PILL_LEFT)
            paint_main_clause(base, master, W11_FULL_CLAUSE[card_id])
        else:
            swap_qb_clause_word(base, master, box, new_word)
        save_src(card_id, base)


def panel_crop_standalone(card_id: str, side: str) -> Path:
    """Export clean panel crop (no pill) for w12 assets."""
    box = LEFT_CLEAN if side == "left" else R2["RIGHT_CLEAN"]
    panel = master_png(card_id).crop(box)
    out = Path("/tmp/gwb-panel-crop.png")
    panel.save(out, optimize=True)
    return out


def prepare_w12_standing_panels() -> bool:
    """Update kayser-stafford (m2). Return True if narking standing CLE #4 found."""
    W12_ASSETS.mkdir(parents=True, exist_ok=True)

    kayser = panel_from_main("vs-w11-m1", "left")
    kayser.save(W12_ASSETS / "kayser-stafford.jpg", quality=92)
    print("w12 asset kayser-stafford.jpg (from main vs-w11-m1 left)")

    # vs-w8-m6 left: standing stadium panel, hue-shifted to Browns in dec2026 flow.
    import cv2
    import numpy as np
    from PIL import Image

    def shift_cle(panel: Image.Image) -> Image.Image:
        arr = np.array(panel.convert("RGB"))
        hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV).astype(np.float32)
        sat = hsv[:, :, 1] > 45
        hsv[:, :, 0] = np.where(sat, 10, hsv[:, :, 0])
        out = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB)
        return Image.fromarray(out)

    cle_panel = shift_cle(panel_from_main("vs-w8-m6", "left"))
    # Check for standing stadium (rough: not result-card black letterbox)
    arr = np.array(cle_panel)
    bottom = arr[int(arr.shape[0] * 0.85) :, :]
    if bottom.mean() < 25:
        print("w12 m3: no standing stadium Browns #4 panel — leaving asset unchanged")
        return False

    cle_panel.save(W12_ASSETS / "narking-watson.jpg", quality=92)
    print("w12 asset narking-watson.jpg (standing CLE #4 from vs-w8-m6 left)")
    return True


def render_w12_matchups(only: tuple[int, ...]) -> None:
    script = GWB / "scripts/w12-preview-cards/render.mjs"
    only_s = ",".join(str(n) for n in only)
    subprocess.check_call(
        ["node", str(script), f"--only={only_s}"],
        cwd=GWB,
    )


def main() -> None:
    fix_vs_w11()
    has_narking = prepare_w12_standing_panels()
    to_render = [2]
    if has_narking:
        to_render.append(3)
    render_w12_matchups(tuple(to_render))
    print("round3 done", "w12-m3-rendered" if 3 in to_render else "w12-m3-needs-art")


if __name__ == "__main__":
    main()