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
FONT_SB = GWB / "scripts/fonts-local/Inter-SemiBold.ttf"

# Measured on main vs-w11-m* masters (designer PNG, 1000×1400): Inter SemiBold, no tracking squeeze.
# (W13 PR #186 uses 24px × 0.72 for smaller left-aligned caps on different cards.)
FOOTER_FONT = FONT_SB
FOOTER_RENDER_PX = 34
FOOTER_SCALE_X = 1.0
FOOTER_CAP = 20
FOOTER_FILL = (160, 168, 182)
FOOTER_BASELINE = 1187
FOOTER_CLEAR = (28, 1162, 990, 1198)

R2 = __import__("runpy").run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round2.py"))
master_png = R2["master_png"]
save_src = R2["save_src"]
composite_panel = R2["composite_panel"]
stamp_pill = R2["stamp_pill"]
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


def render_clause_glyph(text: str) -> Image.Image:
    fnt = ImageFont.truetype(str(FOOTER_FONT), FOOTER_RENDER_PX)
    width = int(fnt.getlength(text) + 20)
    height = FOOTER_RENDER_PX + 16
    canvas = Image.new("RGB", (width, height), (0, 0, 0))
    ImageDraw.Draw(canvas).text((0, 0), text, font=fnt, fill=FOOTER_FILL)
    arr = np.array(canvas)
    ink = arr.max(axis=2) > 16
    ys, xs = np.where(ink)
    glyph = Image.fromarray(arr[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1])
    nw = max(1, int(round(glyph.width * FOOTER_SCALE_X)))
    nh = glyph.height
    if FOOTER_SCALE_X != 1.0:
        glyph = glyph.resize((nw, nh), Image.Resampling.LANCZOS)
    if glyph.height != FOOTER_CAP and glyph.height > 0:
        glyph = glyph.resize((glyph.width, FOOTER_CAP), Image.Resampling.LANCZOS)
    return glyph


def paint_clause_centered(base: Image.Image, text: str) -> None:
    flat_plate(base, FOOTER_CLEAR)
    glyph = render_clause_glyph(text)
    x = (base.width - glyph.width) // 2
    top = FOOTER_BASELINE - (glyph.height - 1)
    rgba = glyph.convert("RGBA")
    px = np.array(rgba)
    lum = px[:, :, :3].max(axis=2)
    px[:, :, 3] = np.clip((lum.astype(np.int16) - 24) * 3, 0, 255).astype(np.uint8)
    base.paste(Image.fromarray(px), (x, top), Image.fromarray(px[:, :, 3]))


def swap_left_panel(card_id: str, art_name: str, anchor_y: float) -> None:
    base = master_png(card_id)
    master = base.copy()
    panel = load_rgb(ART / art_name)
    composite_panel(base, panel, PREVIEW_LEFT, anchor_y=anchor_y)
    stamp_pill(base, master, PILL_LEFT)
    paint_clause_centered(base, W11_CLAUSES[card_id])
    save_src(card_id, base)


def refresh_w11_footer_only(card_id: str) -> None:
    path = SRC / f"{card_id}.png"
    base = load_rgb(path) if path.is_file() else master_png(card_id)
    paint_clause_centered(base, W11_CLAUSES[card_id])
    save_src(card_id, base)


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


def prove_footer_style(out_dir: Path) -> dict:
    """Render main clause text on main masters; return per-card diff stats."""
    out_dir.mkdir(parents=True, exist_ok=True)
    stats = {}
    for card_id, line in W11_MAIN_CLAUSES.items():
        main = master_png(card_id)
        test = main.copy()
        paint_clause_centered(test, line)
        band_m = np.array(main.crop((40, 1155, 960, 1198)))
        band_t = np.array(test.crop((40, 1155, 960, 1198)))
        diff = np.abs(band_m.astype(int) - band_t.astype(int))
        ink = band_m.max(axis=2) > 50
        mean_ink = float(diff[ink].mean()) if ink.any() else float(diff.mean())
        stats[card_id] = {"mean_diff_on_ink": round(mean_ink, 2), "max_diff": int(diff.max())}
        combo = Image.new("RGB", (1840, band_m.shape[0]))
        combo.paste(Image.fromarray(band_m), (0, 0))
        combo.paste(Image.fromarray(band_t), (920, 0))
        combo.save(out_dir / f"{card_id}-footer-proof.jpg", quality=95)
    return stats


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
    stage_buffalo_art()
    swap_left_panel("vs-w11-m1", "buffalo-chargers-10-vs-w11-m1_1e8d.png", anchor_y=0.10)
    swap_left_panel("vs-w11-m2", "buffalo-titans-1-vs-w11-m2_0db9.png", anchor_y=0.0)
    refresh_w11_footer_only("vs-w11-m3")
    refresh_w11_footer_only("vs-w11-m4")
    install_w12_assets()
    render_w12((3, 4))
    stats = prove_footer_style(Path("/opt/cursor/artifacts/gwb-footer-research"))
    print("footer proof", stats)
    print("round4 done")


if __name__ == "__main__":
    main()