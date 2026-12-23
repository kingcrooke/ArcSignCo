#!/usr/bin/env python3
"""GWB Week 13 Sunday preview fix: m2 Purdy, m6 Love.

Rebuilds both cards from the pre-PR masters on main (clean type, pills, frames).
Buffalo art is cover-scaled into the rounded gold frame. Name pills are stamped
back from the master. Footer lines are redrawn in full.
"""
from __future__ import annotations

import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

CARD = Path(__file__).resolve().parent
GWB = CARD.parents[1]
ROOT = GWB.parents[1]
SRC = GWB / "scripts/slide-sources"
ART = CARD / "w13-sunday"
FONT_SB = Path("/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf")
if not FONT_SB.is_file():
    FONT_SB = GWB / "scripts/fonts-local/Inter-SemiBold.ttf"

# Inner photo rects (exclusive x1/y1), inside the gold stroke.
# Radius matches the frame's inner corner.
FRAMES = {
    "m2-right": (542, 326, 981, 998, 14),
    "m6-left": (61, 321, 477, 959, 15),
}
# Opaque name pills copied off the master (exclusive x1/y1, corner radius).
PILLS = {
    "m2-right": (683, 345, 840, 386, 16),
    "m6-left": (213, 337, 324, 378, 16),
}
# Footer ink: left x, cap bottom y. Measured on the main masters.
FOOTERS = {
    "m2": {
        "text": "GOFF VS PURDY · ONE WIN FROM IN",
        "x": 41,
        "baseline": 1230,
        "cap": 17,
        "fill": (175, 176, 181),
        "clear": (30, 1204, 380, 1238),
    },
    "m6": {
        "text": "LOVE VS BURROW · 6-6 VS ELIMINATED",
        "x": 62,
        "baseline": 1181,
        "cap": 16,
        "fill": (163, 167, 178),
        "clear": (48, 1156, 450, 1192),
    },
}
# Inter SemiBold rendered large, then condensed to the master letter width.
FONT_SIZE = 24
FONT_SCALE_X = 0.72


def master_from_main(card_id: str) -> Image.Image:
    rel = f"apps/gwb/scripts/slide-sources/{card_id}.png"
    data = subprocess.check_output(["git", "show", f"main:{rel}"], cwd=ROOT)
    tmp = Path("/tmp/w13qa") / f"{card_id}-main.png"
    tmp.parent.mkdir(parents=True, exist_ok=True)
    tmp.write_bytes(data)
    return Image.open(tmp).convert("RGB")


def rounded_alpha(size: tuple[int, int], box: tuple[int, int, int, int], radius: int) -> np.ndarray:
    w, h = size
    sup = 4
    canvas = Image.new("L", (w * sup, h * sup), 0)
    x0, y0, x1, y1 = box
    ImageDraw.Draw(canvas).rounded_rectangle(
        [x0 * sup, y0 * sup, x1 * sup - 1, y1 * sup - 1],
        radius=radius * sup,
        fill=255,
    )
    small = canvas.resize((w, h), Image.Resampling.LANCZOS)
    return np.array(small).astype(np.float32) / 255.0


