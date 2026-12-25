// Rasterise public/favicon.svg into the PNG/ICO sizes browsers and phones ask for.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const svg = await readFile(new URL('../public/favicon.svg', import.meta.url));
// iOS paints see-through corners black before it rounds the icon itself, so its copy is a full square.
const kare = Buffer.from(svg.toString().replace(' rx="14"', ''));
const raster = (size, kaynak = svg) =>
  sharp(kaynak, { density: 600 }).resize(size, size).png({ compressionLevel: 9 });
for (const [name, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await raster(size, name.startsWith('apple') ? kare : svg).toFile(
    fileURLToPath(new URL(`../public/${name}`, import.meta.url)),
  );
  console.log(name, size);
}
// ICO with a single 32px PNG entry (valid for all current browsers). The PNG
// stays in memory, so no stray favicon-32.png ends up in public/.
const png = await raster(32).toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, png]));
console.log('favicon.ico');
