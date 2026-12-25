#!/usr/bin/env python3
"""Render the Bostanlı neighbourhood map as a themeable SVG.

Data: OpenStreetMap contributors, ODbL.
  npm run map                 fetches the bounding box once from the OSM API (one request)
  npm run map -- /path/x.osm  uses a file you already have
Output: src/assets/map/bostanli.svg (classes only, colours come from CSS).
Only redraw when the neighbourhood changes; don't hammer the API.
"""

import math, sys, tempfile, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path

BBOX = (
    "27.0950,38.4485,27.1100,38.4595"  # w,s,e,n; a little wider than VIEW so roads run off the edge
)

SHOP = (38.454437, 27.102812)  # plus code 8GC9F433+Q4
VIEW = dict(s=38.4500, n=38.4578, w=27.0950, e=27.1082)
W = 1200
K = math.cos(math.radians((VIEW["s"] + VIEW["n"]) / 2))
H = round(W * (VIEW["n"] - VIEW["s"]) / ((VIEW["e"] - VIEW["w"]) * K))
OUT = Path(__file__).resolve().parent.parent / "src/assets/map/bostanli.svg"


def P(lat, lon):
    return (
        (lon - VIEW["w"]) / (VIEW["e"] - VIEW["w"]) * W,
        (VIEW["n"] - lat) / (VIEW["n"] - VIEW["s"]) * H,
    )


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy)
    i, dmax = 0, 0
    for k in range(1, len(pts) - 1):
        if L < 1e-6:  # closed ring: measure from the shared end point
            d = math.dist(pts[k], pts[0])
        else:
            d = abs(dy * pts[k][0] - dx * pts[k][1] + x2 * y1 - y2 * x1) / L
        if d > dmax:
            i, dmax = k, d
    if dmax > tol:
        return dp(pts[: i + 1], tol)[:-1] + dp(pts[i:], tol)
    return [pts[0], pts[-1]]


def path(pts, close=False):
    # Integer coordinates, relative after the first point: at a 1200-unit
    # viewBox drawn at most 1200 px wide, rounding stays under one pixel.
    pts = dp(pts, 0.8)
    if close and len(pts) > 2:
        # One winding direction for every ring, so merged nonzero fills never cut holes.
        area = sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))
        if area < 0:
            pts = pts[::-1]
    q = []
    for x, y in pts:
        p = (round(x), round(y))
        if not q or p != q[-1]:
            q.append(p)
    if len(q) < 2:
        return ""
    num = lambda v: str(v)
    out = [f"M{q[0][0]} {q[0][1]}l"]
    parts = []
    for (ax, ay), (bx, by) in zip(q, q[1:]):
        dx, dy = bx - ax, by - ay
        parts.append(f"{dx}" + (f" {dy}" if dy >= 0 else f"{dy}"))
    body = ""
    for part in parts:
        body += part if (not body or part.startswith("-")) else " " + part
    return out[0] + body + ("z" if close else "")


