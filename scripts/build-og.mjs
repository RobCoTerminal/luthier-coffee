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
  const s = sharp(path.join(root, p)), { width, height } = await s.metadata();
  // the camera files carry a 2–3 px black frame
  return `data:image/jpeg;base64,${(await s.extract({ left: 4, top: 4, width: width - 8, height: height - 8 }).resize({ width: 1000 }).jpeg({ quality: 86 }).toBuffer()).toString('base64')}`;
};
// Colours follow src/styles/tokens.css; the floor is the site's own (npm run zemin).
const css = readFileSync(path.join(root, 'src/styles/tokens.css'), 'utf8');
const renk = (ad) => css.match(new RegExp(`--${ad}:\\s*(#[0-9A-Fa-f]{6})`))[1];
const zemin = `data:image/svg+xml;base64,${readFileSync(path.join(root, 'src/assets/zemin/zemin.svg')).toString('base64')}`;
const fonts = `
@font-face{font-family:F;src:url(${f('src/assets/fonts/fraunces.woff2')});font-weight:100 900}
@font-face{font-family:F;src:url(${f('src/assets/fonts/fraunces-tr.woff2')});font-weight:100 900;unicode-range:U+011E-011F,U+0130,U+015E-015F,U+20BA}
@font-face{font-family:M;src:url(${f('src/assets/fonts/ibm-plex-mono-latin-500-normal.woff2')})}
@font-face{font-family:M;src:url(${f('src/assets/fonts/ibm-plex-mono-latin-ext-500-normal.woff2')});unicode-range:U+0100-02BA}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:F}
.card{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:1fr 470px;gap:48px;padding:52px 56px 110px}
.zemin{position:absolute;inset:auto 0 0;height:110px;background-size:1560px auto}
.mark{font-weight:560;font-variation-settings:'SOFT' 100,'opsz' 72;letter-spacing:.14em;font-size:30px}
.desc{font-family:M;font-size:15px;letter-spacing:.17em;margin-top:8px;opacity:.8}
.eyebrow{font-family:M;font-size:16px;letter-spacing:.16em;text-transform:uppercase;opacity:.75}
h1{font-weight:420;font-variation-settings:'SOFT' 60,'WONK' 0;font-optical-sizing:auto;font-size:88px;line-height:.98;letter-spacing:-.02em}
.left{display:flex;flex-direction:column;justify-content:space-between;padding-bottom:32px}
.photo{border-radius:18px;background-size:cover;height:468px}
.url{font-family:M;font-size:19px;letter-spacing:.04em}
`;
// Each photo stands on the floor, the way the counter and the bench do.
const cards = {
  'og-luthier': { bg: renk('mermer'), fg: renk('murekkep'), derz: renk('mermer-2'), eyebrow: 'Bostanlı · Karşıyaka · İzmir', title: 'Aynı oda,<br>iki tezgâh.', photo: 'src/assets/photos/kahve-tezgah.jpg', pos: '40% 60%', radius: '14px 14px 0 0', kay: '-100px -60px' },
  'og-atolye': { bg: renk('pano'), fg: renk('mermer'), derz: renk('mermer-2'), eyebrow: 'Atölye · Gitarabak', title: 'Gitara<br>bakıyoruz.', photo: 'src/assets/photos/atolye-gitarlar.jpg', pos: '50% 0%', radius: '14px 14px 0 0', accent: renk('hardal'), kay: '-900px -330px' },
  'og-kahve': { bg: renk('adacayi-acik'), fg: renk('murekkep'), derz: renk('mermer-2'), eyebrow: 'Kahve · <span lang="en">Luthier Coffee</span>', title: 'Kahve,<br>gitarların<br>yanında.', photo: 'src/assets/photos/kahve-tezgah.jpg', pos: '45% 55%', radius: '999px 999px 0 0', flutes: true, punto: 74, kay: '-520px -20px' },
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [name, c] of Object.entries(cards)) {
  const flutes = c.flutes ? `<div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 22px,rgba(143,167,157,.4) 22px 23px,transparent 23px 26px,rgba(255,255,255,.35) 26px 27px);opacity:.7"></div>` : '';
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${fonts}</style></head><body>
  <div class="card" style="background:${c.bg};color:${c.fg}">${flutes}
    <div class="left" style="position:relative">
      <div><div class="mark" lang="fr">LUTHIER</div><div class="desc" lang="en">COFFEE &amp; WORKSHOP</div></div>
      <div><p class="eyebrow" style="margin-bottom:18px${c.accent ? `;color:${c.accent};opacity:1` : ''}">${c.eyebrow}</p><h1${c.punto ? ` style="font-size:${c.punto}px"` : ''}>${c.title}</h1></div>
      <p class="url">luthier.coffee</p>
    </div>
    <div class="photo" style="position:relative;background-image:url(${await img(c.photo)});background-position:${c.pos};border-radius:${c.radius}"></div>
    <div class="zemin" style="background-color:${c.derz};background-image:url(${zemin});background-position:${c.kay}"></div>
  </div></body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public/og', `${name}.jpg`), type: 'jpeg', quality: 88 });
  console.log(name);
}
await browser.close();
