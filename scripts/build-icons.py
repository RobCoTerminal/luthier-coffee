"""Draw public/favicon.svg: the L of the name on the mint of the cup sticker, with a floor stone.

Needs fonttools and brotli. scripts/build-icons-png.mjs makes the PNG and ICO sizes from it.
"""

import re
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "src/assets/fonts/caslon-text-bold.woff2"
TOKENS = (ROOT / "src/styles/tokens.css").read_text(encoding="utf-8")
OUTPUT = ROOT / "public/favicon.svg"

SIZE = 64
PADDING = 13
STONE_SIZE, STONE_X, STONE_Y = 15, 36, 15.5


def color(name):
    return re.search(rf"--{name}:\s*(#[0-9a-fA-F]{{6}});", TOKENS)[1]


def letter(character):
    """The glyph's path data, with the transform that centres it in the icon."""
    font = TTFont(FONT)
    glyph_set = font.getGlyphSet()
    glyph = glyph_set[font.getBestCmap()[ord(character)]]
    bounds, outline = BoundsPen(glyph_set), SVGPathPen(glyph_set)
    glyph.draw(bounds)
    glyph.draw(outline)

    x_min, y_min, x_max, y_max = bounds.bounds
    scale = (SIZE - 2 * PADDING) / (y_max - y_min)
    x = (SIZE - (x_max - x_min) * scale) / 2 - x_min * scale
    y = PADDING + y_max * scale
    transform = f"translate({x:.2f} {y:.2f}) scale({scale:.5f} {-scale:.5f})"
    return outline.getCommands(), transform


def stone_points(name):
    """The stone's polygon() from tokens.css as SVG points."""
    polygon = re.search(rf"--shape-{name}:\s*polygon\(([^)]*)\)", TOKENS)[1]
    return " ".join(
        f"{STONE_X + float(x) / 100 * STONE_SIZE:.1f},{STONE_Y + float(y) / 100 * STONE_SIZE:.1f}"
        for x, y in re.findall(r"([\d.]+)% ([\d.]+)%", polygon)
    )


def main():
    outline, transform = letter("L")
    OUTPUT.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">
<rect width="{SIZE}" height="{SIZE}" rx="14" fill="{color("nane")}"/>
<path transform="{transform}" fill="{color("murekkep")}" d="{outline}"/>
<polygon points="{stone_points("kiremit")}" fill="{color("terakota")}" stroke="{color("terakota")}" stroke-width="1.2" stroke-linejoin="round"/>
</svg>""",
        encoding="utf-8",
    )
    print(f"{OUTPUT.name}: {OUTPUT.stat().st_size} bytes")


if __name__ == "__main__":
    main()
