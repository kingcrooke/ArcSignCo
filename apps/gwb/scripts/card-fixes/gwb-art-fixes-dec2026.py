#!/usr/bin/env python3
"""GWB art fixes Dec 2026: HADI→HADY, preview jersey/text fixes, Week 12 panel assets."""
from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

GWB = Path(__file__).resolve().parents[2]
SRC = GWB / "scripts/slide-sources"
ASSETS = Path(__file__).resolve().parent / "assets"
W12_ASSETS = GWB / "scripts/w12-preview-cards/assets"
FONT_DIR = GWB / "scripts/fonts-local"

PREVIEW_LEFT = (61, 321, 477, 959, 15)
PREVIEW_RIGHT = (542, 326, 981, 998, 14)
PAINTED_RIGHT = (522, 380, 952, 980, 14)
PAINTED_PILL_RIGHT = (692, 395, 849, 436, 16)


def load_rgb(path: Path) -> Image.Image:
    return Image.open(path).convert("RGB")


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    paths = {
        "anton": FONT_DIR / "Anton-Regular.ttf",
        "bebas": FONT_DIR / "BebasNeue-Regular.ttf",
        "inter-semibold": FONT_DIR / "Inter-SemiBold.ttf",
    }
    return ImageFont.truetype(str(paths[name]), size)


def clear_box(img: Image.Image, box: tuple[int, int, int, int], pad: int = 4) -> None:
    x0, y0, x1, y1 = box
    x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
    x1, y1 = min(img.width, x1 + pad), min(img.height, y1 + pad)
    arr = np.array(img)
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
    mask = np.zeros(bgr.shape[:2], np.uint8)
    cv2.rectangle(mask, (x0, y0), (x1 - 1, y1 - 1), 255, -1)
    cleaned = cv2.inpaint(bgr, mask, 4, cv2.INPAINT_TELEA)
    img.paste(Image.fromarray(cv2.cvtColor(cleaned, cv2.COLOR_BGR2RGB)))


def draw_text(
    img: Image.Image,
    xy: tuple[int, int],
    text: str,
    family: str,
    size: int,
    fill: tuple[int, int, int],
    anchor: str = "ls",
) -> None:
    ImageDraw.Draw(img).text(xy, text, font=font(family, size), fill=fill, anchor=anchor)


def fit_size(family: str, text: str, target_h: int) -> int:
    for size in range(12, 96):
        bbox = ImageDraw.Draw(Image.new("RGB", (4, 4))).textbbox((0, 0), text, font=font(family, size))
        if (bbox[3] - bbox[1]) > target_h:
            return max(12, size - 1)
    return 36


def replace_word(
    img: Image.Image,
    box: tuple[int, int, int, int],
    new_word: str,
    family: str,
    fill: tuple[int, int, int],
) -> None:
    x0, y0, x1, y1 = box
    clear_box(img, box, pad=6)
    size = fit_size(family, new_word, y1 - y0)
    draw_text(img, (x0, y0), new_word, family, size, fill, anchor="ls")


def rounded_alpha(size: tuple[int, int], box: tuple[int, int, int, int, int]) -> np.ndarray:
    w, h = size
    x0, y0, x1, y1, radius = box
    sup = 4
    canvas = Image.new("L", (w * sup, h * sup), 0)
    ImageDraw.Draw(canvas).rounded_rectangle(
        [x0 * sup, y0 * sup, x1 * sup - 1, y1 * sup - 1], radius=radius * sup, fill=255
    )
    return np.array(canvas.resize((w, h), Image.Resampling.LANCZOS)).astype(np.float32) / 255.0


