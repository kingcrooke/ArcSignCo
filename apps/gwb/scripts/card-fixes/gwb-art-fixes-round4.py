#!/usr/bin/env python3
"""GWB art fixes round 4 — designer W4 (external), buffalo panels, centered W11 footers."""
from __future__ import annotations

import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

GWB = Path(__file__).resolve().parents[2]
ROOT = GWB.parents[1]
SRC = GWB / "scripts/slide-sources"
UPLOADS = Path("/home/ubuntu/.cursor/projects/agent-repos-ArcSignCo/uploads")
W12_ASSETS = GWB / "scripts/w12-preview-cards/assets"
ART = Path(__file__).resolve().parent / "round4-assets"
FOOTER_DEJAVU = GWB / "scripts/fonts-local/DejaVuSans-Bold.ttf"
if not FOOTER_DEJAVU.is_file():
    import shutil

    shutil.copy(
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        FOOTER_DEJAVU,
    )

# Main vs-w11 clause (DejaVu Sans Bold — matches live PNG; see dejavu-test proof).
FOOTER_FONT = FOOTER_DEJAVU
FOOTER_RENDER_PX = 28
FOOTER_X = 60
FOOTER_FILL = (160, 168, 182)
FOOTER_BASELINE = 1188
FOOTER_PLATE = (11, 13, 17)
FOOTER_CLEAR = (28, 1162, 990, 1198)
FOOTER_PROOF_CROP = (40, 1150, 960, 1200)
BAR_MAX_WIDTH = 953

R2 = __import__("runpy").run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round2.py"))
master_png = R2["master_png"]
save_src = R2["save_src"]
composite_panel = R2["composite_panel"]
stamp_pill = R2["stamp_pill"]
restamp_preview_pill = R2["restamp_preview_pill"]
PREVIEW_LEFT = R2["PREVIEW_LEFT"]
PREVIEW_RIGHT = R2["PREVIEW_RIGHT"]
PILL_LEFT = R2["PILL_LEFT"]
PILL_RIGHT = R2["PILL_RIGHT"]
flat_plate = R2["flat_plate"]
load_rgb = R2["load_rgb"]

W11_CLAUSES = {
    "vs-w11-m1": "HERBERT VS STROUD · WINNER LEAVES 5-6 OR 6-5",
    "vs-w11-m2": "WARD VS ALLEN · WINNER LEAVES 7-4",
    "vs-w11-m3": "MCCARTHY VS RODGERS · HADY DEFENDS FIRST PLACE",
    "vs-w11-m4": "NIX VS BURROW · SOMEBODY LEAVES 4-7",
}

# Main footers (for style proof diffs); middle dot matches live PNG (Tesseract often reads it as "-").
W11_MAIN_CLAUSES = {
    "vs-w11-m1": "STAFFORD VS STROUD · WINNER LEAVES 5-6 OR 6-5",
    "vs-w11-m2": "GOFF VS ALLEN · WINNER LEAVES 7-4",
    "vs-w11-m3": "MENDOZA VS RODGERS · HADY DEFENDS FIRST PLACE",
    "vs-w11-m4": "PURDY VS BURROW · SOMEBODY LEAVES 4-7",
}


def clause_width_px(text: str) -> float:
    fnt = ImageFont.truetype(str(FOOTER_FONT), FOOTER_RENDER_PX)
    return float(fnt.getlength(text))


def paint_clause_left(base: Image.Image, text: str) -> None:
    x0, y0, x1, y1 = FOOTER_CLEAR
    ImageDraw.Draw(base).rectangle([x0, y0, x1 - 1, y1 - 1], fill=FOOTER_PLATE)
    fnt = ImageFont.truetype(str(FOOTER_FONT), FOOTER_RENDER_PX)
    ImageDraw.Draw(base).text(
        (FOOTER_X, FOOTER_BASELINE),
        text,
        font=fnt,
        fill=FOOTER_FILL,
        anchor="ls",
    )


def footer_crop_mean_diff(main: Image.Image, rendered: Image.Image) -> float:
    x0, y0, x1, y1 = FOOTER_PROOF_CROP
    a = np.array(main.crop(FOOTER_PROOF_CROP))
    b = np.array(rendered.crop(FOOTER_PROOF_CROP))
    return float(np.abs(a.astype(int) - b.astype(int)).mean())


