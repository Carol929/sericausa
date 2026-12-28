import sharp from "sharp";
import { c, mix } from "./palette.mjs";

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const ramp = [
  [0, rgb(mix(c.cinnabar, c.sandalwood, 0.62))],
  [0.34, rgb(mix(c.cinnabar, c.sandalwood, 0.2))],
  [0.58, rgb(c.cinnabar)],
  [0.82, rgb(c.vermilion)],
  [1, rgb(mix(c.vermilion, c.ivory, 0.34))],
];
const color = (t) => {
  for (let i = 1; i < ramp.length; i++)
    if (t <= ramp[i][0]) {
      const [t0, a] = ramp[i - 1];
      const [t1, b] = ramp[i];
      const k = (t - t0) / (t1 - t0);
      return a.map((v, j) => v + (b[j] - v) * k);
    }
  return ramp.at(-1)[1];
};

/** A length of cinnabar silk lying in long, soft folds. */
export function silk(w = 2000, h = 1100) {
  const height = (x, y) => {
    const u = x / 1000;
    const v = y / 1000;
    const bend = 0.16 * Math.sin(u * 2.1 + 0.6) + 0.07 * Math.sin(u * 5.3 + v * 1.7);
    const s = v + bend + u * 0.34;
    const t = v * 0.8 - u * 0.24 + 0.1 * Math.sin(u * 3.4);
    return 0.05 * Math.sin(s * 9) + 0.017 * Math.sin(s * 21 + 1.3 + u * 2) + 0.016 * Math.sin(t * 15 + 2) + 0.005 * Math.sin(s * 47 + u * 6) + 0.003 * Math.sin(s * 31 - u * 9);
  };
  const data = Buffer.alloc(w * h * 3);
  const l = [-0.42, -0.62, 0.66];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const e = 2;
      const dx = ((height(x + e, y) - height(x - e, y)) / (2 * e)) * 1000;
      const dy = ((height(x, y + e) - height(x, y - e)) / (2 * e)) * 1000;
      const n = Math.hypot(dx, dy, 1);
      const d = ((-dx * l[0] - dy * l[1] + l[2]) / n) * 0.5 + 0.5;
      const [r, g, b] = color(0.04 + Math.pow(d, 1.9) * 0.64 + Math.pow(d, 30) * 0.2);
      const i = (y * w + x) * 3;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }
  return sharp(data, { raw: { width: w, height: h, channels: 3 } });
}
