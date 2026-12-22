#!/usr/bin/env node
/**
 * npm run zemin — draws the floor.
 *
 * The stones are real: src/data/taslar.json holds the outline, size (mm) and
 * colour of 93 stones traced from the terrazzo in the shop's own photos, with
 * the perspective taken out. The layout is ours (seeded, so every run draws the
 * same floor), and so are the proportions: how many large, small and dust-size
 * stones there are per tile, and in which colours, was counted on the photos.
 *
 * Colours are read from src/styles/tokens.css, so the floor follows the palette.
 * Runs by itself before `npm run dev` and `npm run build`.
 *
 *   src/assets/zemin/zemin.svg     three 60 cm tiles laid 6 × 2 in different turns, repeats both ways
 *   src/assets/zemin/<urun>.svg    the same floor with a product set into it (/dukkan)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const css = readFileSync(`${root}src/styles/tokens.css`, 'utf8');
const taslar = JSON.parse(readFileSync(`${root}src/data/taslar.json`, 'utf8'));
const renk = (ad) => {
  const hex = css.match(new RegExp(`--${ad}:\\s*(#[0-9A-Fa-f]{6})`))?.[1];
  if (!hex) throw new Error(`tokens.css has no hex value for --${ad}`);
  return hex;
};

const TILE = 600; // mm
const S = 2;      // drawing units per mm: whole numbers, half-millimetre precision

function rng(a) {
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Share of each colour by size, counted on two of the shop's tiles.
const ORTA = { arduvaz: 34, somon: 22, komur: 11, kiremit: 9, zeytin: 8, kum: 7, gok: 6, saman: 3 };
const UFAK = { arduvaz: 38, komur: 26, somon: 13, kiremit: 10, zeytin: 6, kum: 4, gok: 3 };
const TOZ = { komur: 58, arduvaz: 26, kiremit: 16 };

/** Stones for a w × h mm field. `buyuk` lists the colours of the large ones. */
function dose(r, w, h, buyuk, bos = () => false) {
  const alan = (w * h) / (TILE * TILE);
  const konan = [];          // [x, y, radius]
  const yol = new Map();     // colour -> path data
  const pick = (o) => { let n = r() * Object.values(o).reduce((a, b) => a + b); for (const [k, v] of Object.entries(o)) if ((n -= v) < 0) return k; };
  const yerBul = (R, ara, dene = 60) => {
    for (let i = 0; i < dene; i++) {
      const x = r() * w, y = r() * h;
      if (bos(x, y, R + ara)) continue;
      if (konan.every(([a, b, c]) => Math.hypot(a - x, b - y) > c + R + ara)) { konan.push([x, y, R]); return [x, y]; }
    }
    return null;
  };
  const ciz = (k, pts) => {
    const q = pts.map(([x, y]) => [Math.round(x * S), Math.round(y * S)]);
    let d = `M${q[0][0]} ${q[0][1]}l`;
    for (let i = 1; i < q.length; i++) {
      const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1];
      d += (i > 1 && dx >= 0 ? ' ' : '') + dx + (dy < 0 ? '' : ' ') + dy;
    }
    yol.set(k, (yol.get(k) ?? '') + d + 'z');
  };
  const tas = (k, mm, ara, min, max) => {
    const aday = taslar.filter((t) => t.renk === k && t.mm >= min && t.mm < max);
    const t = (aday.length ? aday : taslar.filter((t) => t.renk === k))[Math.floor(r() * (aday.length || taslar.filter((t) => t.renk === k).length))];
    const f = mm / t.mm, p = yerBul(mm * 0.6, ara);
    if (!p) return;
    const a = r() * Math.PI * 2, c = Math.cos(a) * f, s = Math.sin(a) * f, ayna = r() < 0.5 ? -1 : 1;
    ciz(k, t.nokta.map(([x, y]) => [p[0] + ayna * x * c - y * s, p[1] + ayna * x * s + y * c]));
  };

  for (const k of buyuk) tas(k, 37 + r() * 10, 46, 26, 99);
  for (let i = 0; i < 92 * alan; i++) tas(pick(ORTA), 11 + r() ** 1.8 * 11, 4.5, 0, 26);
  for (let i = 0; i < 120 * alan; i++) tas(pick(UFAK), 4 + r() * 5.5, 2.5, 0, 26);
  for (let i = 0; i < 230 * alan; i++) {
    const m = 1.1 + r() * 1.7, p = yerBul(m, 1, 12);
    if (!p) continue;
    const a = r() * 6.28;
    ciz(pick(TOZ), [0, 2.1, 4.2].map((q) => [p[0] + Math.cos(a + q) * m * (0.8 + r() * 0.7), p[1] + Math.sin(a + q) * m * (0.8 + r() * 0.7)]));
  }
  // The thin round-joined outline takes the corners off, as polishing does.
  return [...yol].map(([k, d]) => `<path fill="${renk(k)}" stroke="${renk(k)}" d="${d}"/>`).join('');
}

const cikti = `${root}src/assets/zemin/`;
mkdirSync(cikti, { recursive: true });
const yaz = (ad, svg) => { writeFileSync(cikti + ad, svg + '\n'); return `${ad} ${(svg.length / 1024).toFixed(1)} KB`; };
const N = TILE * S;
const G = 'stroke-width="3" stroke-linejoin="round"';

