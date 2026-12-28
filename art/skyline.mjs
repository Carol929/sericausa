import { linear, rng } from "./lib.mjs";
import { mix } from "./palette.mjs";

/**
 * Lujiazui seen from the Bund: Oriental Pearl on the left, then Jin Mao,
 * the World Financial Center and Shanghai Tower. One pixel is about 0.8 m.
 * `p` holds the colours: lit and shade sides, glass, window light.
 */
export function skyline({ x0, base, p, seed = 5, s = 1, lights = 0 }) {
  const defs = [];
  // Two faces: one towards the light, one turned away from it.
  const grad = (a, b, c) => {
    const g = linear([[0, a], [0.1, mix(a, b, 0.55)], [0.6, b], [0.61, mix(b, c, 0.75)], [1, c]], { x2: 1, y2: 0 });
    defs.push(g.def);
    return g.ref;
  };
  const round = (a, b, c) => {
    const g = linear([[0, a], [0.42, b], [1, c]], { x2: 1, y2: 0 });
    defs.push(g.def);
    return g.ref;
  };
  const down = (a, b) => {
    const g = linear([[0, a], [1, b]]);
    defs.push(g.def);
    return g.ref;
  };
  const r = rng(seed);
  const tower = grad(p.lit, p.mid, p.shade);
  const glass = grad(p.glassLit, p.glass, p.glassShade);
  const sphere = round(p.sphereLit, p.sphere, p.sphereShade);
  const curved = round(p.glassLit, p.glass, p.glassShade);
  const base1 = grad(p.near, p.nearMid, p.nearShade);
  const base2 = grad(p.nearMid, mix(p.nearMid, p.nearShade, 0.35), p.nearShade);
  const far = down(p.far, p.farFoot);

  const windows = (x, y, w, h, n) => {
    if (!lights) return "";
    let out = "";
    for (let i = 0; i < n * lights; i++) {
      const cx = x + 6 + Math.floor((r() * (w - 14)) / 9) * 9;
      const cy = y + 10 + Math.floor((r() * (h - 24)) / 12) * 12;
      out += `<rect x="${cx}" y="${cy}" width="5" height="7" rx="1.5" fill="${r() < 0.75 ? p.window : p.window2}" opacity="${(0.45 + r() * 0.55).toFixed(2)}"/>`;
    }
    return out;
  };
  /** A plain building with one of a few rooflines. */
  const block = (x, w, h, fill, kind) => {
    const e = Math.min(6, w / 6);
    const roofs = [
      `M${x} 0V${-h + e}q0 ${-e} ${e} ${-e}h${w - 2 * e}q${e} 0 ${e} ${e}V0Z`,
      `M${x} 0V${-h * 0.86}q0 -4 4 -4h${w * 0.14}V${-h + 4}q0 -4 4 -4h${w * 0.72 - 16}q4 0 4 4V${-h * 0.86 - 4}h${w * 0.14}q4 0 4 4V0Z`,
      `M${x} 0V${-h * 0.92}Q${x + w * 0.5} ${-h * 1.09} ${x + w} ${-h * 0.92}V0Z`,
      `M${x} 0V${-h}q${w * 0.7} ${h * 0.02} ${w} ${h * 0.1}V0Z`,
    ];
    const mast = kind === 1 && h > 150 ? `<path d="M${x + w / 2} ${-h}v-34" stroke="${fill}" stroke-width="3" stroke-linecap="round"/>` : "";
    return `${mast}<path fill="${fill}" d="${roofs[kind]}"/>${windows(x, -h, w, h, (w * h) / 800)}`;
  };
  const row = (from, to, wMin, wVar, hMin, hVar, gap, fills, shape) => {
    let out = "";
    for (let x = from; x < to; ) {
      const w = wMin + r() * wVar;
      const h = (hMin + r() * r() * hVar) * shape(x);
      out += block(Math.round(x), Math.round(w), Math.round(h), fills[Math.floor(r() * fills.length)], Math.floor(r() * 4));
      x += w + r() * gap;
    }
    return out;
  };
  const hump = (x) => Math.min(1, Math.max(0.3, 1.12 - Math.abs(x - 520) / 1050));
  const back = row(-620, 1560, 26, 40, 130, 250, 10, [far], hump);
  const middle = row(-600, 1540, 34, 46, 80, 190, 20, [tower, glass], hump);
  const front = row(-560, 1500, 40, 62, 34, 84, 26, [base1, base2], (x) => (x > 0 && x < 330 ? 0.4 : 1));

  // Oriental Pearl, 468 m.
  const pearl = `<g transform="translate(90 0)">
    <path fill="${tower}" d="M-92 0L-26 -128h13L-70 0ZM92 0L26 -128h-13L70 0Z"/>
    <rect x="-24" y="-352" width="13" height="352" rx="4" fill="${tower}"/><rect x="-6.5" y="-352" width="13" height="352" rx="4" fill="${tower}"/><rect x="11" y="-352" width="13" height="352" rx="4" fill="${tower}"/>
    ${[178, 214, 250, 286].map((y) => `<circle cy="${-y}" r="12" fill="${sphere}"/>`).join("")}
    <circle cy="-120" r="49" fill="${sphere}"/><path d="M-48 -120a49 14 0 0 0 96 0" fill="none" stroke="${p.line}" stroke-width="4" opacity=".55"/>
    <circle cy="-344" r="40" fill="${sphere}"/><path d="M-39 -344a40 12 0 0 0 78 0" fill="none" stroke="${p.line}" stroke-width="4" opacity=".55"/>
    <rect x="-7" y="-436" width="14" height="60" rx="5" fill="${tower}"/><circle cy="-440" r="14" fill="${sphere}"/>
    <path fill="${tower}" d="M-4 -450h8l-2.6 -138h-2.8Z"/>
    ${lights ? `<circle cy="-120" r="49" fill="${p.glow}" opacity=".35"/><circle cy="-344" r="40" fill="${p.glow}" opacity=".35"/>` : ""}
  </g>`;

  // Jin Mao, 420 m: stepped like a pagoda.
  const tiers = [[52, 0, 190], [47, 190, 80], [42, 270, 62], [36, 332, 48], [29, 380, 36], [21, 416, 26], [12, 442, 20]];
  const jinmao = `<g transform="translate(470 0)">${tiers
    .map(([w, y, h]) => `<path fill="${tower}" d="M${-w} ${-y}V${-y - h + 6}q0 -6 -4 -9h${2 * w + 8}q-4 3 -4 9V${-y}Z"/>`)
    .join("")}<path fill="${tower}" d="M-3 -460h6l-2 -66h-2Z"/>${windows(-46, -330, 92, 330, 40)}</g>`;

  // World Financial Center, 492 m: a chisel with an opening at the top.
  const swfc = `<g transform="translate(622 0)"><path fill-rule="evenodd" fill="${glass}" d="M-58 0C-58 -230 -46 -430 -37 -606q1 -9 9 -9H28q8 0 9 9C46 -430 58 -230 58 0ZM-23 -592L-17 -536H17L23 -592Z"/><path d="M0 -528V0" stroke="${p.line}" stroke-width="3" opacity=".28"/>${windows(-44, -440, 88, 440, 46)}</g>`;

  // Shanghai Tower, 632 m: a rounded, twisting taper.
  const tall = `<g transform="translate(796 0)">
    <path fill="${curved}" d="M-68 0C-66 -250 -58 -520 -40 -742C-36 -776 -12 -792 14 -784C34 -778 40 -762 42 -736C56 -520 66 -250 68 0Z"/>
    <path fill="${p.glassShade}" opacity=".5" d="M68 0C66 -250 56 -520 42 -736C40 -762 34 -778 14 -784C20 -640 -34 -420 12 -230C28 -150 30 -70 26 0Z"/>
    <path fill="none" stroke="${p.glassLit}" stroke-width="5" stroke-linecap="round" opacity=".8" d="M14 -782C20 -640 -34 -420 12 -230C28 -150 30 -70 26 0"/>
    ${[90, 180, 270, 360, 450, 540, 630].map((y) => `<path d="M${-66 + y * 0.034} ${-y}q${66 - y * 0.034} 9 ${2 * (66 - y * 0.034)} 0" fill="none" stroke="${p.line}" stroke-width="2.5" opacity=".25"/>`).join("")}
    ${windows(-52, -640, 104, 640, 80)}
  </g>`;

  // The Convention Center's two globes sit at the water's edge by the Pearl.
  const globes = `<g transform="translate(236 0)"><path fill="${tower}" d="M-74 0V-44q0 -10 10 -10H64q10 0 10 10V0Z"/><path d="M-112 0a40 40 0 0 1 80 0ZM36 0a34 34 0 0 1 68 0Z" fill="${sphere}"/></g>`;

  const body = `<g opacity=".7">${back}</g><g opacity=".9">${middle}</g>${jinmao}${swfc}${tall}${pearl}${front}${globes}`;
  return { defs: `<defs>${defs.join("")}</defs>`, body: `<g transform="translate(${x0} ${base}) scale(${s})">${body}</g>`, inner: body };
}