def prove_stafford_overlay() -> float:
    """Redraw main m1 clause on main master; return mean diff on footer crop."""
    main = master_png("vs-w11-m1")
    test = main.copy()
    paint_clause_left(test, W11_MAIN_CLAUSES["vs-w11-m1"])
    mean = footer_crop_mean_diff(main, test)
    out = Path("/opt/cursor/artifacts/gwb-footer-research")
    out.mkdir(parents=True, exist_ok=True)
    ref = main.crop(FOOTER_PROOF_CROP)
    band = test.crop(FOOTER_PROOF_CROP)
    combo = Image.new("RGB", (ref.width, ref.height * 2))
    combo.paste(ref, (0, 0))
    combo.paste(band, (0, ref.height))
    combo.save(out / "vs-w11-m1-stafford-proof.jpg", quality=95)
    return mean


def swap_left_panel(card_id: str, art_name: str, anchor_y: float) -> None:
    base = master_png(card_id)
    master = base.copy()
    panel = load_rgb(ART / art_name)
    composite_panel(base, panel, PREVIEW_LEFT, anchor_y=anchor_y)
    restamp_preview_pill(base, master, PILL_LEFT)
    paint_clause_left(base, W11_CLAUSES[card_id])
    save_src(card_id, base)


def refresh_w11_footer_only(card_id: str) -> None:
    path = SRC / f"{card_id}.png"
    base = load_rgb(path) if path.is_file() else master_png(card_id)
    paint_clause_left(base, W11_CLAUSES[card_id])
    save_src(card_id, base)


def fix_w11_footers_only() -> float:
    """Repaint clause lines on current vs-w11 masters; no panel changes."""
    for card_id in W11_CLAUSES:
        path = SRC / f"{card_id}.png"
        if not path.is_file():
            raise FileNotFoundError(path)
        base = load_rgb(path)
        paint_clause_left(base, W11_CLAUSES[card_id])
        save_src(card_id, base)
        w = clause_width_px(W11_CLAUSES[card_id])
        flag = " WIDER THAN 953" if w > BAR_MAX_WIDTH else ""
        print(card_id, "clause width", round(w, 1), "max", BAR_MAX_WIDTH, flag)
    return prove_stafford_overlay()


def install_w12_assets() -> None:
    ART.mkdir(parents=True, exist_ok=True)
    W12_ASSETS.mkdir(parents=True, exist_ok=True)
    pairs = [
        (UPLOADS / "buffalo-browns-4-vs-w12-m3_d466.png", W12_ASSETS / "narking-watson.jpg"),
        (UPLOADS / "buffalo-bucs-6-vs-w12-m4_7b2b.png", W12_ASSETS / "jamil-mayfield.jpg"),
    ]
    for src, dest in pairs:
        img = load_rgb(src)
        img.save(dest, quality=92)
        print("w12 asset", dest.name, img.size)


def render_w12(only: tuple[int, ...]) -> None:
    script = GWB / "scripts/w12-preview-cards/render.mjs"
    only_s = ",".join(str(n) for n in only)
    subprocess.check_call(["node", str(script), f"--only={only_s}"], cwd=GWB)


def stage_buffalo_art() -> None:
    ART.mkdir(parents=True, exist_ok=True)
    for name in (
        "buffalo-chargers-10-vs-w11-m1_1e8d.png",
        "buffalo-titans-1-vs-w11-m2_0db9.png",
    ):
        src = UPLOADS / name
        dest = ART / name
        load_rgb(src).save(dest)
        print("staged", dest.name)


def main() -> None:
    import sys

    if "--footers-only" in sys.argv:
        mean = fix_w11_footers_only()
        print("STAFFORD proof mean diff", round(mean, 4))
        return

    stage_buffalo_art()
    swap_left_panel("vs-w11-m1", "buffalo-chargers-10-vs-w11-m1_1e8d.png", anchor_y=0.10)
    swap_left_panel("vs-w11-m2", "buffalo-titans-1-vs-w11-m2_0db9.png", anchor_y=0.0)
    refresh_w11_footer_only("vs-w11-m3")
    refresh_w11_footer_only("vs-w11-m4")
    install_w12_assets()
    render_w12((3, 4))
    mean = prove_stafford_overlay()
    print("STAFFORD proof mean diff", round(mean, 4))
    print("round4 done")


if __name__ == "__main__":
    main()