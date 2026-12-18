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
const img = async (p) => `data:image/jpeg;base64,${(await sharp(path.join(root, p)).resize({ width: 1000 }).jpeg({ quality: 82 }).toBuffer()).toString('base64')}`;
const fonts = `
@font-face{font-family:F;src:url(${f('src/assets/fonts/fraunces.woff2')});font-weight:100 900}
@font-face{font-family:F;src:url(${f('src/assets/fonts/fraunces-tr.woff2')});font-weight:100 900;unicode-range:U+011E-011F,U+0130,U+015E-015F,U+20BA}
@font-face{font-family:M;src:url(${f('src/assets/fonts/ibm-plex-mono-latin-500-normal.woff2')})}
@font-face{font-family:M;src:url(${f('src/assets/fonts/ibm-plex-mono-latin-ext-500-normal.woff2')});unicode-range:U+0100-02BA}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:F}
.card{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:1fr 470px;gap:48px;padding:56px}
.mark{font-weight:560;font-variation-settings:'SOFT' 100,'opsz' 72;letter-spacing:.14em;font-size:30px}
.desc{font-family:M;font-size:13px;letter-spacing:.2em;margin-top:8px;opacity:.8}
.eyebrow{font-family:M;font-size:16px;letter-spacing:.16em;text-transform:uppercase;opacity:.75}
h1{font-weight:420;font-variation-settings:'SOFT' 60,'WONK' 0;font-optical-sizing:auto;font-size:92px;line-height:.98;letter-spacing:-.02em}
.left{display:flex;flex-direction:column;justify-content:space-between}
.photo{border-radius:18px;background-size:cover;height:518px}
.url{font-family:M;font-size:17px;letter-spacing:.06em}
`;
const cards = {
  'og-luthier': { bg: '#F4F0E8', fg: '#1D1E1B', eyebrow: 'Bostanlı · Karşıyaka · İzmir', title: 'Aynı oda,<br>iki tezgâh.', photo: 'src/assets/photos/kahve-tezgah.jpg', pos: '40% 60%', radius: '18px' },
  'og-atolye': { bg: '#2F3337', fg: '#F4F0E8', eyebrow: 'Atölye · Gitarabak', title: 'Gitara<br>bakıyoruz.', photo: 'src/assets/photos/atolye-pano.jpg', pos: '30% 50%', radius: '18px', accent: '#D8A83C' },
  'og-kahve': { bg: '#DCE5DF', fg: '#1D1E1B', eyebrow: 'Kahve · <span lang="en">Luthier Coffee</span>', title: 'Kahve,<br>gitarların<br>yanında.', photo: 'src/assets/photos/kahve-tezgah.jpg', pos: '45% 55%', radius: '999px 999px 18px 18px', flutes: true },
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [name, c] of Object.entries(cards)) {
  const flutes = c.flutes ? `<div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 22px,rgba(143,167,157,.4) 22px 23px,transparent 23px 26px,rgba(255,255,255,.35) 26px 27px);opacity:.7"></div>` : '';
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${fonts}</style></head><body>
  <div class="card" style="background:${c.bg};color:${c.fg}">${flutes}
    <div class="left" style="position:relative">
      <div><div class="mark" lang="fr">LUTHIER</div><div class="desc" lang="en">COFFEE &amp; WORKSHOP</div></div>
      <div><p class="eyebrow" style="margin-bottom:18px${c.accent ? `;color:${c.accent};opacity:1` : ''}">${c.eyebrow}</p><h1>${c.title}</h1></div>
      <p class="url">luthier.coffee</p>
    </div>
    <div class="photo" style="position:relative;background-image:url(${await img(c.photo)});background-position:${c.pos};border-radius:${c.radius}"></div>
  </div></body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'public/og', `${name}.jpg`), type: 'jpeg', quality: 86 });
  console.log(name);
}
await browser.close();
