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
 *   src/assets/zemin/<urun>.svg    a closer look at the same floor with a product lying on it (/dukkan)
 *   src/assets/zemin/eksik-tas.svg the same floor with one stone missing (/404)
 *   src/assets/zemin/duvar.svg     the tiled wall behind the bar: tiles 2:1, joints straight, no two glazes quite alike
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
const S = 2; // drawing units per mm: whole numbers, half-millimetre precision

function rng(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Share of each colour by size, counted on two of the shop's tiles.
const IRI = { arduvaz: 4, somon: 3, kum: 3, gok: 2, zeytin: 2, komur: 1 };
const ORTA = { arduvaz: 34, somon: 22, komur: 11, kiremit: 9, zeytin: 8, kum: 7, gok: 6, saman: 3 };
const UFAK = { arduvaz: 38, komur: 26, somon: 13, kiremit: 10, zeytin: 6, kum: 4, gok: 3 };
const TOZ = { komur: 58, arduvaz: 26, kiremit: 16 };

/** Stones for a w × h mm field. `buyuk` lists the colours of the large ones. */
function dose(r, w, h, buyuk, bos = () => false) {
  const alan = (w * h) / (TILE * TILE);
  const konan = []; // [x, y, radius]
  const yol = new Map(); // colour -> path data
  const pick = (o) => {
    let n = r() * Object.values(o).reduce((a, b) => a + b);
    for (const [k, v] of Object.entries(o)) if ((n -= v) < 0) return k;
  };
  const yerBul = (R, ara, dene = 60) => {
    for (let i = 0; i < dene; i++) {
      const x = r() * w,
        y = r() * h;
      if (bos(x, y, R + ara)) continue;
      if (konan.every(([a, b, c]) => Math.hypot(a - x, b - y) > c + R + ara)) {
        konan.push([x, y, R]);
        return [x, y];
      }
    }
    return null;
  };
  const ciz = (k, pts) => {
    const q = pts.map(([x, y]) => [Math.round(x * S), Math.round(y * S)]);
    let d = `M${q[0][0]} ${q[0][1]}l`;
    for (let i = 1; i < q.length; i++) {
      const dx = q[i][0] - q[i - 1][0],
        dy = q[i][1] - q[i - 1][1];
      d += (i > 1 && dx >= 0 ? ' ' : '') + dx + (dy < 0 ? '' : ' ') + dy;
    }
    yol.set(k, (yol.get(k) ?? '') + d + 'z');
  };
  const tas = (k, mm, ara, min, max, uzat = 1) => {
    const aday = taslar.filter((t) => t.renk === k && t.mm >= min && t.mm < max);
    const t = (aday.length ? aday : taslar.filter((t) => t.renk === k))[
      Math.floor(r() * (aday.length || taslar.filter((t) => t.renk === k).length))
    ];
    const f = mm / t.mm,
      p = yerBul(mm * 0.6, ara);
    if (!p) return;
    const a = r() * Math.PI * 2,
      c = Math.cos(a) * f,
      s = Math.sin(a) * f,
      ayna = r() < 0.5 ? -1 : 1;
    ciz(
      k,
      t.nokta.map(([x0, y0]) => {
        const x = ayna * x0 * uzat,
          y = y0 / uzat;
        return [p[0] + x * c - y * s, p[1] + x * s + y * c];
      }),
    );
  };

  // Sizes step down the way they do on the photos: a few large, a few under
  // that, then the crowd, then dust.
  for (const k of buyuk) tas(k, 34 + r() * 12, 44, 26, 99);
  for (let i = 0; i < Math.max(1, 3 * alan); i++) tas(pick(IRI), 25 + r() * 9, 14, 20, 99);
  for (let i = 0; i < 92 * alan; i++)
    tas(pick(ORTA), 11 + r() ** 1.2 * 12, 4, 0, 26, 1 + r() * 0.18);
  for (let i = 0; i < 120 * alan; i++) tas(pick(UFAK), 4 + r() * 5.5, 2.5, 0, 26, 1 + r() * 0.18);
  for (let i = 0; i < 175 * alan; i++) {
    const m = 1.1 + r() * 1.7,
      p = yerBul(m, 1, 12);
    if (!p) continue;
    const a = r() * 6.28,
      bas = 0.45 + r() * 0.4,
      c = Math.cos(a),
      sn = Math.sin(a);
    ciz(
      pick(TOZ),
      [0, 1.3, 2.9, 4.6].map((q) => {
        const t = q + r() * 0.9,
          u = Math.cos(t) * m * 1.2,
          v = Math.sin(t) * m * 1.2 * bas;
        return [p[0] + u * c - v * sn, p[1] + u * sn + v * c];
      }),
    );
  }
  // The thin round-joined outline takes the corners off, as polishing does.
  return [...yol]
    .map(([k, d]) => `<path fill="${renk(k)}" stroke="${renk(k)}" d="${d}"/>`)
    .join('');
}

const cikti = `${root}src/assets/zemin/`;
mkdirSync(cikti, { recursive: true });
const yaz = (ad, svg) => {
  writeFileSync(cikti + ad, svg + '\n');
  return `${ad} ${(svg.length / 1024).toFixed(1)} KB`;
};
const N = TILE * S;
const G = 'stroke-width="3" stroke-linejoin="round"';

// — the floor: three tiles, each laid four times and turned, as a tiler would —
const karolar = [
  [11, ['lacivert', 'zeytin', 'kiremit', 'somon', 'saman']],
  [27, ['komur', 'zeytin', 'somon', 'gok', 'arduvaz']],
  [42, ['kiremit', 'lacivert', 'gok', 'kum', 'komur']],
]
  .map(
    ([seed, b], i) =>
      `<symbol id="k${i}" viewBox="0 0 ${N} ${N}">${dose(rng(seed), TILE, TILE, b)}</symbol>`,
  )
  .join('');
const dizi = [
  [0, 0],
  [1, 90],
  [2, 0],
  [0, 180],
  [1, 270],
  [2, 90],
  [2, 180],
  [0, 90],
  [1, 0],
  [2, 270],
  [0, 270],
  [1, 180],
];
const EN = dizi.length / 2; // tiles across; two rows
const serim = dizi
  .map(([k, a], i) => {
    const x = (i % EN) * N,
      y = Math.floor(i / EN) * N;
    return `<use href="#k${k}" x="${x}" y="${y}" width="${N}" height="${N}"${a ? ` transform="rotate(${a} ${x + N / 2} ${y + N / 2})"` : ''}/>`;
  })
  .join('');
const derz = `<path d="M0 0H${EN * N}M0 ${N}H${EN * N}${dizi
  .slice(0, EN)
  .map((_, i) => `M${i * N} 0V${2 * N}`)
  .join('')}" stroke="${renk('derz')}" stroke-width="5" fill="none"/>`;
const log = [
  yaz(
    'zemin.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN * N} ${2 * N}" width="${EN * N}" height="${2 * N}" ${G}>${karolar}${serim}${derz}</svg>`,
  ),
];

// — /dukkan: things lying on the floor, true to size, cut by the frame —
const golge = (d, dy = 4) =>
  `<path fill="#14161A" opacity="0.2" transform="translate(0 ${dy})" d="${d}"/>`;
const KAYIS = 'M0 0C0-17 13-27 32-29L92-35H440V35H92L32 29C13 27 0 17 0 0Z';
const TISORT = 'M4 10C30 2 58-2 78-3C86 12 102 19 122 19S158 12 166-3C186-2 214 2 240 10V340H4Z';
const CANTA = 'M0 0H230V260H0Z';
const cekirdek = (() => {
  // spilled: beans 11–13 mm long, some on their face
  const r = rng(9),
    yer = [];
  for (let i = 0; yer.length < 26 && i < 4000; i++) {
    // thick in the middle, thinning out
    const t = r() * 6.28,
      u = r() ** 0.62 * (yer.length < 19 ? 30 : 58),
      x = 84 + Math.cos(t) * u * 1.25,
      y = 68 + Math.sin(t) * u * 0.85;
    if (yer.every(([a, b]) => Math.hypot(a - x, b - y) > 9.2))
      yer.push([Math.round(x), Math.round(y)]);
  }
  return yer
    .map(([x, y], i) => {
      const a = (r() * 180) | 0,
        L = 5.6 + r() * 0.9,
        e = L * 0.7,
        koyu = r() < 0.55;
      const govde = koyu ? '#5B3A1C' : renk('mese-koyu'),
        cizgi = koyu ? '#331F0E' : '#4A2E15';
      const yarik =
        i % 4 === 3
          ? `<ellipse cx="${(-L * 0.2).toFixed(1)}" cy="${(-e * 0.35).toFixed(1)}" rx="${(L * 0.5).toFixed(1)}" ry="${(e * 0.22).toFixed(1)}" fill="#fff" opacity="0.12"/>`
          : `<path d="M${(-L * 0.92).toFixed(1)} 0.3C${(-L * 0.3).toFixed(1)}-1.1 ${(L * 0.3).toFixed(1)} 1.1 ${(L * 0.92).toFixed(1)}-0.3" fill="none" stroke="${cizgi}" stroke-width="1" stroke-linecap="round"/>`;
      return `<g transform="translate(${x} ${y})"><ellipse cy="1.1" rx="${L.toFixed(1)}" ry="${e.toFixed(1)}" transform="rotate(${a})" fill="#14161A" opacity="0.22"/><g transform="rotate(${a})"><ellipse rx="${L.toFixed(1)}" ry="${e.toFixed(1)}" fill="${govde}"/>${yarik}</g></g>`;
    })
    .join('');
})();
const urunler = {
  // A strap end: tapered leather tab, button slot, a line of stitching.
  'deri-kayis': {
    w: 400,
    h: 300,
    seed: 8,
    buyuk: ['lacivert', 'zeytin', 'gok'],
    ic: `<g transform="translate(118 199) rotate(-32.5)">${golge(KAYIS, 5)}<path fill="${renk('kiremit')}" d="${KAYIS}"/><path fill="none" stroke="${renk('somon')}" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round" d="M440-26H94L36-20.5C20-19 9-12 9 0S20 19 36 20.5L94 26H440"/><path fill="${renk('derz')}" d="M25-8a8 8 0 0 1 7.8 6H50a2 2 0 0 1 0 4H32.8A8 8 0 1 1 25-8Z"/></g>`,
  },
  // Beans, spilled. Close enough to see the seam.
  'kahve-cekirdegi': {
    w: 180,
    h: 135,
    seed: 15,
    buyuk: ['gok'],
    bos: (x, y, R) => Math.hypot((x - 84) / 1.25, (y - 68) / 0.85) < 27 + R * 0.6,
    ic: cekirdek,
  },
  // A folded T-shirt and an undyed canvas bag.
  'tisort-canta': {
    w: 400,
    h: 300,
    seed: 23,
    buyuk: ['somon', 'kum', 'zeytin', 'saman'],
    ic: `<g transform="translate(262 128) rotate(11)"><path d="M46 6C40-70 62-104 104-104S166-70 160 6" fill="none" stroke="#14161A" opacity="0.18" stroke-width="15" transform="translate(0 4)"/><path d="M46 6C40-70 62-104 104-104S166-70 160 6" fill="none" stroke="#E3D6B8" stroke-width="15"/>${golge(CANTA)}<path fill="#EADFC5" d="${CANTA}"/><path d="M0 14H230" stroke="#C7B68F" stroke-width="1.6" stroke-dasharray="6 4"/></g>
<g transform="translate(6 100) rotate(-8)">${golge(TISORT, 5)}<path fill="#16253F" d="M78-3C92-10 152-10 166-3C158 12 142 21 122 21S86 12 78-3Z"/><path fill="${renk('lacivert')}" d="${TISORT}"/><path d="M78-3C86 12 102 19 122 19S158 12 166-3" fill="none" stroke="#1A2C4F" stroke-width="9"/><path d="M72-2C81 18 100 26.500 122 26.500S163 18 172-2" fill="none" stroke="#3B5486" stroke-width="1.6"/><path d="M40 6C48 90 44 200 48 340M204 6C196 90 200 200 196 340" fill="none" stroke="#1A2C4F" stroke-width="2"/><path fill="${renk('somon')}" d="M160 74l15 4 7 15-10 15-16-1-10-14Z"/></g>`,
  },
  // One stone gone: its bed is a little deeper than the floor, lit from above.
  'eksik-tas': {
    w: 260,
    h: 260,
    seed: 31,
    buyuk: ['zeytin', 'somon', 'gok'],
    bos: (x, y, R) => Math.hypot(x - 130, y - 126) < 31 + R,
    ic: '<path fill="#8A8476" d="M128 98L146 101L161 118L160 141L142 160L131 156L105 124Z"/><path fill="#D6CEBF" d="M128.500 102L145 104.500L159 120L158.500 140.500L141.500 159L131.500 155.500L107.500 125Z"/>',
  },
};
for (const [ad, u] of Object.entries(urunler)) {
  const floor = dose(rng(u.seed), u.w, u.h, u.buyuk, u.bos);
  log.push(
    yaz(
      `${ad}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${u.w} ${u.h}" width="800" height="${Math.round((800 * u.h) / u.w)}"><g transform="scale(${1 / S})" ${G}>${floor}</g>${u.ic}</svg>`,
    ),
  );
}
console.log(`zemin · ${log.join(' · ')}`);

// The wall behind the bar, for /kahve: joints and thin tints on a clear ground, so the
// wall's own colour shows through. (Solid tiles streaked where the page fades them in.)
{
  const r = rng(11),
    [en, boy, ek] = [104, 52, 2],
    [sut, sira] = [8, 14],
    W = sut * en,
    H = sira * boy;
  let d = '',
    derz = '';
  for (let y = 0; y < sira; y++)
    for (let x = 0; x < sut; x++) {
      const t = r() - 0.5; // no two glazes quite alike: up to 2.5% darker or 6% lighter
      d += `<path fill="${t < 0 ? renk('murekkep') : '#FFFFFF'}" opacity="${(t < 0 ? -t * 0.05 : t * 0.12).toFixed(3)}" d="M${x * en} ${y * boy}h${en}v${boy}h${-en}z"/>`;
    }
  for (let x = 0; x <= sut; x++) derz += `M${x * en} 0v${H}`;
  for (let y = 0; y <= sira; y++) derz += `M0 ${y * boy}h${W}`;
  writeFileSync(
    `${root}src/assets/zemin/duvar.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${d}<path d="${derz}" fill="none" stroke="#F2F8DE" stroke-opacity="0.55" stroke-width="${ek}"/></svg>`,
  );
}
