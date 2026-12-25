"""Draw src/assets/map/bostanli.svg from OpenStreetMap data (ODbL). Colours come from CSS.

npm run map                  download the area from the OSM API
npm run map -- /path/x.osm   use a file you already have
"""

import math
import sys
import tempfile
import urllib.request
import xml.etree.ElementTree as ET
from itertools import pairwise
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent.parent / "src/assets/map/bostanli.svg"

WEST, SOUTH, EAST, NORTH = 27.0950, 38.4500, 27.1082, 38.4578
DOWNLOAD_BBOX = "27.0950,38.4485,27.1100,38.4595"  # wider, so roads run off the edge
SHOP = (38.454437, 27.102812)
FERRY = (38.4523377, 27.0974347)

WIDTH = 1200
LONGITUDE_SCALE = math.cos(math.radians((SOUTH + NORTH) / 2))
HEIGHT = round(WIDTH * (NORTH - SOUTH) / ((EAST - WEST) * LONGITUDE_SCALE))

LAYERS = ("park", "water", "bldg", "path", "minor", "major", "pier")  # bottom to top
ROADS = {
    "major": {"primary", "primary_link", "secondary", "tertiary"},
    "minor": {"residential", "living_street", "unclassified", "service"},
    "path": {"footway", "path", "cycleway", "pedestrian", "steps"},
}
# (id, name in OSM, name on the map, where the lettering starts)
STREET_LABELS = [
    ("l-yali", "Yalı Bulvarı", "Yalı Bulvarı", "8%"),
    ("l-girne", "Girne Bulvarı", "Girne Bulvarı", "20%"),
    ("l-cemal", "Cemal Gürsel Caddesi", "Cemal Gürsel Cd.", "55%"),
    ("l-vardar", "Prof. Dr. Yusuf Vardar Sokak", "Prof. Dr. Yusuf Vardar Sk.", "40%"),
]
MIN_LABEL_LENGTH = 160


def project(lat, lon):
    return (
        (lon - WEST) / (EAST - WEST) * WIDTH,
        (NORTH - lat) / (NORTH - SOUTH) * HEIGHT,
    )


def simplify(points, tolerance):
    """Douglas-Peucker."""
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    length = math.hypot(dx, dy)
    farthest, max_distance = 0, 0
    for i, (x, y) in enumerate(points[1:-1], start=1):
        if length < 1e-6:  # a closed ring has no chord to measure from
            distance = math.dist((x, y), points[0])
        else:
            distance = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / length
        if distance > max_distance:
            farthest, max_distance = i, distance
    if max_distance <= tolerance:
        return [points[0], points[-1]]
    head = simplify(points[: farthest + 1], tolerance)
    return head[:-1] + simplify(points[farthest:], tolerance)


def signed_area(ring):
    return sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]))


def path_data(points, close=False):
    """Whole, relative coordinates: at most 1200 px wide, the rounding stays under a pixel."""
    points = simplify(points, 0.8)
    # One winding direction for all rings, or overlapping shapes in a layer would cut holes.
    if close and len(points) > 2 and signed_area(points) < 0:
        points = points[::-1]

    rounded = []
    for x, y in points:
        point = (round(x), round(y))
        if not rounded or point != rounded[-1]:
            rounded.append(point)
    if len(rounded) < 2:
        return ""

    steps = [str(delta) for (x1, y1), (x2, y2) in pairwise(rounded) for delta in (x2 - x1, y2 - y1)]
    x, y = rounded[0]
    return f"M{x} {y}l" + " ".join(steps).replace(" -", "-") + ("z" if close else "")


def layer_of(tags):
    if (
        tags.get("leisure") == "park"
        or tags.get("landuse") in ("recreation_ground", "grass")
        or tags.get("natural") in ("grassland", "wood")
    ):
        return "park"
    if tags.get("natural") == "water":
        return "water"
    if "building" in tags:
        return "bldg"
    if tags.get("amenity") == "ferry_terminal" or tags.get("man_made") == "pier":
        return "pier"
    for layer, kinds in ROADS.items():
        if tags.get("highway") in kinds:
            return layer
    return None


