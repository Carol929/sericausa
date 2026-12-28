import { linear, rng } from "./lib.mjs";
import { mix } from "./palette.mjs";

/** A seven-storey pagoda standing on (0, 0), about 420 high. */
export function pagoda(c, floors = 7) {
  const roof = linear([[0, c.lit], [0.45, c.mid], [1, c.shade]], { x2: 1, y2: 0 });
  const wall = linear([[0, c.wall], [0.5, c.wall], [1, c.wallShade]], { x2: 1, y2: 0 });
  let out = `<defs>${roof.def}${wall.def}</defs><path fill="${wall.ref}" d="M-92 0V-16H92V0Z"/>`;
  let y = -16;
  for (let i = 0; i < floors; i++) {
    const w = 62 - i * 5.6;
    const h = 38 - i * 1.7;
    const over = 26 - i * 1.2;
    out += `<rect x="${-w}" y="${y - h}" width="${2 * w}" height="${h}" fill="${wall.ref}"/>`;
    for (const dx of [-0.55, 0, 0.55])
      out += `<path fill="${c.shade}" opacity=".6" d="M${dx * w - 6} ${y - 2}v${-h * 0.42}a6 6 0 0 1 12 0v${h * 0.42}Z"/>`;
    y -= h;
    const e = w + over;
    out += `<path fill="${roof.ref}" d="M${-e - 6} ${y - 9}Q${-e + 8} ${y + 2} ${-w} ${y + 3}H${w}Q${e - 8} ${y + 2} ${e + 6} ${y - 9}Q${w * 0.9} ${y - 7} ${w - 7} ${y - 20}H${-w + 7}Q${-w * 0.9} ${y - 7} ${-e - 6} ${y - 9}Z"/>`;
    y -= 19;
  }
  out += `<path fill="${roof.ref}" d="M-24 ${y + 2}Q-6 ${y - 10} -3 ${y - 34}H3Q6 ${y - 10} 24 ${y + 2}Z"/><circle cy="${y - 40}" r="7" fill="${c.lit}"/><path d="M0 ${y - 44}V${y - 84}" stroke="${c.mid}" stroke-width="4" stroke-linecap="round"/><circle cy="${y - 58}" r="4.5" fill="${c.lit}"/>`;
  return out;
}

/** A clump of trees with rounded crowns, lit from the right. */
export function grove({ x, y, s = 1, seed = 1, n = 7, spread = 150, dark, light, ground }) {
  const r = rng(seed);
  const g = linear([[0, light], [1, dark]], { x1: 1, x2: 0, y1: 0, y2: 1 });
  let out = "";
  const crowns = Array.from({ length: n }, (_, i) => {
    const t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
    return { cx: t * spread + (r() - 0.5) * 30, cy: -34 - (1 - t * t) * 46 - r() * 22, q: 34 + r() * 26 };
  }).sort((a, b) => a.cy - b.cy);
  for (const { cx, cy, q } of crowns)
    out += `<path fill="${g.ref}" d="M${cx - q} ${cy + q * 0.5}a${q * 0.62} ${q * 0.62} 0 0 1 ${q * 0.34} ${-q * 0.98}a${q * 0.72} ${q * 0.72} 0 0 1 ${q * 1.3} ${-q * 0.02}a${q * 0.62} ${q * 0.62} 0 0 1 ${q * 0.36} ${q}Q${cx} ${cy + q * 1.2} ${cx - q} ${cy + q * 0.5}Z"/>`;
  return `<defs>${g.def}</defs><g transform="translate(${x} ${y}) scale(${s})">${out}${ground ? `<ellipse cx="0" cy="26" rx="${spread + 110}" ry="38" fill="${ground}"/>` : ""}</g>`;
}

/** Willow branches hanging from the top edge. Strands curve with the breeze. */
export function willow({ x, y = -20, seed = 3, strands = 26, width = 700, length = 560, bough, leaf, leaf2, sway = 46, dir = 1 }) {
  const r = rng(seed);
  let out = `<path d="M${x - dir * 60} ${y - 10}C${x + dir * width * 0.25} ${y + 60} ${x + dir * width * 0.6} ${y + 40} ${x + dir * width} ${y + 96}" fill="none" stroke="${bough}" stroke-width="13" stroke-linecap="round"/>`;
  for (let i = 0; i < strands; i++) {
    const t = (i + r() * 0.8) / strands;
    const sx = x + dir * width * t;
    const sy = y + 20 + 62 * t;
    const len = length * (0.5 + r() * 0.5) * Math.max(0.24, 1 - t * t * 0.86);
    const bend = sway * (0.5 + r() * 0.8) * dir;
    const at = (u) => [sx + bend * Math.sin(u * 2.2) * u * 1.5, sy + len * u];
    const p = [0, 0.25, 0.5, 0.75, 1].map(at).map((q) => q.map((v) => v.toFixed(1)).join(" "));
    out += `<path d="M${p.join("L")}" fill="none" stroke="${bough}" stroke-width="1.8" stroke-linejoin="round" opacity=".75"/>`;
    const color = r() < 0.5 ? leaf : leaf2;
    for (let u = 0.08; u < 1; u += 9.5 / len) {
      const [lx, ly] = at(u);
      const side = r() < 0.5 ? -1 : 1;
      const size = 17 + r() * 13;
      out += `<path fill="${color}" opacity="${(0.72 + r() * 0.28).toFixed(2)}" transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${(side * (18 + r() * 24)).toFixed(0)})" d="M0 0Q3.4 ${(size * 0.5).toFixed(1)} 0 ${size.toFixed(1)}Q-3.4 ${(size * 0.5).toFixed(1)} 0 0Z"/>`;
    }
  }
  return out;
}