// — the floor: three tiles, each laid four times and turned, as a tiler would —
const karolar = [
  [11, ['lacivert', 'zeytin', 'kiremit', 'somon', 'kum', 'arduvaz', 'saman']],
  [27, ['komur', 'zeytin', 'somon', 'gok', 'saman', 'kum', 'arduvaz']],
  [42, ['kiremit', 'lacivert', 'gok', 'somon', 'kum', 'komur']],
].map(([seed, b], i) => `<symbol id="k${i}" viewBox="0 0 ${N} ${N}">${dose(rng(seed), TILE, TILE, b)}</symbol>`).join('');
const dizi = [[0, 0], [1, 90], [2, 0], [0, 180], [1, 270], [2, 90], [2, 180], [0, 90], [1, 0], [2, 270], [0, 270], [1, 180]];
const EN = dizi.length / 2; // tiles across; two rows
const serim = dizi.map(([k, a], i) => {
  const x = (i % EN) * N, y = Math.floor(i / EN) * N;
  return `<use href="#k${k}" x="${x}" y="${y}" width="${N}" height="${N}"${a ? ` transform="rotate(${a} ${x + N / 2} ${y + N / 2})"` : ''}/>`;
}).join('');
const derz = `<path d="M0 0H${EN * N}M0 ${N}H${EN * N}${dizi.slice(0, EN).map((_, i) => `M${i * N} 0V${2 * N}`).join('')}" stroke="${renk('derz')}" stroke-width="5" fill="none"/>`;
const log = [yaz('zemin.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN * N} ${2 * N}" width="${EN * N}" height="${2 * N}" ${G}>${karolar}${serim}${derz}</svg>`)];

// — /dukkan: each product set into the floor like an inlay, 400 × 300 mm —
const W = 400, H = 300;
const parca = (ax, ay, bx, by, yari) => (x, y, R) => { // near the segment a–b?
  const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
  return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) < yari + R;
};
const elips = (cx, cy, a, rx, ry) => (x, y, R) => {
  const c = Math.cos(a), s = Math.sin(a), u = (x - cx) * c + (y - cy) * s, v = -(x - cx) * s + (y - cy) * c;
  return (u / (rx + R)) ** 2 + (v / (ry + R)) ** 2 < 1;
};
const biri = (...f) => (x, y, R) => f.some((g) => g(x, y, R));
const urunler = {
  // A strap end: tapered leather tab, button slot, a line of stitching.
  'deri-kayis': {
    seed: 8, buyuk: ['lacivert', 'zeytin', 'gok'], bos: parca(150, 178, 460, -20, 44),
    ic: `<g transform="translate(118 199) rotate(-32.5)"><path fill="${renk('kiremit')}" d="M0 0C0-17 13-27 32-29L92-35H440V35H92L32 29C13 27 0 17 0 0Z"/><path fill="none" stroke="${renk('somon')}" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round" d="M440-26H94L36-20.5C20-19 9-12 9 0S20 19 36 20.5L94 26H440"/><path fill="${renk('mermer')}" d="M25-8a8 8 0 0 1 7.8 6H50a2 2 0 0 1 0 4H32.8A8 8 0 1 1 25-8Z"/></g>`,
  },
  // Two beans, one showing its seam.
  'kahve-cekirdegi': {
    seed: 15, buyuk: ['kiremit', 'zeytin', 'gok', 'somon'], bos: biri(elips(168, 158, -0.62, 76, 52), elips(277, 128, 0.5, 56, 38)),
    ic: `<g transform="translate(168 158) rotate(-35.5)"><ellipse rx="70" ry="46" fill="${renk('mese-koyu')}"/><path d="M-66-4C-30-22-22 16 4 4S36-20 66 5" fill="none" stroke="${renk('mermer')}" stroke-width="4.5" stroke-linecap="round"/></g><g transform="translate(277 128) rotate(28.6)"><ellipse rx="50" ry="33" fill="${renk('mese')}"/><path d="M-47 3C-22-14-16 12 3 3S26-14 47 4" fill="none" stroke="${renk('mermer')}" stroke-width="3.6" stroke-linecap="round"/></g>`,
  },
  // A T-shirt laid flat.
  'tisort-canta': {
    seed: 23, buyuk: ['somon', 'kum', 'zeytin', 'saman'], bos: biri(parca(200, 112, 200, 226, 68), parca(108, 104, 292, 104, 36)),
    ic: `<path fill="${renk('lacivert')}" stroke="${renk('lacivert')}" stroke-width="5" stroke-linejoin="round" d="M168 62L142 68L88 108L112 143L143 124V252H257V124L288 143L312 108L258 68L232 62C228 80 214 89 200 89S172 80 168 62Z"/><path d="M165 66C168 86 183 97 200 97S232 86 235 66" fill="none" stroke="${renk('gok')}" stroke-width="2.2"/><path fill="${renk('somon')}" d="M226 126l11 3 5 11-7 11-12-1-7-10Z"/>`,
  },
};
for (const [ad, u] of Object.entries(urunler)) {
  const floor = dose(rng(u.seed), W, H, u.buyuk, u.bos);
  log.push(yaz(`${ad}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}"><g transform="scale(${1 / S})" ${G}>${floor}</g>${u.ic}</svg>`));
}
console.log(`zemin · ${log.join(' · ')}`);
