/**
 * Draws src/assets/floor/*.svg from src/data/stones.json: 93 stones traced from the shop's terrazzo.
 * Runs before `npm run dev` and `npm run build`. The layouts are seeded, so every run is identical.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { color } from './lib/tokens.mjs';

const OUTPUT = new URL('../src/assets/floor/', import.meta.url);
const stones = JSON.parse(
  readFileSync(new URL('../src/data/stones.json', import.meta.url), 'utf8'),
);

const TILE_MM = 600;
const UNITS_PER_MM = 2; // whole coordinates, half-millimetre precision
const TILE = TILE_MM * UNITS_PER_MM;

// Share of each colour by stone size, counted on photos of two tiles.
const LARGE = { arduvaz: 4, somon: 3, kum: 3, gok: 2, zeytin: 2, komur: 1 };
const MEDIUM = {
  arduvaz: 34,
  somon: 22,
  komur: 11,
  kiremit: 9,
  zeytin: 8,
  kum: 7,
  gok: 6,
  saman: 3,
};
const SMALL = { arduvaz: 38, komur: 26, somon: 13, kiremit: 10, zeytin: 6, kum: 4, gok: 3 };
const DUST = { komur: 58, arduvaz: 26, kiremit: 16 };

// Round joins soften the corners the way polishing does.
const STONE_OUTLINE = 'stroke-width="3" stroke-linejoin="round"';
const SHADOW = '#14161a';

/** Mulberry32: the same sequence of numbers in [0, 1) for the same seed. */
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeighted(random, weights) {
  let remaining = random() * Object.values(weights).reduce((sum, weight) => sum + weight);
  for (const [name, weight] of Object.entries(weights)) {
    remaining -= weight;
    if (remaining < 0) return name;
  }
}

/** A closed path through points in mm, with rounded relative coordinates to keep it short. */
function polygonPath(points) {
  const units = points.map((point) => point.map((mm) => Math.round(mm * UNITS_PER_MM)));
  const steps = units.slice(1).map(([x, y], i) => [x - units[i][0], y - units[i][1]]);
  return `M${units[0].join(' ')}l${steps.flat().join(' ').replaceAll(' -', '-')}z`;
}

/**
 * Terrazzo for a field in mm: a few large stones in the given colours, then ever smaller ones.
 * `isReserved(x, y, clearance)` keeps an area free.
 */
