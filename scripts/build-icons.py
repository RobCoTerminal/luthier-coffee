#!/usr/bin/env python3
"""Favicon and app icons: the Fraunces 'L' (SOFT 100, weight 560) on sage.
Run: python3 scripts/build-icons.py   (needs fonttools, brotli; sharp via node for PNGs)
"""
import subprocess, json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = Path(__file__).resolve().parent.parent
src = ROOT / 'src/assets/fonts/fraunces.woff2'
f = instantiateVariableFont(TTFont(src), {'wght': 560, 'SOFT': 100, 'WONK': 0, 'opsz': 72})
gs = f.getGlyphSet(); name = f.getBestCmap()[ord('L')]
bp = BoundsPen(gs); gs[name].draw(bp); x0, y0, x1, y1 = bp.bounds
pen = SVGPathPen(gs); gs[name].draw(pen)
w, h = x1 - x0, y1 - y0
S = 64; pad = 13; scale = (S - 2 * pad) / h
tx = (S - w * scale) / 2 - x0 * scale
ty = pad + y1 * scale  # flip y
path = pen.getCommands()
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}">
<rect width="{S}" height="{S}" rx="14" fill="#8FA79D"/>
<path transform="translate({tx:.2f} {ty:.2f}) scale({scale:.5f} {-scale:.5f})" fill="#1D1E1B" d="{path}"/>
<circle cx="{S-15}" cy="{S-15}" r="3.2" fill="#B9522B"/>
</svg>'''
(ROOT / 'public/favicon.svg').write_text(svg)
print('favicon.svg', len(svg), 'bytes')