/** A low wooden boat with a curved mat roof. */
export const boat = (x, y, s, dark, roof, light) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${dark}" d="M-120 -16Q-60 8 0 8T120 -18Q92 26 56 28H-58Q-96 26 -120 -16Z"/><path fill="${roof}" d="M-52 2Q-50 -46 0 -46T52 2Z"/><path d="M-30 -36Q-34 -14 -34 2M0 -46V2M30 -36Q34 -14 34 2" stroke="${light}" stroke-width="2.5" fill="none" opacity=".5"/><path d="M84 -4L96 -92" stroke="${dark}" stroke-width="4" stroke-linecap="round"/></g>`;

/** The Garden Bridge (Waibaidu): two riveted steel spans, about 1000 wide. */
export function gardenBridge(x, y, s, steel, light, lamp) {
  let out = "";
  for (const k of [0, 1]) {
    const x0 = k * 500;
    const top = (t) => -46 - 118 * Math.sin(Math.PI * Math.min(0.92, Math.max(0.08, t)));
    const pts = Array.from({ length: 9 }, (_, i) => [x0 + 18 + i * 58, i === 0 || i === 8 ? -34 : top(i / 8)]);
    out += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(0)).join(" ")).join("L")}" fill="none" stroke="${steel}" stroke-width="13" stroke-linejoin="round"/>`;
    out += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(0)).join(" ")).join("L")}" transform="translate(0 -5)" fill="none" stroke="${light}" stroke-width="2.5" stroke-linejoin="round" opacity=".8"/>`;
    pts.forEach(([px, py], i) => {
      out += `<path d="M${px} -4V${py.toFixed(0)}" stroke="${steel}" stroke-width="6"/>`;
      if (i > 0 && i < 8) {
        const [qx, qy] = pts[i < 4 ? i + 1 : i - 1];
        if (i !== 4) out += `<path d="M${px} -4L${qx} ${qy.toFixed(0)}" stroke="${steel}" stroke-width="4"/>`;
      }
      out += `<circle cx="${px}" cy="${(py - 6).toFixed(0)}" r="3.4" fill="${lamp}"/>`;
    });
  }
  const pier = (px, w) => `<path fill="${steel}" d="M${px - w} 18H${px + w}V96H${px - w}Z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${pier(0, 26)}${pier(500, 24)}${pier(1000, 26)}<rect x="-40" y="-6" width="1080" height="24" rx="3" fill="${steel}"/><path d="M-40 -6H1040" stroke="${light}" stroke-width="2.5" opacity=".7"/>${out}</g>`;
}

/** A single-arch stone bridge, as on West Lake's causeways. Width about 560. */
export function archBridge(stone, shade, line) {
  const g = linear([[0, stone], [1, shade]]);
  let rail = "";
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const px = -270 + 540 * t;
    const py = -8 - 128 * Math.sin(Math.PI * t) ** 1.15;
    rail += `<path d="M${px.toFixed(0)} ${(py + 2).toFixed(0)}v-26" stroke="${line}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const curve = (dy) => Array.from({ length: 41 }, (_, i) => `${(-270 + 13.5 * i).toFixed(0)} ${(-8 - 128 * Math.sin((Math.PI * i) / 40) ** 1.15 + dy).toFixed(1)}`).join("L");
  return `<defs>${g.def}</defs><path fill="${g.ref}" fill-rule="evenodd" d="M-300 6L-270 -8L${curve(0)}L300 6V24H78A78 78 0 0 0 -78 24H-300Z"/><path d="M-78 24A78 78 0 0 1 78 24" fill="none" stroke="${line}" stroke-width="5" opacity=".55"/>${rail}<path d="M${curve(-22)}" fill="none" stroke="${line}" stroke-width="5" stroke-linecap="round"/>`;
}

/** Lotus pads on the water, with a few buds. */
export function lotus({ seed, x0, x1, y0, y1, n, pad, padLight, bud, stem }) {
  const r = rng(seed);
  const items = Array.from({ length: n }, () => ({ x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0), k: r(), a: r() })).sort((a, b) => a.y - b.y);
  return items
    .map(({ x, y, k, a }) => {
      const s = (0.5 + ((y - y0) / (y1 - y0)) * 0.9) * (0.8 + k * 0.5);
      const flower = a > 0.8 ? `<path d="M10 -4Q4 -60 14 -104" fill="none" stroke="${stem}" stroke-width="4"/><path fill="${bud}" d="M14 -152Q34 -122 14 -98Q-6 -122 14 -152Z"/><path fill="${bud}" opacity=".7" d="M14 -140Q46 -128 16 -98Q-16 -128 14 -140Z"/>` : "";
      return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><ellipse rx="74" ry="21" cy="6" fill="${stem}" opacity=".25"/><path fill="${k < 0.5 ? pad : padLight}" d="M-72 0A72 20 0 1 1 60 11L4 0L34 18A72 20 0 0 1 -72 0Z"/><path d="M4 0L-50 -8M4 0L-20 -16M4 0L30 -16M4 0L58 -6M4 0L-44 10M4 0L-4 18" stroke="${stem}" stroke-width="1.6" opacity=".35"/>${flower}</g>`;
    })
    .join("");
}

