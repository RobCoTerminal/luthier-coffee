/** Renders the social cards, public/og/*.jpg (1200 × 630). Needs Playwright with Chromium. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { color } from './lib/tokens.mjs';

// require() also finds a global install, through NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');

const root = fileURLToPath(new URL('..', import.meta.url));

// A page made with setContent cannot load files, so everything is inlined.
const dataUri = (type, data) => `data:${type};base64,${data.toString('base64')}`;
const font = (name) =>
  dataUri('font/woff2', readFileSync(join(root, `src/assets/fonts/${name}.woff2`)));
const drawing = (name) =>
  dataUri('image/svg+xml', readFileSync(join(root, `src/assets/floor/${name}.svg`)));

async function photo(name) {
  const image = sharp(join(root, `src/assets/photos/${name}.jpg`));
  const { width, height } = await image.metadata();
  const data = await image
    .extract({ left: 4, top: 4, width: width - 8, height: height - 8 }) // trims the camera's black frame
    .resize({ width: 1000 })
    .jpeg({ quality: 86 })
    .toBuffer();
  return dataUri('image/jpeg', data);
}

const TURKISH = 'U+011E-011F, U+0130, U+015E-015F';
const fontFace = (family, file, weight) => `
  @font-face {
    font-family: ${family};
    font-weight: ${weight};
    src: url(${font(file)});
  }
  @font-face {
    font-family: ${family};
    font-weight: ${weight};
    src: url(${font(`${file}-tr`)});
    unicode-range: ${TURKISH};
  }`;

const styles = `
  ${fontFace('Display', 'caslon-condensed', '400 700')}
  ${fontFace('Label', 'besley', '400 700')}
  ${fontFace('Text', 'caslon-text-bold', 700)}
  * {
    margin: 0;
    box-sizing: border-box;
  }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: Display;
  }
  .card {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 470px;
    gap: 48px;
    width: 1200px;
    height: 630px;
    padding: 48px 56px 110px;
  }
  .wall {
    position: absolute;
    inset: 0;
    background-image: url(${drawing('wall')});
    background-size: 832px auto;
    -webkit-mask-image: linear-gradient(90deg, transparent 38%, #000 74%);
  }
  .floor {
    position: absolute;
    inset: auto 0 0;
    height: 110px;
    background-color: ${color('zemin')};
    background-image: url(${drawing('floor')});
    background-size: 1560px auto;
  }
  .copy {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-bottom: 30px;
  }
  .wordmark {
    display: inline-grid;
    align-self: flex-start;
    justify-items: center;
    gap: 0.27em;
    margin-left: -8px;
    padding: 0.66em 1.42em 0.72em;
    border-radius: 50%;
    background: ${color('nane')};
    color: ${color('murekkep')};
    font: 700 25px/1 Text;
  }
  .wordmark b {
    margin-right: -0.115em;
    font-size: 1.5em;
    letter-spacing: 0.115em;
  }
  .wordmark span {
    margin-right: -0.055em;
    font-size: 0.625em;
    letter-spacing: 0.055em;
  }
  .eyebrow {
    margin-bottom: 14px;
    font: 600 22px/1.3 Label;
  }
  h1 {
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.018em;
  }
  .url {
    font: 600 22px/1 Label;
  }
  .photo {
    position: relative;
    height: 472px;
    background-size: cover;
  }
`;

const cards = {
  'og-luthier': {
    background: color('mermer'),
    text: color('murekkep'),
    accent: color('terakota-2'),
    eyebrow: 'Bostanlı · Karşıyaka · İzmir',
    title: 'Aynı oda,<br>iki tezgâh.',
    photo: 'kahve-tezgah',
    photoPosition: '40% 60%',
    floorPosition: '-100px -60px',
  },
  'og-atolye': {
    background: color('pano'),
    text: '#f0f2e4',
    accent: color('fistik'),
    eyebrow: 'Atölye · Gitarabak',
    title: 'Gitara<br>bakıyoruz.',
    photo: 'atolye-gitarlar',
    photoPosition: '50% 0%',
    floorPosition: '-900px -330px',
  },
  'og-kahve': {
    background: color('fistik-acik'),
    text: color('murekkep'),
    accent: color('terakota-2'),
    eyebrow: 'Kahve · <span lang="en">Luthier Coffee</span>',
    title: 'Kahve,<br>gitarların<br>yanında.',
    titleSize: '78px',
    photo: 'kahve-tezgah',
    photoPosition: '45% 55%',
    floorPosition: '-520px -20px',
    hasWall: true,
  },
};

const cardHtml = async (card) => `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="utf-8">
    <style>
      ${styles}
      .card { background: ${card.background}; color: ${card.text}; }
      .eyebrow { color: ${card.accent}; }
      h1 { font-size: ${card.titleSize ?? '112px'}; }
      .photo { background-image: url(${await photo(card.photo)}); background-position: ${card.photoPosition}; }
      .floor { background-position: ${card.floorPosition}; }
    </style>
  </head>
  <body>
    <div class="card">
      ${card.hasWall ? '<div class="wall"></div>' : ''}
      <div class="copy">
        <div class="wordmark"><b lang="fr">LUTHIER</b><span lang="en">COFFEE &amp; WORKSHOP</span></div>
        <div>
          <p class="eyebrow">${card.eyebrow}</p>
          <h1>${card.title}</h1>
        </div>
        <p class="url">luthier.coffee</p>
      </div>
      <div class="photo"></div>
      <div class="floor"></div>
    </div>
  </body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, card] of Object.entries(cards)) {
  await page.setContent(await cardHtml(card), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, `public/og/${name}.jpg`), type: 'jpeg', quality: 88 });
  console.log(name);
}
await browser.close();
