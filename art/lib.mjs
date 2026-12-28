/** Helpers for drawing the site's scenes as SVG. Every scene is 2400 x 1500. */
export const W = 2400;
export const H = 1500;

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 1D noise, about -1 to 1. */
export function noise(seed) {
  const r = rng(seed);
  const v = Array.from({ length: 512 }, () => r() * 2 - 1);
  return (x) => {
    const i = Math.floor(x);
    const f = x - i;
    const s = f * f * (3 - 2 * f);
    return v[i & 511] * (1 - s) + v[(i + 1) & 511] * s;
  };
}

const n1 = (v) => Math.round(v * 10) / 10;

let uid = 0;
export const id = (p = "g") => `${p}${++uid}`;

export function linear(stops, { x1 = 0, y1 = 0, x2 = 0, y2 = 1, user = false } = {}) {
  const g = id();
  const body = stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}"${a < 1 ? ` stop-opacity="${a}"` : ""}/>`)
    .join("");
  const units = user ? ' gradientUnits="userSpaceOnUse"' : "";
  return { ref: `url(#${g})`, def: `<linearGradient id="${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${units}>${body}</linearGradient>` };
}

export function radial(stops, { cx = 0.5, cy = 0.5, r = 0.5 } = {}) {
  const g = id();
  const body = stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("");
  return { ref: `url(#${g})`, def: `<radialGradient id="${g}" cx="${cx}" cy="${cy}" r="${r}">${body}</radialGradient>` };
}

export const BLUR = [4, 8, 16, 32, 60]
  .map((b) => `<filter id="b${b}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${b}"/></filter>`)
  .join("");

/** A mountain range with rounded, layered crests, fading into mist at its foot. */
export function range({ y, amp, seed, scale = 420, crest, foot, footY, soft = 1.6, from = 0, to = W, envelope = () => 1, solid = 0 }) {
  const a = noise(seed);
  const b = noise(seed + 1);
  const c = noise(seed + 2);
  const pts = [];
  let top = 1e9;
  for (let x = from - 20; x <= to + 20; x += 6) {
    const big = Math.pow((a(x / scale + 9) + 1) / 2, soft);
    const mid = (b(x / (scale * 0.36) + 3) + 1) / 2;
    const h = (big * 0.74 + mid * 0.22 + c(x / (scale * 0.09)) * 0.018) * amp * envelope(x);
    const py = y - h;
    top = Math.min(top, py);
    pts.push(`${n1(x)} ${n1(py)}`);
  }
  const g = linear([[0, crest], [0.45, crest, 0.86], [1, foot, solid]], { y1: top, y2: footY ?? y + 60, x2: 0, user: true });
  return `<defs>${g.def}</defs><path fill="${g.ref}" d="M${pts.join("L")}L${to + 20} ${footY ?? y + 60}L${from - 20} ${footY ?? y + 60}Z"/>`;
}

/** A long snow range. Each peak is [x, height, half-width]; light comes from the left. */
export function snowRange({ y, peaks, seed, light, shade, foot }) {
  const r = rng(seed);
  const slope = (x0, y0, x1, y1, n, rough) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i + 1) / n;
      const ease = Math.pow(t, 0.86);
      const j = i === n - 1 ? 0 : (r() - 0.5) * rough;
      return `${n1(x0 + (x1 - x0) * t)} ${n1(y0 + (y1 - y0) * ease + j)}`;
    }).join("L");
  return peaks
    .map(([x, h, w]) => {
      const top = y - h;
      const lit = linear([[0, light], [0.5, light, 0.9], [1, foot, 0]], { y1: top, y2: y, x2: 0, user: true });
      const dark = linear([[0, shade], [0.5, shade, 0.7], [1, foot, 0]], { y1: top, y2: y, x2: 0, user: true });
      const left = slope(x, top, x - w, y, 11, h * 0.05);
      const right = slope(x, top, x + w * 1.1, y, 11, h * 0.05);
      let ridge = `M${x} ${top}`;
      for (let i = 1; i <= 8; i++) ridge += `L${n1(x + w * (i % 2 ? 0.13 : -0.03) * (i / 4 + 0.6) + w * 0.03 * i)} ${n1(top + (h * i) / 8)}`;
      return `<defs>${lit.def}${dark.def}</defs><path fill="${lit.ref}" stroke="${lit.ref}" stroke-width="5" stroke-linejoin="round" d="M${x} ${top}L${left}L${n1(x + w * 1.1)} ${y}L${x} ${top}Z"/><path fill="${dark.ref}" d="${ridge}L${n1(x + w * 1.1)} ${y}L${right.split("L").reverse().join("L")}Z"/>`;
    })
    .join("");
}

export const mist = (cx, cy, rx, ry, color, o, blur = 60) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${o}" filter="url(#b${blur})"/>`;

/** Light on water: fine rounded dashes, longer towards the viewer. */
export function glints({ seed, y0, y1, count, color, o = 0.5, cx = null, spread = W }) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const t = Math.pow(r(), 1.5);
    const y = y0 + (y1 - y0) * t;
    const w = (14 + r() * 70) * (0.5 + t * 2.2);
    const x = cx === null ? r() * W : cx + (r() + r() + r() - 1.5) * spread * (0.45 + t * 0.8);
    out += `<rect x="${n1(x - w / 2)}" y="${n1(y)}" width="${n1(w)}" height="${n1(1.4 + t * 2.4)}" rx="2" opacity="${n1((0.2 + r() * 0.8) * 10) / 10}"/>`;
  }
  return `<g fill="${color}" opacity="${o}">${out}</g>`;
}

export const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${BLUR}</defs>${body}</svg>`;