def cover_resize(panel: Image.Image, tw: int, th: int, anchor_y: float) -> Image.Image:
    panel = panel.convert("RGB")
    pw, ph = panel.size
    scale = max(tw / pw, th / ph)
    nw, nh = int(round(pw * scale)), int(round(ph * scale))
    resized = panel.resize((nw, nh), Image.Resampling.LANCZOS)
    cx = max(0, (nw - tw) // 2)
    extra = max(0, nh - th)
    cy = int(round(extra * anchor_y))
    cy = max(0, min(cy, extra))
    return resized.crop((cx, cy, cx + tw, cy + th))


def composite_frame(
    base: Image.Image,
    panel: Image.Image,
    box: tuple[int, int, int, int, int],
    anchor_y: float,
) -> None:
    x0, y0, x1, y1, radius = box
    tw, th = x1 - x0, y1 - y0
    photo = cover_resize(panel, tw, th, anchor_y)
    alpha = rounded_alpha(base.size, (x0, y0, x1, y1), radius)
    # Keep the gold stroke. Strong gold stays; soft fringe blends.
    arr = np.array(base)
    r, g, b = arr[:, :, 0].astype(int), arr[:, :, 1].astype(int), arr[:, :, 2].astype(int)
    gold = (r > 170) & (g > 130) & (b < 120) & ((r - b) > 60)
    alpha = alpha * (1.0 - gold.astype(np.float32))
    region = alpha[y0:y1, x0:x1, None]
    photo_arr = np.array(photo).astype(np.float32)
    dst = arr[y0:y1, x0:x1].astype(np.float32)
    blended = photo_arr * region + dst * (1.0 - region)
    arr[y0:y1, x0:x1] = blended.astype(np.uint8)
    base.paste(Image.fromarray(arr))


def stamp_pill(base: Image.Image, master: Image.Image, box: tuple[int, int, int, int, int]) -> None:
    x0, y0, x1, y1, radius = box
    alpha = rounded_alpha(base.size, (x0, y0, x1, y1), radius)
    arr = np.array(base)
    src = np.array(master)
    region = alpha[y0:y1, x0:x1, None]
    dst = arr[y0:y1, x0:x1].astype(np.float32)
    pat = src[y0:y1, x0:x1].astype(np.float32)
    blended = pat * region + dst * (1.0 - region)
    arr[y0:y1, x0:x1] = blended.astype(np.uint8)
    base.paste(Image.fromarray(arr))


def render_footer(text: str, fill: tuple[int, int, int], cap: int) -> Image.Image:
    sup = 4
    font = ImageFont.truetype(str(FONT_SB), FONT_SIZE * sup)
    width = int(font.getlength(text) + 24 * sup)
    height = FONT_SIZE * sup * 2
    canvas = Image.new("RGB", (width, height), (0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    draw.text((0, 0), text, font=font, fill=fill)
    arr = np.array(canvas)
    ink = arr.max(axis=2) > 16
    ys, xs = np.where(ink)
    cropped = arr[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    nh = max(1, int(round(cropped.shape[0] / sup)))
    nw = max(1, int(round(cropped.shape[1] / sup * FONT_SCALE_X)))
    line = Image.fromarray(cropped).resize((nw, nh), Image.Resampling.BOX)
    ink = np.array(line).max(axis=2) > 18
    ys, xs = np.where(ink)
    glyph = line.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))
    if glyph.height != cap and glyph.height > 0:
        glyph = glyph.resize((glyph.width, cap), Image.Resampling.LANCZOS)
    return glyph


def paint_footer(base: Image.Image, spec: dict) -> None:
    x0, y0, x1, y1 = spec["clear"]
    arr = np.array(base)
    # Flat near-black plate under the caption. Sample just below the line.
    sample = arr[y1 : min(base.height, y1 + 8), x0:x1]
    fill = tuple(int(v) for v in np.median(sample.reshape(-1, 3), axis=0))
    ImageDraw.Draw(base).rectangle([x0, y0, x1 - 1, y1 - 1], fill=fill)
    glyph = render_footer(spec["text"], spec["fill"], spec["cap"])
    top = spec["baseline"] - (glyph.height - 1)
    # Knock out near-black so only glyphs land on the plate.
    rgba = glyph.convert("RGBA")
    px = np.array(rgba)
    lum = px[:, :, :3].max(axis=2)
    px[:, :, 3] = np.clip((lum.astype(np.int16) - 24) * 3, 0, 255).astype(np.uint8)
    base.paste(Image.fromarray(px), (spec["x"], top), Image.fromarray(px[:, :, 3]))


def build(card_id: str, art_name: str, frame_key: str, anchor_y: float) -> Image.Image:
    base = master_from_main(card_id)
    master = base.copy()
    panel = Image.open(ART / art_name)
    composite_frame(base, panel, FRAMES[frame_key], anchor_y)
    stamp_pill(base, master, PILLS[frame_key])
    key = "m2" if card_id.endswith("m2") else "m6"
    paint_footer(base, FOOTERS[key])
    return base


def main() -> None:
    ART.mkdir(parents=True, exist_ok=True)
    m2 = build("vs-w13-m2", "purdy.jpg", "m2-right", anchor_y=0.22)
    m6 = build("vs-w13-m6", "love.jpg", "m6-left", anchor_y=0.18)
    for img, name in ((m2, "vs-w13-m2.png"), (m6, "vs-w13-m6.png")):
        dest = SRC / name
        img.save(dest, optimize=True)
        print("saved", dest, img.size)


if __name__ == "__main__":
    main()
