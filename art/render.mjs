/**
 * Draws the scenes and writes them to public/scenes as WebP.
 *   node art/render.mjs [scene]
 * Needs Chrome, which turns each SVG layer into a transparent picture.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { H, W } from "./lib.mjs";
import * as scenes from "./scenes.mjs";
import { silk } from "./silk.mjs";

const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const only = process.argv[2];
const out = fileURLToPath(new URL("../public/scenes/", import.meta.url));
mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "serica-art-"));
const full = { left: 0, top: 0, width: W, height: H };

async function save(image, name, width, quality) {
  const { size } = await image.resize({ width }).webp({ quality, alphaQuality: 70, effort: 6 }).toFile(join(out, `${name}.webp`));
  console.log(`${name}.webp ${Math.round(size / 1024)} KB`);
}

for (const [name, draw] of Object.entries(scenes)) {
  if (only && only !== name) continue;
  const pngs = [];
  for (const [layer, svg] of Object.entries(draw())) {
    const html = join(tmp, `${name}-${layer}.html`);
    const png = join(tmp, `${name}-${layer}.png`);
    writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}svg{display:block}</style>${svg}`);
    execFileSync(chrome, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${join(tmp, "profile")}`,
      "--default-background-color=00000000", `--window-size=${W},${H}`, `--screenshot=${png}`, pathToFileURL(html).href,
    ], { stdio: "ignore" });
    pngs.push(png);
    // The hills only fill the lower part of their canvas.
    const area = name === "hills" ? { ...full, top: 800, height: 700 } : full;
    const quality = layer === "sky" ? 88 : 76;
    await save(sharp(png).extract(area), `${name}-${layer}`, W, quality);
    await save(sharp(png).extract(area), `${name}-${layer}-m`, 1400, quality - 6);
  }
  if (pngs.length > 1) {
    const flat = await sharp(pngs[0]).extract(full).composite(pngs.slice(1).map((input) => ({ input }))).png().toBuffer();
    await save(sharp(flat), `${name}-flat`, 1400, 78);
  }
}
if (!only || only === "silk") await save(silk(), "silk", 2000, 72);
rmSync(tmp, { recursive: true, force: true });