/** Bamboo culms with nodes and leaf sprays. */
export function bamboo({ seed, xs, y0 = -20, y1, w, light, dark, leaf, leaf2, leaves = 5, lean = 0 }) {
  const r = rng(seed);
  const g = linear([[0, light], [0.4, mix2(light, dark)], [1, dark]], { x2: 1, y2: 0 });
  let out = `<defs>${g.def}</defs>`;
  for (const x of xs) {
    const width = w * (0.75 + r() * 0.5);
    const tilt = (r() - 0.5) * 3 + lean;
    let y = y1;
    let culm = "";
    while (y > y0) {
      const h = 120 + r() * 60;
      culm += `<rect x="${(-width / 2).toFixed(1)}" y="${(y - h).toFixed(0)}" width="${width.toFixed(1)}" height="${(h - 4).toFixed(0)}" rx="${(width * 0.22).toFixed(1)}" fill="${g.ref}"/><rect x="${(-width * 0.56).toFixed(1)}" y="${(y - h - 5).toFixed(0)}" width="${(width * 1.12).toFixed(1)}" height="6" rx="3" fill="${light}" opacity=".8"/>`;
      if (r() < leaves / 9) culm += spray(r, 0, y - h, r() < 0.5 ? -1 : 1, 0.8 + r() * 0.7, r() < 0.5 ? leaf : leaf2, dark);
      y -= h;
    }
    out += `<g transform="translate(${x} 0) rotate(${tilt.toFixed(2)} 0 ${y1})">${culm}</g>`;
  }
  return out;
}
const mix2 = (a, b) => mix(a, b, 0.45);

export function spray(r, x, y, dir, s, color, stem) {
  let out = `<path d="M0 0Q60 -34 128 -18" fill="none" stroke="${stem}" stroke-width="3"/>`;
  for (const [lx, ly, a, l] of [[128, -18, 14, 112], [112, -22, 44, 96], [96, -24, -16, 92], [74, -24, 62, 84], [58, -20, -30, 74], [44, -16, 30, 78]]) {
    const len = l * (0.85 + r() * 0.3);
    out += `<path fill="${color}" transform="translate(${lx} ${ly}) rotate(${(a + (r() - 0.5) * 14).toFixed(0)})" d="M0 0Q${len * 0.4} ${-len * 0.13} ${len} 0Q${len * 0.4} ${len * 0.13} 0 0Z"/>`;
  }
  return `<g transform="translate(${x} ${y.toFixed(0)}) scale(${(dir * s).toFixed(2)} ${s.toFixed(2)})">${out}</g>`;
}

