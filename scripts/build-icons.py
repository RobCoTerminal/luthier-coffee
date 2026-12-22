#!/usr/bin/env python3
"""Favicon and app icons: the Fraunces 'L' (SOFT 100, weight 560) on sage, with
one stone from the floor in the corner of the letter. Colours and the stone's
outline are read from src/styles/tokens.css.
Run: python3 scripts/build-icons.py   (needs fonttools, brotli; sharp via node for PNGs)
"""
import re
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
css = (ROOT / 'src/styles/tokens.css').read_text()
renk = lambda ad: re.search(rf'--{ad}:\s*(#[0-9A-Fa-f]{{6}})', css)[1]
nokta = re.findall(r'([\d.]+)% ([\d.]+)%', re.search(r'--sekil-kiremit:\s*polygon\(([^)]*)\)', css)[1])
TAS, TX, TY = 15, 35.5, 18   # the stone: size and place in the 64-unit square
tas = ' '.join(f'{TX + float(a) / 100 * TAS:.1f},{TY + float(b) / 100 * TAS:.1f}' for a, b in nokta)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}">
<rect width="{S}" height="{S}" rx="14" fill="{renk('adacayi')}"/>
<path transform="translate({tx:.2f} {ty:.2f}) scale({scale:.5f} {-scale:.5f})" fill="{renk('murekkep')}" d="{path}"/>
<polygon points="{tas}" fill="{renk('kiremit')}" stroke="{renk('kiremit')}" stroke-width="1.2" stroke-linejoin="round"/>
</svg>'''
(ROOT / 'public/favicon.svg').write_text(svg)
print('favicon.svg', len(svg), 'bytes')
