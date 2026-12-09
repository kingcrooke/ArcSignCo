#!/usr/bin/env python3
"""GWB art fixes — text-only pass (final iteration)."""
from __future__ import annotations

import runpy
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw

GWB = Path(__file__).resolve().parents[2]
ROOT = GWB.parents[1]
SRC = GWB / "scripts/slide-sources"

R = runpy.run_path(str(GWB / "scripts/repair-held-slides.py"))
load_rgb = R["load_rgb"]
replace_word_in_box = R["replace_word_in_box"]
replace_line_in_box = R["replace_line_in_box"]
sample_text_color = R["sample_text_color"]
inpaint_region = R["inpaint_region"]
draw_text = R["draw_text"]
FontSpec = R["FontSpec"]
fit_size = R["fit_size"]

R2 = runpy.run_path(str(Path(__file__).resolve().parent / "gwb-art-fixes-round2.py"))
master_png = R2["master_png"]
save_src = R2["save_src"]
paint_footer = R2["paint_footer"]
flat_plate = R2["flat_plate"]
repaint_bebas_center = R2["repaint_bebas_center"]
composite_panel = R2["composite_panel"]
stamp_pill = R2["stamp_pill"]
PAINTED_RIGHT = R2["PAINTED_RIGHT"]
PAINTED_PILL_RIGHT = R2["PAINTED_PILL_RIGHT"]
ASSETS = Path(__file__).resolve().parent / "assets"


def fix_w4_slide_13() -> None:
    """Standings row — full word HADY from main (Bebas), leave slide 11 untouched."""
    img = master_png("w4-slide-13")
    white = sample_text_color(img, (137, 444, 220, 475))
    replace_word_in_box(img, (138, 576, 202, 607), "HADY", "bebas", white)
    save_src("w4-slide-13", img)


def fix_w4_slide_16() -> None:
    """Storylines row + receipt line — re-typeset from main, no glyph surgery."""
    img = master_png("w4-slide-16")
    white = sample_text_color(img, (101, 474, 202, 504))
    replace_word_in_box(img, (98, 548, 168, 592), "HADY", "bebas", white)
    gray = sample_text_color(img, (72, 985, 520, 1025))
    replace_line_in_box(
        img,
        (72, 978, 1008, 1032),
        "AI HADY WENT ONE AND FIVE. I HAVE THE RECEIPTS.",
        "inter-semibold",
        gray,
    )
    save_src("w4-slide-16", img)


def draw_pct_bar(base: Image.Image, left_pct: float = 0.43) -> None:
    x0, x1, y0, y1 = 67, 1013, 1156, 1172
    tw = x1 - x0
    split = x0 + int(round(tw * left_pct))
    gold = (212, 175, 55)
    dark = (30, 36, 44)
    d = ImageDraw.Draw(base)
    d.rectangle([x0, y0, split, y1], fill=gold)
    d.rectangle([split, y0, x1, y1], fill=dark)


def draw_clause_center(img: Image.Image, text: str, ref: Image.Image) -> None:
    muted = sample_text_color(ref, (72, 1210, 980, 1242))
    size = fit_size("inter", text, target_h=28, min_s=20, max_s=30)
    draw_text(img, (500, 1225), text, FontSpec("inter", size, muted), anchor="mm")


def fix_vs_w9_m3() -> None:
    """Panel swap on main, then flat-wipe caption band and redraw once (no master footer paste)."""
    master = master_png("vs-w9-m3")
    base = master.copy()
    dal = load_rgb(ASSETS / "eric-DAL-4")
    composite_panel(base, dal, PAINTED_RIGHT, anchor_y=0.15)
    stamp_pill(base, master, PAINTED_PILL_RIGHT)

    flat_plate(base, (32, 1005, 968, 1248))
    base.paste(master.crop((32, 1084, 968, 1154)), (32, 1084))
    draw_pct_bar(base, left_pct=0.43)
    repaint_bebas_center(
        base,
        "STAFFORD'S ARM VS PRESCOTT'S COOL",
        y_center=1048,
        clear=(48, 1018, 952, 1078),
    )
    inpaint_region(base, (32, 1192, 968, 1245))
    draw_clause_center(base, "STAFFORD VS PRESCOTT · KAYSER HUNTS THE UPSET", master)
    inpaint_region(base, (360, 1330, 700, 1380))
    base.paste(master.crop((32, 1258, 360, 1298)), (32, 1258))
    base.paste(master.crop((700, 1258, 968, 1298)), (700, 1258))
    save_src("vs-w9-m3", base)


def fix_vs_clause(card_id: str, clause: str, *, use_master_panels: bool = False) -> None:
    """Single footer line in live chrome style; wipe any stacked/ghost clause ink."""
    if use_master_panels:
        img = master_png(card_id)
    else:
        path = SRC / f"{card_id}.png"
        img = load_rgb(path) if path.is_file() else master_png(card_id)
    ref = master_png(card_id)
    inpaint_region(img, (28, 1148, 990, 1250))
    draw_clause_center(img, clause, ref)
    save_src(card_id, img)


def main() -> None:
    fix_w4_slide_13()
    fix_w4_slide_16()
    fix_vs_w9_m3()
    fix_vs_clause("vs-w11-m1", "HERBERT VS STROUD · WINNER LEAVES 5-6 OR 6-5", use_master_panels=True)
    fix_vs_clause("vs-w11-m2", "WARD VS ALLEN · WINNER LEAVES 7-4", use_master_panels=True)
    fix_vs_clause("vs-w11-m3", "MCCARTHY VS RODGERS · HADY DEFENDS FIRST PLACE")
    fix_vs_clause("vs-w11-m4", "NIX VS BURROW · SOMEBODY LEAVES 4-7")
    print("text-only fixes done")


if __name__ == "__main__":
    main()