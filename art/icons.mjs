/** Makes the icon files from public/logo.svg.   node art/icons.mjs */
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const logo = readFileSync("public/logo.svg", "utf8");
const png = (size, svg = logo) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size, { fit: "fill" }).png({ compressionLevel: 9, palette: true }).toBuffer();

copyFileSync("public/logo.svg", "src/app/icon.svg");
writeFileSync("public/icon-512.png", await png(512));
// iOS rounds the corners itself.
writeFileSync("src/app/apple-icon.png", await png(180, logo.replace('rx="35.9"', 'rx="0"')));

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(size)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
images.forEach((image, i) => {
  const at = 6 + i * 16;
  head.writeUInt8(sizes[i], at);
  head.writeUInt8(sizes[i], at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(image.length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...images]));