/** A giant panda sitting and eating bamboo, about 640 high, sitting on (0, 0). */
export function panda({ fur, furShade, dark, darkLight, pad, stalk, stalkDark, leaf }) {
  const f = linear([[0, fur], [0.55, fur], [1, furShade]], { x1: 0.2, y1: 0, x2: 0.9, y2: 1 });
  const d = linear([[0, darkLight], [0.5, dark], [1, dark]], { x1: 0.1, y1: 0, x2: 0.9, y2: 1 });
  const r = rng(5);
  const foot = (x, a) => `<g transform="translate(${x} -52) rotate(${a})"><ellipse rx="74" ry="66" fill="${d.ref}"/><ellipse cy="10" rx="36" ry="27" fill="${pad}"/>${[[-36, -20], [-13, -34], [13, -34], [36, -20]].map(([px, py]) => `<ellipse cx="${px}" cy="${py}" rx="10" ry="12" fill="${pad}"/>`).join("")}</g>`;
  return `<defs>${f.def}${d.def}</defs>
    <ellipse cy="4" rx="270" ry="30" fill="${dark}" opacity=".28"/>
    <path fill="${f.ref}" d="M-206 -60C-236 -210 -170 -350 0 -352C170 -350 236 -210 206 -60C190 6 -190 6 -206 -60Z"/>
    <path fill="${furShade}" opacity=".55" d="M206 -60C236 -210 170 -350 0 -352C120 -320 170 -180 120 -20C160 -14 196 -26 206 -60Z"/>
    <path fill="${d.ref}" d="M-176 -262C-150 -350 -80 -366 0 -366C80 -366 150 -350 176 -262C120 -296 60 -304 0 -304C-60 -304 -120 -296 -176 -262Z"/>
    ${foot(-150, -14)}${foot(150, 14)}
    <path fill="${d.ref}" d="M168 -296C228 -250 232 -160 186 -112C160 -86 118 -102 116 -140C114 -186 128 -230 110 -270Z"/>
    <g transform="translate(0 -452)">
      <circle cx="-136" cy="-108" r="54" fill="${d.ref}"/><circle cx="136" cy="-108" r="54" fill="${d.ref}"/><circle cx="-132" cy="-100" r="27" fill="${darkLight}" opacity=".5"/><circle cx="132" cy="-100" r="27" fill="${darkLight}" opacity=".35"/>
      <path fill="${f.ref}" d="M0 -152C110 -152 182 -84 184 8C186 92 104 136 0 136C-104 136 -186 92 -184 8C-182 -84 -110 -152 0 -152Z"/>
      <path fill="${furShade}" opacity=".5" d="M184 8C182 -60 142 -116 78 -140C130 -70 130 50 44 134C122 126 186 84 184 8Z"/>
      <path fill="${dark}" d="M-108 -34C-88 -58 -52 -48 -46 -18C-42 8 -58 34 -84 42C-112 48 -128 24 -124 2C-122 -12 -116 -24 -108 -34ZM108 -34C88 -58 52 -48 46 -18C42 8 58 34 84 42C112 48 128 24 124 2C122 -12 116 -24 108 -34Z"/>
      <circle cx="-74" cy="-8" r="13" fill="#120d0b"/><circle cx="74" cy="-8" r="13" fill="#120d0b"/><circle cx="-69" cy="-13" r="4.6" fill="#fff"/><circle cx="79" cy="-13" r="4.6" fill="#fff"/>
      <ellipse cy="58" rx="62" ry="46" fill="${fur}"/><path fill="${dark}" d="M-25 32Q0 22 25 32Q22 54 0 58Q-22 54 -25 32Z"/><path d="M0 56V72M0 72Q-16 86 -32 76M0 72Q16 86 32 76" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><ellipse cx="-6" cy="35" rx="8" ry="3.5" fill="#fff" opacity=".45"/>
    </g>
    <g transform="translate(-58 -330) rotate(-38)"><rect x="-190" y="-13" width="330" height="26" rx="11" fill="${stalk}"/><path d="M-110 -13V13M-20 -13V13M70 -13V13" stroke="${stalkDark}" stroke-width="5"/><g transform="translate(-190 0) scale(-1 1)">${spray(r, 0, 0, 1, 1.15, leaf, stalkDark)}</g><g transform="translate(-120 -8) scale(-1 1) rotate(28)">${spray(r, 0, 0, 1, 0.8, leaf, stalkDark)}</g></g>
    <path fill="${d.ref}" d="M-172 -290C-246 -262 -262 -176 -204 -148C-160 -128 -122 -176 -106 -232C-96 -262 -58 -268 -52 -298C-46 -330 -92 -344 -118 -326Z"/>
    <path d="M-92 -318q12 14 26 12M-104 -300q14 16 32 12" fill="none" stroke="${darkLight}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
}

export function lantern(x, y, s, red, redDark, gold) {
  const g = linear([[0, redDark], [0.35, red], [0.6, red], [1, redDark]], { x2: 1, y2: 0 });
  return `<defs>${g.def}</defs><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -190V-74" stroke="${gold}" stroke-width="4"/><rect x="-32" y="-78" width="64" height="15" rx="5" fill="${gold}"/><ellipse rx="86" ry="66" fill="${g.ref}"/><path d="M0 -66V66M-30 -62Q-62 0 -30 62M30 -62Q62 0 30 62M-58 -49Q-86 0 -58 49M58 -49Q86 0 58 49" fill="none" stroke="${gold}" stroke-width="2.4" opacity=".6"/><rect x="-32" y="62" width="64" height="15" rx="5" fill="${gold}"/><path d="M0 77V104M-9 104H9L13 168H-13Z" stroke="${gold}" stroke-width="3" fill="${red}"/></g>`;
}