def main(src):
    r = ET.parse(src).getroot()
    N = {n.get("id"): (float(n.get("lat")), float(n.get("lon"))) for n in r.findall("node")}
    groups = {k: [] for k in ("park", "water", "bldg", "path", "minor", "major", "pier")}
    coast = []
    labels = {}
    for w in r.findall("way"):
        t = {x.get("k"): x.get("v") for x in w.findall("tag")}
        pts = [P(*N[nd.get("ref")]) for nd in w.findall("nd") if nd.get("ref") in N]
        if len(pts) < 2:
            continue
        hw = t.get("highway")
        if t.get("natural") == "coastline":
            coast.append(pts)
            continue
        if (
            t.get("leisure") in ("park",)
            or t.get("landuse") in ("recreation_ground", "grass")
            or t.get("natural") in ("grassland", "wood")
        ):
            groups["park"].append(path(pts, True))
        elif t.get("natural") == "water":
            groups["water"].append(path(pts, True))
        elif "building" in t:
            groups["bldg"].append(path(pts, True))
        elif t.get("amenity") == "ferry_terminal" or t.get("man_made") == "pier":
            groups["pier"].append(path(pts, pts[0] == pts[-1]))
        elif hw in ("primary", "primary_link", "secondary", "tertiary"):
            groups["major"].append(path(pts))
        elif hw in ("residential", "living_street", "unclassified", "service"):
            groups["minor"].append(path(pts))
        elif hw in ("footway", "path", "cycleway", "pedestrian", "steps"):
            groups["path"].append(path(pts))
        if hw and t.get("name"):
            labels.setdefault(t["name"], []).append(pts)
    # sea: chain coastline (NW -> SE), water lies to its right (south-west), close via the SW corners
    coast.sort(key=lambda c: c[0][0])
    chain = [p for c in coast for p in c]
    sea = chain + [(W + 50, H + 50), (-50, H + 50), (-50, chain[0][1])]
    sx, sy = P(*SHOP)

    def label_path(name, key, reverse=False, min_len=160):
        best = max(labels.get(name, []), key=lambda p: math.dist(p[0], p[-1]), default=None)
        if not best or math.dist(best[0], best[-1]) < min_len:
            return "", ""
        pts = dp(best, 2)
        if (pts[0][0] > pts[-1][0]) != reverse:
            pts = pts[::-1]
        return f'<path id="{key}" d="{path(pts)}" fill="none"/>', key

    defs, texts = [], []
    for name, key, txt, off in (
        ("Yalı Bulvarı", "l-yali", "Yalı Bulvarı", "8%"),
        ("Girne Bulvarı", "l-girne", "Girne Bulvarı", "20%"),
        ("Cemal Gürsel Caddesi", "l-cemal", "Cemal Gürsel Cd.", "55%"),
        ("Prof. Dr. Yusuf Vardar Sokak", "l-vardar", "Prof. Dr. Yusuf Vardar Sk.", "40%"),
    ):
        d, k = label_path(name, key)
        if d:
            defs.append(d)
            texts.append(
                f'<text class="map-street"><textPath href="#{k}" startOffset="{off}">{txt}</textPath></text>'
            )

    px, py = P(38.4523377, 27.0974347)
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="map-title map-desc">',
        '<title id="map-title">Luthier ve Gitarabak atölyesi konum haritası</title>',
        '<desc id="map-desc">Bostanlı, Karşıyaka. Prof. Dr. Yusuf Vardar Sokak üzerinde, Bostanlı Vapur İskelesi’ne yaklaşık 500 metre.</desc>',
        "<defs>" + "".join(defs) + "</defs>",
        '<rect class="map-land" width="100%" height="100%"/>',
        f'<path class="map-sea" d="{path(sea, True)}"/>',
        f'<path class="map-park" d="{"".join(d for d in groups["park"] if d)}"/>',
        f'<path class="map-water" d="{"".join(d for d in groups["water"] if d)}"/>',
        f'<path class="map-bldg" d="{"".join(d for d in groups["bldg"] if d)}"/>',
        f'<path class="map-path" d="{"".join(d for d in groups["path"] if d)}"/>',
        f'<path class="map-minor" d="{"".join(d for d in groups["minor"] if d)}"/>',
        f'<path class="map-major" d="{"".join(d for d in groups["major"] if d)}"/>',
        f'<path class="map-pier" d="{"".join(d for d in groups["pier"] if d)}"/>',
        *texts,
        f'<g class="map-ferry" transform="translate({px:.1f} {py:.1f})"><circle r="9"/><text class="map-poi" x="16" y="5">Bostanlı İskelesi</text></g>',
        f'<text class="map-sea-label" x="{W * 0.12:.0f}" y="{H * 0.86:.0f}">İzmir Körfezi</text>',
        f'<g class="map-pin" transform="translate({sx:.1f} {sy:.1f})"><circle class="map-pin-halo" r="34"/><circle class="map-pin-dot" r="13"/><text class="map-pin-label" x="24" y="-22">LUTHIER</text></g>',
        f'<text class="map-credit" x="{W - 12}" y="{H - 12}" text-anchor="end">© OpenStreetMap katkıda bulunanlar</text>',
        "</svg>",
    ]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(svg))
    print(
        f"{OUT.name}: {W}x{H}, {OUT.stat().st_size / 1024:.0f} KB, buildings {len(groups['bldg'])}, roads {len(groups['major']) + len(groups['minor'])}, labels {len(texts)}"
    )


def fetch():
    url = f"https://api.openstreetmap.org/api/0.6/map?bbox={BBOX}"
    req = urllib.request.Request(url, headers={"User-Agent": "static-site-map-build/1.0"})
    dst = Path(tempfile.gettempdir()) / "bostanli.osm"
    with urllib.request.urlopen(req, timeout=60) as r:
        dst.write_bytes(r.read())
    return dst


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else fetch())