def read_ways(source):
    """Yield (tags, projected points) for every way with at least two known nodes."""
    root = ET.parse(source).getroot()
    nodes = {
        node.get("id"): project(float(node.get("lat")), float(node.get("lon")))
        for node in root.findall("node")
    }
    for way in root.findall("way"):
        tags = {tag.get("k"): tag.get("v") for tag in way.findall("tag")}
        refs = [nd.get("ref") for nd in way.findall("nd")]
        points = [nodes[ref] for ref in refs if ref in nodes]
        if len(points) > 1:
            yield tags, points


def sea_path(coastlines):
    """The coast runs north-west to south-east with the sea to its south-west."""
    coast = [point for line in sorted(coastlines, key=lambda line: line[0][0]) for point in line]
    corners = [(WIDTH + 50, HEIGHT + 50), (-50, HEIGHT + 50), (-50, coast[0][1])]
    return path_data(coast + corners, close=True)


def street_label_path(ways):
    """The street's longest way, left to right; None if it is too short for lettering."""

    def span(points):
        return math.dist(points[0], points[-1])

    longest = max(ways, key=span, default=None)
    if longest is None or span(longest) < MIN_LABEL_LENGTH:
        return None
    points = simplify(longest, 2)
    if points[0][0] > points[-1][0]:
        points = points[::-1]
    return path_data(points)


def draw(source):
    layers = {layer: [] for layer in LAYERS}
    coastlines = []
    streets = {}
    for tags, points in read_ways(source):
        if tags.get("natural") == "coastline":
            coastlines.append(points)
            continue
        layer = layer_of(tags)
        if layer:
            is_area = layer in ("park", "water", "bldg")
            is_ring = layer == "pier" and points[0] == points[-1]
            layers[layer].append(path_data(points, close=is_area or is_ring))
        if "highway" in tags and "name" in tags:
            streets.setdefault(tags["name"], []).append(points)

    label_paths, labels = [], []
    for key, street, text, offset in STREET_LABELS:
        d = street_label_path(streets.get(street, []))
        if d is None:
            continue
        label_paths.append(f'<path id="{key}" d="{d}" fill="none"/>')
        labels.append(
            f'<text class="map-street"><textPath href="#{key}" startOffset="{offset}">{text}</textPath></text>'
        )

    shop_x, shop_y = project(*SHOP)
    ferry_x, ferry_y = project(*FERRY)
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-labelledby="map-title map-desc">',
        '<title id="map-title">Luthier ve Gitarabak atölyesi konum haritası</title>',
        '<desc id="map-desc">Bostanlı, Karşıyaka. Prof. Dr. Yusuf Vardar Sokak üzerinde, Bostanlı Vapur İskelesi’ne yaklaşık 500 metre.</desc>',
        f"<defs>{''.join(label_paths)}</defs>",
        '<rect class="map-land" width="100%" height="100%"/>',
        f'<path class="map-sea" d="{sea_path(coastlines)}"/>',
        *(f'<path class="map-{layer}" d="{"".join(paths)}"/>' for layer, paths in layers.items()),
        *labels,
        f'<g class="map-ferry" transform="translate({ferry_x:.1f} {ferry_y:.1f})"><circle r="9"/><text class="map-poi" x="16" y="5">Bostanlı İskelesi</text></g>',
        f'<text class="map-sea-label" x="{WIDTH * 0.12:.0f}" y="{HEIGHT * 0.86:.0f}">İzmir Körfezi</text>',
        f'<g class="map-pin" transform="translate({shop_x:.1f} {shop_y:.1f})"><circle class="map-pin-halo" r="34"/><circle class="map-pin-dot" r="13"/><text class="map-pin-label" x="24" y="-22">LUTHIER</text></g>',
        f'<text class="map-credit" x="{WIDTH - 12}" y="{HEIGHT - 12}" text-anchor="end">© OpenStreetMap katkıda bulunanlar</text>',
        "</svg>",
    ]
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text("\n".join(svg), encoding="utf-8")
    print(f"{OUTPUT.name}: {WIDTH}x{HEIGHT}, {OUTPUT.stat().st_size / 1024:.0f} KB")


def download():
    url = f"https://api.openstreetmap.org/api/0.6/map?bbox={DOWNLOAD_BBOX}"
    request = urllib.request.Request(url, headers={"User-Agent": "static-site-map-build/1.0"})
    target = Path(tempfile.gettempdir()) / "bostanli.osm"
    with urllib.request.urlopen(request, timeout=60) as response:
        target.write_bytes(response.read())
    return target


if __name__ == "__main__":
    draw(sys.argv[1] if len(sys.argv) > 1 else download())