function terrazzo({ seed, width, height, largeStones, isReserved = () => false }) {
  const random = seededRandom(seed);
  const tiles = (width * height) / TILE_MM ** 2;
  const placed = [];
  const paths = new Map();

  const findSpot = (radius, gap, attempts = 60) => {
    for (let attempt = 0; attempt < attempts; attempt++) {
      const x = random() * width;
      const y = random() * height;
      if (isReserved(x, y, radius + gap)) continue;
      const isFree = placed.every(
        (other) => Math.hypot(other.x - x, other.y - y) > other.radius + radius + gap,
      );
      if (!isFree) continue;
      placed.push({ x, y, radius });
      return { x, y };
    }
    return null;
  };

  const draw = (name, points) => {
    paths.set(name, (paths.get(name) ?? '') + polygonPath(points));
  };

  const addStone = (name, size, { gap, min = 0, max = 26, stretch = 1 }) => {
    const sameColor = stones.filter((stone) => stone.color === name);
    const rightSize = sameColor.filter((stone) => stone.mm >= min && stone.mm < max);
    const candidates = rightSize.length ? rightSize : sameColor;
    const stone = candidates[Math.floor(random() * candidates.length)];
    const spot = findSpot(size * 0.6, gap);
    if (!spot) return;

    const angle = random() * Math.PI * 2;
    const scale = size / stone.mm;
    const cos = Math.cos(angle) * scale;
    const sin = Math.sin(angle) * scale;
    const mirror = random() < 0.5 ? -1 : 1;
    const points = stone.points.map(([stoneX, stoneY]) => {
      const x = mirror * stoneX * stretch;
      const y = stoneY / stretch;
      return [spot.x + x * cos - y * sin, spot.y + x * sin + y * cos];
    });
    draw(name, points);
  };

  const addDust = () => {
    const radius = 1.1 + random() * 1.7;
    const spot = findSpot(radius, 1, 12);
    if (!spot) return;

    const angle = random() * 6.28;
    const flatness = 0.45 + random() * 0.4;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const name = pickWeighted(random, DUST);
    const points = [0, 1.3, 2.9, 4.6].map((corner) => {
      const theta = corner + random() * 0.9;
      const x = Math.cos(theta) * radius * 1.2;
      const y = Math.sin(theta) * radius * 1.2 * flatness;
      return [spot.x + x * cos - y * sin, spot.y + x * sin + y * cos];
    });
    draw(name, points);
  };

  const randomStretch = () => 1 + random() * 0.18;

  for (const name of largeStones) {
    addStone(name, 34 + random() * 12, { gap: 44, min: 26, max: 99 });
  }
  for (let i = 0; i < Math.max(1, 3 * tiles); i++) {
    addStone(pickWeighted(random, LARGE), 25 + random() * 9, { gap: 14, min: 20, max: 99 });
  }
  for (let i = 0; i < 92 * tiles; i++) {
    const name = pickWeighted(random, MEDIUM);
    addStone(name, 11 + random() ** 1.2 * 12, { gap: 4, stretch: randomStretch() });
  }
  for (let i = 0; i < 120 * tiles; i++) {
    const name = pickWeighted(random, SMALL);
    addStone(name, 4 + random() * 5.5, { gap: 2.5, stretch: randomStretch() });
  }
  for (let i = 0; i < 175 * tiles; i++) addDust();

  return [...paths]
    .map(([name, d]) => `<path fill="${color(name)}" stroke="${color(name)}" d="${d}"/>`)
    .join('');
}

/** Three tiles, each laid four times and turned, 6 × 2. Repeats in both directions. */
function floor() {
  const tiles = [
    { seed: 11, largeStones: ['lacivert', 'zeytin', 'kiremit', 'somon', 'saman'] },
    { seed: 27, largeStones: ['komur', 'zeytin', 'somon', 'gok', 'arduvaz'] },
    { seed: 42, largeStones: ['kiremit', 'lacivert', 'gok', 'kum', 'komur'] },
  ];
  // [tile, rotation]
  // prettier-ignore
  const layout = [
    [0, 0], [1, 90], [2, 0], [0, 180], [1, 270], [2, 90],
    [2, 180], [0, 90], [1, 0], [2, 270], [0, 270], [1, 180],
  ];
  const columns = 6;
  const width = columns * TILE;
  const height = 2 * TILE;

  const symbols = tiles.map((tile, i) => {
    const content = terrazzo({ ...tile, width: TILE_MM, height: TILE_MM });
    return `<symbol id="k${i}" viewBox="0 0 ${TILE} ${TILE}">${content}</symbol>`;
  });
  const uses = layout.map(([tile, rotation], i) => {
    const x = (i % columns) * TILE;
    const y = Math.floor(i / columns) * TILE;
    const center = `${x + TILE / 2} ${y + TILE / 2}`;
    const transform = rotation ? ` transform="rotate(${rotation} ${center})"` : '';
    return `<use href="#k${tile}" x="${x}" y="${y}" width="${TILE}" height="${TILE}"${transform}/>`;
  });
  const columnJoints = Array.from({ length: columns }, (_, i) => `M${i * TILE} 0V${height}`);
  const joints = `M0 0H${width}M0 ${TILE}H${width}${columnJoints.join('')}`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" ${STONE_OUTLINE}>`,
    ...symbols,
    ...uses,
    `<path d="${joints}" stroke="${color('derz')}" stroke-width="5" fill="none"/>`,
    '</svg>\n',
  ].join('');
}

