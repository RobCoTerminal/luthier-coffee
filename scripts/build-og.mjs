// Social preview cards (1200×630) rendered with the site's own fonts and photos.
// Run: node scripts/build-og.mjs   (uses the Playwright Chromium on the machine)
import { createRequire } from 'node:module';
// Playwright is preinstalled globally in the dev container; locally: npm i -D playwright
const { chromium } = createRequire(import.meta.url)('playwright');
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
// setContent pages cannot read file:// URLs, so everything is inlined as data URIs.
const f = (p) => `data:font/woff2;base64,${readFileSync(path.join(root, p)).toString('base64')}`;
const img = async (p) => {
  const s = sharp(path.join(root, p)),
    { width, height } = await s.metadata();
  // the camera files carry a 2–3 px black frame
  return `data:image/jpeg;base64,${(
    await s
      .extract({ left: 4, top: 4, width: width - 8, height: height - 8 })
      .resize({ width: 1000 })
      .jpeg({ quality: 86 })
      .toBuffer()
  ).toString('base64')}`;
};
// Colours follow src/styles/tokens.css; the floor is the site's own (npm run zemin).
const css = readFileSync(path.join(root, 'src/styles/tokens.css'), 'utf8');
const renk = (ad) => css.match(new RegExp(`--${ad}:\\s*(#[0-9A-Fa-f]{6})`))[1];
const duvar = `data:image/svg+xml;base64,${readFileSync(path.join(root, 'src/assets/zemin/duvar.svg')).toString('base64')}`;
const zemin = `data:image/svg+xml;base64,${readFileSync(path.join(root, 'src/assets/zemin/zemin.svg')).toString('base64')}`;
const TR = 'unicode-range:U+011E-011F,U+0130,U+015E-015F';
const yuz = (ad, dosya, agirlik) =>
  ['', '-tr']
    .map(
      (ek) =>
        `@font-face{font-family:${ad};src:url(${f(`src/assets/fonts/${dosya}${ek}.woff2`)});font-weight:${agirlik};${ek && TR}}`,
    )
    .join('');
const fonts = `
${yuz('Dar', 'caslon-condensed', '400 700')}${yuz('Besley', 'besley', '400 700')}${yuz('Caslon', 'caslon-text-bold', 700)}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:Dar}
.card{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:1fr 470px;gap:48px;padding:48px 56px 110px}
.zemin{position:absolute;inset:auto 0 0;height:110px;background-size:1560px auto}
.duvar{position:absolute;inset:0;background-size:832px auto;-webkit-mask-image:linear-gradient(90deg,transparent 38%,#000 74%)}
.marka{align-self:flex-start;display:inline-grid;justify-items:center;gap:.27em;line-height:1;padding:.66em 1.42em .72em;border-radius:50%;background:${renk('nane')};color:${renk('murekkep')};font:700 25px/1 Caslon;margin-left:-8px}
.marka b{font-size:1.5em;letter-spacing:.115em;margin-right:-.115em}
.marka span{font-size:.625em;letter-spacing:.055em;margin-right:-.055em}
.eyebrow{font:600 22px/1.3 Besley}
h1{font-weight:500;font-size:112px;line-height:1.02;letter-spacing:-.018em}
.left{display:flex;flex-direction:column;justify-content:space-between;padding-bottom:30px}
.photo{background-size:cover;height:472px}
.url{font:600 22px/1 Besley}
`;
// Each photo stands on the floor, the way the counter and the bench do.
const cards = {
  'og-luthier': {
    bg: renk('mermer'),
    fg: renk('murekkep'),
    ust: renk('terakota-2'),
    eyebrow: 'Bostanlı · Karşıyaka · İzmir',
    title: 'Aynı oda,<br>iki tezgâh.',
    photo: 'src/assets/photos/kahve-tezgah.jpg',
    pos: '40% 60%',
    kay: '-100px -60px',
  },
  'og-atolye': {
    bg: renk('pano'),
    fg: '#F0F2E4',
    ust: renk('fistik'),
    eyebrow: 'Atölye · Gitarabak',
    title: 'Gitara<br>bakıyoruz.',
    photo: 'src/assets/photos/atolye-gitarlar.jpg',
    pos: '50% 0%',
    kay: '-900px -330px',
  },
  'og-kahve': {
    bg: renk('fistik-acik'),
    fg: renk('murekkep'),
    ust: renk('terakota-2'),
    eyebrow: 'Kahve · <span lang="en">Luthier Coffee</span>',
    title: 'Kahve,<br>gitarların<br>yanında.',
    photo: 'src/assets/photos/kahve-tezgah.jpg',
    pos: '45% 55%',
    duvar: true,
    punto: 78,
    kay: '-520px -20px',
  },
};
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
for (const [name, c] of Object.entries(cards)) {
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${fonts}</style></head><body>
  <div class="card" style="background:${c.bg};color:${c.fg}">${c.duvar ? `<div class="duvar" style="background-image:url(${duvar})"></div>` : ''}
    <div class="left" style="position:relative">
      <div class="marka"><b lang="fr">LUTHIER</b><span lang="en">COFFEE &amp; WORKSHOP</span></div>
      <div><p class="eyebrow" style="margin-bottom:14px;color:${c.ust}">${c.eyebrow}</p><h1${c.punto ? ` style="font-size:${c.punto}px"` : ''}>${c.title}</h1></div>
      <p class="url">luthier.coffee</p>
    </div>
    <div class="photo" style="position:relative;background-image:url(${await img(c.photo)});background-position:${c.pos}"></div>
    <div class="zemin" style="background-color:${renk('zemin')};background-image:url(${zemin});background-position:${c.kay}"></div>
  </div></body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: path.join(root, 'public/og', `${name}.jpg`),
    type: 'jpeg',
    quality: 88,
  });
  console.log(name);
}
await browser.close();
