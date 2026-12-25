/** Rasterises public/favicon.svg into the PNG and ICO files browsers and phones ask for. */
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const PUBLIC = new URL('../public/', import.meta.url);
const rounded = readFileSync(new URL('favicon.svg', PUBLIC), 'utf8');
// iOS rounds the icon itself and paints transparent corners black.
const square = rounded.replace(' rx="14"', '');

const rasterise = (svg, size) =>
  sharp(Buffer.from(svg), { density: 600 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** An ICO file holding one PNG. */
function icoFrom(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18); // offset of the image
  return Buffer.concat([header, png]);
}

const icons = {
  'apple-touch-icon.png': await rasterise(square, 180),
  'icon-192.png': await rasterise(rounded, 192),
  'icon-512.png': await rasterise(rounded, 512),
  'favicon.ico': icoFrom(await rasterise(rounded, 32), 32),
};
for (const [name, data] of Object.entries(icons)) writeFileSync(new URL(name, PUBLIC), data);
console.log(`public: ${Object.keys(icons).join(', ')}`);
