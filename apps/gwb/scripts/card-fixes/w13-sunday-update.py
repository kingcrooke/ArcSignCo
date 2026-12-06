#!/usr/bin/env python3
"""GWB Week 13 Sunday preview fix: m2 Purdy, m6 Love."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

from PIL import Image

CARD = Path(__file__).resolve().parent
GWB = CARD.parents[1]
SRC = GWB / "scripts/slide-sources"
W13 = CARD / "w13-sunday"

sys.path.insert(0, str(GWB / "scripts/card-fixes"))
from shared_panels import cover_paste

R = runpy.run_path(str(GWB / "scripts/repair-held-slides.py"))
load_rgb = R["load_rgb"]
replace_word_in_box = R["replace_word_in_box"]
sample_text_color = R["sample_text_color"]

# Inner buffalo art (below name pill, inside gold frame)
PANEL_LEFT = (78, 318, 458, 1005)
PANEL_RIGHT = (555, 345, 915, 998)
ORIG_M2 = Path("/tmp/m2-orig.png")
NARKING_PILL_BOX = (748, 276, 902, 306)
M2_BOTTOM_STRIP = (38, 1175, 430, 1242)
M2_MILTON_WORD = (124, 1218, 196, 1234)
M6_QB_LINE = (63, 1165, 370, 1182)
M6_DAK_WORD = (63, 1165, 108, 1182)
MAURICIO_NAME_BOX = (38, 1068, 210, 1092)


def save(img: Image.Image, name: str) -> Path:
    dest = SRC / name
    img.save(dest, optimize=True)
    print("saved", dest)
    return dest


def recolor_mauricio_name_bar(base: Image.Image) -> None:
    import numpy as np

    gold = np.array(
        sample_text_color(load_rgb(SRC / "vs-w13-m1.png"), (56, 1068, 200, 1092))
    )
    x0, y0, x1, y1 = MAURICIO_NAME_BOX
    arr = np.array(base)
    region = arr[y0:y1, x0:x1]
    mask = region.max(axis=2) > 200
    region[mask] = gold
    base.paste(Image.fromarray(arr))


def patch_m2() -> None:
    base = load_rgb(SRC / "vs-w13-m2.png")
    panel = Image.open(
        Path("/opt/cursor/artifacts/assets/w13-m2-narking-purdy-panel-v2.jpg")
    ).convert("RGB")
    cover_paste(base, panel, PANEL_RIGHT)
    if ORIG_M2.is_file():
        orig = load_rgb(ORIG_M2)
        x0, y0, x1, y1 = NARKING_PILL_BOX
        base.paste(orig.crop((x0, y0, x1, y1)), (x0, y0))
        sx0, sy0, sx1, sy1 = M2_BOTTOM_STRIP
        base.paste(orig.crop((sx0, sy0, sx1, sy1)), (sx0, sy0))
    recolor_mauricio_name_bar(base)

    muted = sample_text_color(base, M2_MILTON_WORD)
    replace_word_in_box(base, M2_MILTON_WORD, "PURDY", "inter-semibold", muted)
    save(base, "vs-w13-m2.png")


def patch_m6() -> None:
    base = load_rgb(SRC / "vs-w13-m6.png")
    panel = Image.open(
        Path("/opt/cursor/artifacts/assets/w13-m6-eric-love-panel.jpg")
    ).convert("RGB")
    cover_paste(base, panel, PANEL_LEFT)

    muted = sample_text_color(base, M6_QB_LINE)
    replace_word_in_box(base, M6_DAK_WORD, "LOVE", "inter-semibold", muted)
    save(base, "vs-w13-m6.png")


def main() -> None:
    patch_m2()
    patch_m6()


if __name__ == "__main__":
    main()