def cover_resize(panel: Image.Image, tw: int, th: int, anchor_y: float = 0.12) -> Image.Image:
    pw, ph = panel.size
    scale = max(tw / pw, th / ph)
    nw, nh = int(round(pw * scale)), int(round(ph * scale))
    resized = panel.resize((nw, nh), Image.Resampling.LANCZOS)
    cx = max(0, (nw - tw) // 2)
    extra = max(0, nh - th)
    cy = max(0, min(int(round(extra * anchor_y)), extra))
    return resized.crop((cx, cy, cx + tw, cy + th))


def composite_panel(base: Image.Image, panel: Image.Image, frame: tuple[int, int, int, int, int]) -> None:
    x0, y0, x1, y1, radius = frame
    tw, th = x1 - x0, y1 - y0
    photo = cover_resize(panel.convert("RGB"), tw, th)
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
    x0, y0, x1, y1, _radius = box
    alpha = rounded_alpha(base.size, box)
    arr = np.array(base)
    src = np.array(master)
    region = alpha[y0:y1, x0:x1, None]
    dst = arr[y0:y1, x0:x1].astype(np.float32)
    pat = src[y0:y1, x0:x1].astype(np.float32)
    arr[y0:y1, x0:x1] = (pat * region + dst * (1.0 - region)).astype(np.uint8)
    base.paste(Image.fromarray(arr))


def paint_footer(base: Image.Image, text: str) -> None:
    clear = (40, 1188, 700, 1224)
    clear_box(base, clear, pad=0)
    draw_text(base, (41, 1198), text, "inter-semibold", 22, (175, 176, 181))


def repaint_headline(base: Image.Image, text: str) -> None:
    clear_box(base, (60, 1020, 940, 1075), pad=6)
    size = fit_size("bebas", text, 48)
    draw_text(base, (500, 1048), text, "bebas", size, (228, 185, 55), anchor="ms")


def crop_panel(card: Path, side: str) -> Image.Image:
    frame = PREVIEW_LEFT if side == "left" else PREVIEW_RIGHT
    x0, y0, x1, y1, _ = frame
    return load_rgb(card).crop((x0, y0, x1, y1))


def shift_jersey_hue(panel: Image.Image, team: str) -> Image.Image:
    arr = np.array(panel.convert("RGB"))
    hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV).astype(np.float32)
    sat = hsv[:, :, 1] > 45
    if team == "lac":
        hsv[:, :, 0] = np.where(sat, 100, hsv[:, :, 0])
    elif team == "ten":
        hsv[:, :, 0] = np.where(sat, 108, hsv[:, :, 0])
    elif team == "cle":
        hsv[:, :, 0] = np.where(sat, 10, hsv[:, :, 0])
    elif team == "tb":
        hsv[:, :, 0] = np.where(sat, 0, hsv[:, :, 0])
    out = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB)
    return Image.fromarray(out)