/** A piece of the floor, sized in mm, with something lying on it. */
function floorScene({ object, ...field }) {
  const { width, height } = field;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="800" height="${Math.round((800 * height) / width)}">`,
    `<g transform="scale(${1 / UNITS_PER_MM})" ${STONE_OUTLINE}>${terrazzo(field)}</g>`,
    object,
    '</svg>\n',
  ].join('');
}

const shadow = (d, offset) =>
  `<path fill="${SHADOW}" opacity="0.2" transform="translate(0 ${offset})" d="${d}"/>`;

function strap() {
  const leather = 'M0 0C0-17 13-27 32-29L92-35H440V35H92L32 29C13 27 0 17 0 0Z';
  const stitching = 'M440-26H94L36-20.5C20-19 9-12 9 0S20 19 36 20.5L94 26H440';
  const buttonSlot = 'M25-8a8 8 0 0 1 7.8 6H50a2 2 0 0 1 0 4H32.8A8 8 0 1 1 25-8Z';
  return [
    '<g transform="translate(118 199) rotate(-32.5)">',
    shadow(leather, 5),
    `<path fill="${color('kiremit')}" d="${leather}"/>`,
    `<path fill="none" stroke="${color('somon')}" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round" d="${stitching}"/>`,
    `<path fill="${color('derz')}" d="${buttonSlot}"/>`,
    '</g>',
  ].join('');
}

function coffeeBean(random, { x, y }, isFaceDown) {
  const angle = Math.floor(random() * 180);
  const length = 5.6 + random() * 0.9;
  const width = length * 0.7;
  const isDark = random() < 0.55;
  const fill = isDark ? '#5b3a1c' : color('mese-koyu');
  const seamColor = isDark ? '#331f0e' : '#4a2e15';

  const along = (factor) => (length * factor).toFixed(1);
  const across = (factor) => (width * factor).toFixed(1);
  const outline = `rx="${along(1)}" ry="${across(1)}"`;
  const highlight = `<ellipse cx="${along(-0.2)}" cy="${across(-0.35)}" rx="${along(0.5)}" ry="${across(0.22)}" fill="#fff" opacity="0.12"/>`;
  const seam = `<path d="M${along(-0.92)} 0.3C${along(-0.3)}-1.1 ${along(0.3)} 1.1 ${along(0.92)}-0.3" fill="none" stroke="${seamColor}" stroke-width="1" stroke-linecap="round"/>`;
  return [
    `<g transform="translate(${x} ${y})">`,
    `<ellipse cy="1.1" ${outline} transform="rotate(${angle})" fill="${SHADOW}" opacity="0.22"/>`,
    `<g transform="rotate(${angle})"><ellipse ${outline} fill="${fill}"/>`,
    isFaceDown ? highlight : seam,
    '</g></g>',
  ].join('');
}

/** 26 spilled beans: a dense middle and a few strays. */
function coffeeBeans() {
  const random = seededRandom(9);
  const beans = [];
  for (let attempt = 0; beans.length < 26 && attempt < 4000; attempt++) {
    const angle = random() * 6.28;
    const distance = random() ** 0.62 * (beans.length < 19 ? 30 : 58);
    const x = 84 + Math.cos(angle) * distance * 1.25;
    const y = 68 + Math.sin(angle) * distance * 0.85;
    if (beans.every((bean) => Math.hypot(bean.x - x, bean.y - y) > 9.2)) {
      beans.push({ x: Math.round(x), y: Math.round(y) });
    }
  }
  return beans.map((bean, i) => coffeeBean(random, bean, i % 4 === 3)).join('');
}

