#!/usr/bin/env python3
"""GWB art fixes round 2 — restore main layouts, reuse clean panels, fix W12 assets."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

GWB = Path(__file__).resolve().parents[2]
ROOT = GWB.parents[1]
SRC = GWB / "scripts/slide-sources"
ASSETS = Path(__file__).resolve().parent / "assets"
W12_ASSETS = GWB / "scripts/w12-preview-cards/assets"
W12_LOSERS = GWB / "scripts/w12-result-cards/assets"
FONT_DIR = GWB / "scripts/fonts-local"
FONT_SB = FONT_DIR / "Inter-SemiBold.ttf"

PREVIEW_LEFT = (61, 321, 477, 959, 15)
PREVIEW_RIGHT = (542, 326, 981, 998, 14)
LEFT_CLEAN = (61, 395, 477, 959)
RIGHT_CLEAN = (542, 400, 981, 998)
PAINTED_RIGHT = (522, 380, 952, 980, 14)
PAINTED_PILL_RIGHT = (692, 395, 849, 436, 16)
PILL_LEFT = (213, 337, 324, 378, 16)
PILL_RIGHT = (683, 345, 840, 386, 16)


def master_png(card_id: str) -> Image.Image:
    rel = f"apps/gwb/scripts/slide-sources/{card_id}.png"
    data = subprocess.check_output(["git", "show", f"main:{rel}"], cwd=ROOT)
    tmp = Path("/tmp/gwb-main") / f"{card_id}.png"
    tmp.parent.mkdir(parents=True, exist_ok=True)
    tmp.write_bytes(data)
    return Image.open(tmp).convert("RGB")


def save_src(card_id: str, img: Image.Image) -> None:
    dest = SRC / f"{card_id}.png"
    img.save(dest, optimize=True)
    print("saved", dest.name)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    paths = {
        "bebas": FONT_DIR / "BebasNeue-Regular.ttf",
        "inter": FONT_SB,
        "anton": FONT_DIR / "Anton-Regular.ttf",
    }
    return ImageFont.truetype(str(paths[name]), size)


def clear_box(img: Image.Image, box: tuple[int, int, int, int], pad: int = 3) -> None:
    x0, y0, x1, y1 = box
    x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
    x1, y1 = min(img.width, x1 + pad), min(img.height, y1 + pad)
    arr = np.array(img)
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
    mask = np.zeros(bgr.shape[:2], np.uint8)
    cv2.rectangle(mask, (x0, y0), (x1 - 1, y1 - 1), 255, -1)
    cleaned = cv2.inpaint(bgr, mask, 5, cv2.INPAINT_TELEA)
    img.paste(Image.fromarray(cv2.cvtColor(cleaned, cv2.COLOR_BGR2RGB)))


def hady_y_glyph(ref_slide: str = "w4-slide-11", ref_box: tuple[int, int, int, int] = (260, 695, 324, 726)) -> Image.Image:
    ref = master_png(ref_slide).crop(ref_box)
    w, h = ref.size
    return ref.crop((int(w * 0.58), 0, w, h))


def hadi_to_hady_minimal(img: Image.Image, box: tuple[int, int, int, int], y_ref: Image.Image | None = None) -> None:
    x0, y0, x1, y1 = box
    word = img.crop((x0, y0, x1, y1))
    w, h = word.size
    split = int(w * 0.72)
    had = word.crop((0, 0, split, h))
    y_gly = (y_ref or hady_y_glyph()).resize((w - split, h), Image.Resampling.LANCZOS)
    patch = Image.new("RGB", (w, h))
    patch.paste(had, (0, 0))
    patch.paste(y_gly, (split, 0))
    img.paste(patch, (x0, y0))


def replace_i_with_y(
    img: Image.Image,
    word_box: tuple[int, int, int, int],
    fill: tuple[int, int, int],
    family: str,
    size: int,
) -> None:
    x0, y0, x1, y1 = word_box
    w = x1 - x0
    i_x0 = x0 + int(w * 0.72)
    clear_box(img, (i_x0, y0, x1, y1), pad=1)
    ImageDraw.Draw(img).text((i_x0, y0), "Y", font=font(family, size), fill=fill, anchor="ls")


def fix_w4_slides() -> None:
    y_ref_white = hady_y_glyph()
    s13 = master_png("w4-slide-13")
    hadi_to_hady_minimal(s13, (138, 576, 202, 607), y_ref_white)
    save_src("w4-slide-13", s13)

    s16 = master_png("w4-slide-16")
    replace_i_with_y(s16, (102, 558, 163, 588), (255, 255, 255), "bebas", 30)
    y_gly = s16.crop((155, 558, 163, 588))
    hadi_to_hady_minimal(s16, (225, 993, 286, 1023), y_gly)
    save_src("w4-slide-16", s16)
    print("w4 slides restored")


def load_rgb(path: Path) -> Image.Image:
    return Image.open(path).convert("RGB")


def rounded_alpha(size: tuple[int, int], box: tuple[int, int, int, int, int]) -> np.ndarray:
    w, h = size
    x0, y0, x1, y1, radius = box
    sup = 4
    canvas = Image.new("L", (w * sup, h * sup), 0)
    ImageDraw.Draw(canvas).rounded_rectangle(
        [x0 * sup, y0 * sup, x1 * sup - 1, y1 * sup - 1], radius=radius * sup, fill=255
    )
    return np.array(canvas.resize((w, h), Image.Resampling.LANCZOS)).astype(np.float32) / 255.0


def cover_resize(panel: Image.Image, tw: int, th: int, anchor_y: float = 0.1) -> Image.Image:
    pw, ph = panel.size
    scale = max(tw / pw, th / ph)
    nw, nh = int(round(pw * scale)), int(round(ph * scale))
    resized = panel.resize((nw, nh), Image.Resampling.LANCZOS)
    cx = max(0, (nw - tw) // 2)
    extra = max(0, nh - th)
    cy = max(0, min(int(round(extra * anchor_y)), extra))
    return resized.crop((cx, cy, cx + tw, cy + th))


def composite_panel(base: Image.Image, panel: Image.Image, frame: tuple[int, int, int, int, int], anchor_y: float = 0.1) -> None:
    x0, y0, x1, y1, radius = frame
    tw, th = x1 - x0, y1 - y0
    photo = cover_resize(panel.convert("RGB"), tw, th, anchor_y)
    alpha = rounded_alpha(base.size, frame)
    arr = np.array(base)
    r, g, b = arr[:, :, 0].astype(int), arr[:, :, 1].astype(int), arr[:, :, 2].astype(int)
    gold = (r > 170) & (g > 130) & (b < 120) & ((r - b) > 60)
    alpha = alpha * (1.0 - gold.astype(np.float32))
    region = alpha[y0:y1, x0:x1, None]
    photo_arr = np.array(photo).astype(np.float32)
    dst = arr[y0:y1, x0:x1].astype(np.float32)
    arr[y0:y1, x0:x1] = (photo_arr * region + dst * (1.0 - region)).astype(np.uint8)
    base.paste(Image.fromarray(arr))


def stamp_pill(base: Image.Image, master: Image.Image, box: tuple[int, int, int, int, int]) -> None:
    x0, y0, x1, y1, _ = box
    alpha = rounded_alpha(base.size, box)
    arr = np.array(base)
    src = np.array(master)
    region = alpha[y0:y1, x0:x1, None]
    dst = arr[y0:y1, x0:x1].astype(np.float32)
    pat = src[y0:y1, x0:x1].astype(np.float32)
    arr[y0:y1, x0:x1] = (pat * region + dst * (1.0 - region)).astype(np.uint8)
    base.paste(Image.fromarray(arr))


def restamp_preview_pill(
    base: Image.Image, master: Image.Image, box: tuple[int, int, int, int, int]
) -> None:
    """Opaque preview name pill (border, fill, label) from master — stays above panel art."""
    x0, y0, x1, y1, radius = box
    w, h = x1 - x0, y1 - y0
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    patch = master.crop((x0, y0, x1, y1))
    base.paste(patch, (x0, y0), mask)


def render_footer_glyph(text: str, fill: tuple[int, int, int], cap: int) -> Image.Image:
    sup = 4
    fnt = ImageFont.truetype(str(FONT_SB), 22 * sup)
    w = int(fnt.getlength(text) + 20 * sup)
    canvas = Image.new("RGB", (w, 28 * sup), (0, 0, 0))
    ImageDraw.Draw(canvas).text((0, 0), text, font=fnt, fill=fill)
    arr = np.array(canvas)
    ink = arr.max(axis=2) > 16
    ys, xs = np.where(ink)
    cropped = arr[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    nw = max(1, int(round(cropped.shape[1] / sup * 0.72)))
    nh = max(1, int(round(cropped.shape[0] / sup)))
    line = Image.fromarray(cropped).resize((nw, nh), Image.Resampling.BOX)
    if line.height != cap and line.height > 0:
        line = line.resize((line.width, cap), Image.Resampling.LANCZOS)
    return line


def paint_footer(base: Image.Image, text: str, clear: tuple[int, int, int, int], x: int, baseline: int, fill: tuple[int, int, int], cap: int = 17) -> None:
    x0, y0, x1, y1 = clear
    arr = np.array(base)
    sample = arr[min(y1, base.height - 1) : min(y1 + 6, base.height), x0:x1]
    plate = tuple(int(v) for v in np.median(sample.reshape(-1, 3), axis=0))
    ImageDraw.Draw(base).rectangle([x0, y0, x1 - 1, y1 - 1], fill=plate)
    glyph = render_footer_glyph(text, fill, cap)
    top = baseline - (glyph.height - 1)
    base.paste(glyph, (x, top))


def repaint_bebas_center(base: Image.Image, text: str, y_center: int, clear: tuple[int, int, int], color: tuple[int, int, int] = (228, 185, 55)) -> None:
    clear_box(base, clear, pad=4)
    fsize = 52
    fnt = font("bebas", fsize)
    bbox = ImageDraw.Draw(base).textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    while tw > (clear[2] - clear[0] - 10) and fsize > 28:
        fsize -= 2
        fnt = font("bebas", fsize)
        bbox = ImageDraw.Draw(base).textbbox((0, 0), text, font=fnt)
        tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = base.width // 2
    y = y_center - th // 2
    ImageDraw.Draw(base).text((x, y), text, font=fnt, fill=color, anchor="mt")


def crop_clean(card: Image.Image, side: str) -> Image.Image:
    box = LEFT_CLEAN if side == "left" else RIGHT_CLEAN
    return card.crop(box)


def panel_from_main(card_id: str, side: str) -> Image.Image:
    return crop_clean(master_png(card_id), side)


def flat_plate(img: Image.Image, box: tuple[int, int, int, int]) -> None:
    x0, y0, x1, y1 = box
    arr = np.array(img)
    sample = arr[min(y1, img.height - 2) : min(y1 + 10, img.height), x0:x1]
    fill = tuple(int(v) for v in np.median(sample.reshape(-1, 3), axis=0))
    ImageDraw.Draw(img).rectangle([x0, y0, x1 - 1, y1 - 1], fill=fill)


def fix_vs_w9_m3() -> None:
    base = master_png("vs-w9-m3")
    master = base.copy()
    dal = load_rgb(ASSETS / "eric-DAL-4")
    composite_panel(base, dal, PAINTED_RIGHT, anchor_y=0.15)
    stamp_pill(base, master, PAINTED_PILL_RIGHT)
    caption = master.crop((0, 1005, 1000, 1275)).copy()
    clear_box(caption, (40, 18, 940, 74), pad=4)
    repaint_bebas_center(
        caption,
        "STAFFORD'S ARM VS PRESCOTT'S COOL",
        y_center=46,
        clear=(40, 18, 940, 74),
    )
    flat_plate(caption, (32, 175, 740, 225))
    paint_footer(
        caption,
        "STAFFORD VS PRESCOTT · KAYSER HUNTS THE UPSET",
        clear=(28, 182, 720, 218),
        x=41,
        baseline=208,
        fill=(175, 176, 181),
    )
    base.paste(caption, (0, 1005))
    base.paste(master.crop((820, 1310, 998, 1368)), (820, 1310))
    flat_plate(base, (380, 1338, 680, 1372))
    save_src("vs-w9-m3", base)


def swap_preview(card_id: str, side: str, panel: Image.Image, footer: str | None = None, anchor_y: float = 0.1) -> None:
    path = SRC / f"{card_id}.png"
    base = master_png(card_id) if not path.is_file() else load_rgb(path)
    if card_id in ("vs-w11-m1", "vs-w11-m2", "vs-w11-m3", "vs-w11-m4"):
        base = master_png(card_id)
    master = base.copy()
    frame = PREVIEW_LEFT if side == "left" else PREVIEW_RIGHT
    pill = PILL_LEFT if side == "left" else PILL_RIGHT
    composite_panel(base, panel, frame, anchor_y=anchor_y)
    stamp_pill(base, master, pill)
    if footer:
        flat_plate(base, (28, 1178, 720, 1234))
        paint_footer(base, footer, clear=(30, 1190, 720, 1228), x=41, baseline=1218, fill=(175, 176, 181))
    save_src(card_id, base)


def fix_vs_w11() -> None:
    # m1: no clean Kayser Chargers #10 standing panel in repo — leave main Stafford Rams #9
    save_src("vs-w11-m1", master_png("vs-w11-m1"))

    # m2: Mauricio Lions #16 on main — no Titans #1 standing panel
    save_src("vs-w11-m2", master_png("vs-w11-m2"))

    swap_preview(
        "vs-w11-m3",
        "left",
        panel_from_main("vs-w13-m1", "left"),
        footer="MCCARTHY VS RODGERS · HADY DEFENDS FIRST PLACE",
        anchor_y=0.08,
    )
    swap_preview(
        "vs-w11-m4",
        "left",
        panel_from_main("vs-w8-m6", "left"),
        footer="NIX VS BURROW · SOMEBODY LEAVES 4-7",
        anchor_y=0.1,
    )


def prepare_w12_assets() -> None:
    W12_ASSETS.mkdir(parents=True, exist_ok=True)

    def put(name: str, panel: Image.Image) -> None:
        panel.save(W12_ASSETS / name, quality=92)
        print("w12 asset", name)

    put("mauricio-goff.jpg", panel_from_main("vs-w11-m2", "left"))
    put("crooke-stroud.jpg", panel_from_main("vs-w13-m1", "right"))
    put("kayser-stafford.jpg", panel_from_main("vs-w9-m3", "left"))
    put("hady-mccarthy.jpg", panel_from_main("vs-w13-m1", "left"))
    put("matt-allen.jpg", panel_from_main("vs-w11-m2", "right"))
    put("danny-lawrence.jpg", panel_from_main("vs-w11-m5", "left"))
    put("steven-daniels.jpg", panel_from_main("vs-w11-m6", "left"))
    put("frankie-burrow.jpg", panel_from_main("vs-w11-m4", "right"))
    put("eric-prescott.jpg", panel_from_main("vs-w11-m5", "right"))
    put("manny-caleb.jpg", panel_from_main("vs-w13-m5", "left"))

    watson = load_rgb(W12_LOSERS / "results-w12-m3-loser.jpg")
    put("narking-watson.jpg", watson)

    # No standing Jamil Buccaneers #6 panel — placeholder from main Danny matchup right (flag in PR)
    jamil_main = panel_from_main("vs-w11-m3", "right")
    put("jamil-mayfield.jpg", jamil_main)


def main() -> None:
    fix_w4_slides()
    fix_vs_w9_m3()
    fix_vs_w11()
    prepare_w12_assets()
    print("round2 source fixes done")


if __name__ == "__main__":
    main()