def paint_number(panel: Image.Image, number: str) -> Image.Image:
    im = panel.copy()
    w, h = im.size
    chest = (int(w * 0.25), int(h * 0.44), int(w * 0.75), int(h * 0.68))
    clear_box(im, chest, pad=0)
    f = font("anton", int(h * 0.15))
    d = ImageDraw.Draw(im)
    bbox = d.textbbox((0, 0), number, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x, y = w // 2 - tw // 2, int(h * 0.52) - th // 2
    for ox in range(-3, 4):
        for oy in range(-3, 4):
            d.text((x + ox, y + oy), number, font=f, fill=(0, 0, 0))
    d.text((x, y), number, font=f, fill=(255, 255, 255))
    return im


def swap_preview_panel(card_id: str, side: str, panel: Image.Image) -> None:
    path = SRC / f"{card_id}.png"
    img = load_rgb(path)
    master = img.copy()
    frame = PREVIEW_LEFT if side == "left" else PREVIEW_RIGHT
    pill = (213, 337, 324, 378, 16) if side == "left" else (683, 345, 840, 386, 16)
    composite_panel(img, panel, frame)
    stamp_pill(img, master, pill)
    img.save(path, optimize=True)


def fix_w4_hadi() -> None:
    patches = [
        ("w4-slide-11", (260, 695, 324, 726), "HADY", "bebas", (228, 185, 93)),
        ("w4-slide-13", (138, 576, 202, 607), "HADY", "bebas", (255, 255, 255)),
        ("w4-slide-16", (101, 558, 163, 588), "HADY", "bebas", (255, 255, 255)),
        ("w4-slide-16", (286, 993, 350, 1023), "HADY", "inter-semibold", (173, 174, 179)),
    ]
    for slide_id, box, word, fam, color in patches:
        path = SRC / f"{slide_id}.png"
        img = load_rgb(path)
        replace_word(img, box, word, fam, color)
        img.save(path, optimize=True)
        print("HADY", slide_id)


def fix_vs_w9_m3() -> None:
    path = SRC / "vs-w9-m3.png"
    img = load_rgb(path)
    master = img.copy()
    composite_panel(img, load_rgb(ASSETS / "eric-DAL-4"), PAINTED_RIGHT)
    stamp_pill(img, master, PAINTED_PILL_RIGHT)
    repaint_headline(img, "STAFFORD'S ARM VS PRESCOTT'S COOL")
    paint_footer(img, "STAFFORD VS PRESCOTT · KAYSER HUNTS THE UPSET")
    img.save(path, optimize=True)


def prepare_w12_assets() -> None:
    W12_ASSETS.mkdir(parents=True, exist_ok=True)

    def put(name: str, panel: Image.Image) -> None:
        panel.save(W12_ASSETS / name, quality=92)

    put("mauricio-goff.jpg", crop_panel(SRC / "vs-w11-m2.png", "left"))
    put("crooke-stroud.jpg", crop_panel(SRC / "vs-w11-m1.png", "right"))
    put("kayser-stafford.jpg", crop_panel(SRC / "vs-w11-m1.png", "left"))
    put("hady-mccarthy.jpg", crop_panel(SRC / "vs-w13-m1.png", "left"))
    put(
        "narking-watson.jpg",
        paint_number(shift_jersey_hue(crop_panel(SRC / "vs-w8-m6.png", "left"), "cle"), "4"),
    )
    put("matt-allen.jpg", crop_panel(SRC / "vs-w11-m2.png", "right"))
    put("danny-lawrence.jpg", crop_panel(SRC / "vs-w11-m5.png", "left"))
    put(
        "jamil-mayfield.jpg",
        paint_number(shift_jersey_hue(crop_panel(SRC / "vs-w11-m3.png", "right"), "tb"), "6"),
    )
    put("steven-daniels.jpg", crop_panel(SRC / "vs-w11-m6.png", "left"))
    put("frankie-burrow.jpg", crop_panel(SRC / "vs-w11-m4.png", "right"))
    put("eric-prescott.jpg", crop_panel(SRC / "vs-w11-m5.png", "right"))
    put("manny-caleb.jpg", crop_panel(SRC / "vs-w13-m5.png", "left"))


def main() -> None:
    fix_w4_hadi()
    fix_vs_w9_m3()

    kayser_herbert = paint_number(shift_jersey_hue(crop_panel(SRC / "vs-w11-m1.png", "left"), "lac"), "10")
    swap_preview_panel("vs-w11-m1", "left", kayser_herbert)

    mauricio_ward = paint_number(shift_jersey_hue(crop_panel(SRC / "vs-w11-m2.png", "left"), "ten"), "1")
    swap_preview_panel("vs-w11-m2", "left", mauricio_ward)
    img = load_rgb(SRC / "vs-w11-m2.png")
    paint_footer(img, "GOFF VS ALLEN · WINNER LEAVES 7-4")
    img.save(SRC / "vs-w11-m2.png", optimize=True)

    swap_preview_panel("vs-w11-m3", "left", crop_panel(SRC / "vs-w13-m1.png", "left"))
    img = load_rgb(SRC / "vs-w11-m3.png")
    paint_footer(img, "MCCARTHY VS RODGERS · HADY DEFENDS FIRST PLACE")
    img.save(SRC / "vs-w11-m3.png", optimize=True)

    swap_preview_panel("vs-w11-m4", "left", crop_panel(SRC / "vs-w8-m6.png", "left"))
    img = load_rgb(SRC / "vs-w11-m4.png")
    paint_footer(img, "NIX VS BURROW · SOMEBODY LEAVES 4-7")
    img.save(SRC / "vs-w11-m4.png", optimize=True)

    prepare_w12_assets()
    print("art fixes complete")


if __name__ == "__main__":
    main()