function shirtAndBag() {
  const bag = 'M0 0H230V260H0Z';
  const handle = 'M46 6C40-70 62-104 104-104S166-70 160 6';
  const shirt = 'M4 10C30 2 58-2 78-3C86 12 102 19 122 19S158 12 166-3C186-2 214 2 240 10V340H4Z';
  return [
    '<g transform="translate(262 128) rotate(11)">',
    `<path d="${handle}" fill="none" stroke="${SHADOW}" opacity="0.18" stroke-width="15" transform="translate(0 4)"/>`,
    `<path d="${handle}" fill="none" stroke="#e3d6b8" stroke-width="15"/>`,
    shadow(bag, 4),
    `<path fill="#eadfc5" d="${bag}"/>`,
    '<path d="M0 14H230" stroke="#c7b68f" stroke-width="1.6" stroke-dasharray="6 4"/>',
    '</g>\n<g transform="translate(6 100) rotate(-8)">',
    shadow(shirt, 5),
    '<path fill="#16253f" d="M78-3C92-10 152-10 166-3C158 12 142 21 122 21S86 12 78-3Z"/>',
    `<path fill="${color('lacivert')}" d="${shirt}"/>`,
    '<path d="M78-3C86 12 102 19 122 19S158 12 166-3" fill="none" stroke="#1a2c4f" stroke-width="9"/>',
    '<path d="M72-2C81 18 100 26.500 122 26.500S163 18 172-2" fill="none" stroke="#3b5486" stroke-width="1.6"/>',
    '<path d="M40 6C48 90 44 200 48 340M204 6C196 90 200 200 196 340" fill="none" stroke="#1a2c4f" stroke-width="2"/>',
    `<path fill="${color('somon')}" d="M160 74l15 4 7 15-10 15-16-1-10-14Z"/>`,
    '</g>',
  ].join('');
}

/** The bed a stone has fallen out of, lit from above. */
const EMPTY_BED = [
  '<path fill="#8a8476" d="M128 98L146 101L161 118L160 141L142 160L131 156L105 124Z"/>',
  '<path fill="#d6cebf" d="M128.500 102L145 104.500L159 120L158.500 140.500L141.500 159L131.500 155.500L107.500 125Z"/>',
].join('');

/** The glazed tiles behind the bar: joints and faint tints only, so the page colour shows through. */
function wall() {
  const random = seededRandom(11);
  const [columns, rows] = [8, 14];
  const [tileWidth, tileHeight] = [104, 52];
  const width = columns * tileWidth;
  const height = rows * tileHeight;

  let tiles = '';
  for (let y = 0; y < height; y += tileHeight) {
    for (let x = 0; x < width; x += tileWidth) {
      const tint = random() - 0.5;
      const fill = tint < 0 ? color('murekkep') : '#ffffff';
      const opacity = tint < 0 ? -tint * 0.05 : tint * 0.12;
      tiles += `<path fill="${fill}" opacity="${opacity.toFixed(3)}" d="M${x} ${y}h${tileWidth}v${tileHeight}h${-tileWidth}z"/>`;
    }
  }

  let joints = '';
  for (let x = 0; x <= width; x += tileWidth) joints += `M${x} 0v${height}`;
  for (let y = 0; y <= height; y += tileHeight) joints += `M0 ${y}h${width}`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`,
    tiles,
    `<path d="${joints}" fill="none" stroke="#f2f8de" stroke-opacity="0.55" stroke-width="2"/>`,
    '</svg>',
  ].join('');
}

const drawings = {
  floor: floor(),
  wall: wall(),
  'missing-stone': floorScene({
    width: 260,
    height: 260,
    seed: 31,
    largeStones: ['zeytin', 'somon', 'gok'],
    isReserved: (x, y, clearance) => Math.hypot(x - 130, y - 126) < 31 + clearance,
    object: EMPTY_BED,
  }),

  // Named after the products in src/content/urunler.
  'deri-kayis': floorScene({
    width: 400,
    height: 300,
    seed: 8,
    largeStones: ['lacivert', 'zeytin', 'gok'],
    object: strap(),
  }),
  'kahve-cekirdegi': floorScene({
    width: 180,
    height: 135,
    seed: 15,
    largeStones: ['gok'],
    isReserved: (x, y, clearance) =>
      Math.hypot((x - 84) / 1.25, (y - 68) / 0.85) < 27 + clearance * 0.6,
    object: coffeeBeans(),
  }),
  'tisort-canta': floorScene({
    width: 400,
    height: 300,
    seed: 23,
    largeStones: ['somon', 'kum', 'zeytin', 'saman'],
    object: shirtAndBag(),
  }),
};

mkdirSync(OUTPUT, { recursive: true });
for (const [name, svg] of Object.entries(drawings)) {
  writeFileSync(new URL(`${name}.svg`, OUTPUT), svg);
}
console.log(`src/assets/floor: ${Object.keys(drawings).join(', ')}`);
