import { H, W, glints, linear, mist, radial, range, rng, snowRange, svg } from "./lib.mjs";
import { c, mix } from "./palette.mjs";
import { archBridge, bamboo, boat, gardenBridge, grove, lantern, lotus, pagoda, panda, willow } from "./props.mjs";
import { skyline } from "./skyline.mjs";

const wisp = (x, y, w, h, o, fill = "#fffdf8") => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" opacity="${o}" filter="url(#b16)"/>`;

/** The Bund side of the river after dark, with the Garden Bridge. */
export function shanghai() {
  const y0 = 1090;
  const deep = mix(c.indigo, "#0d1622", 0.55);
  const sky = linear([[0, deep], [0.45, c.indigo], [0.66, mix(c.indigo, c.brown, 0.45)], [0.74, mix(c.champagne, c.brown, 0.45)], [1, c.brown]]);
  const glow = radial([[0, c.champagne, 0.6], [0.5, c.champagne, 0.16], [1, c.champagne, 0]]);
  const r = rng(12);
  const stars = Array.from({ length: 70 }, () => `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 620).toFixed(0)}" r="${(0.8 + r() * 1.5).toFixed(1)}" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`).join("");
  const night = {
    lit: mix(c.champagne, c.indigo, 0.35), mid: mix(c.indigo, c.champagne, 0.2), shade: mix(c.indigo, "#0d1622", 0.3),
    glassLit: mix(c.champagne, c.ivory, 0.2), glass: mix(c.indigo, c.celadon, 0.24), glassShade: mix(c.indigo, "#0d1622", 0.2),
    sphereLit: mix(c.vermilion, c.ivory, 0.45), sphere: c.vermilion, sphereShade: mix(c.cinnabar, c.indigo, 0.35),
    near: mix(c.indigo, c.champagne, 0.24), nearMid: mix(c.indigo, "#0d1622", 0.12), nearShade: mix(c.indigo, "#0d1622", 0.45),
    far: mix(c.indigo, c.champagne, 0.26), farFoot: mix(c.brown, c.champagne, 0.3), line: "#0d1622",
    window: "#ffe2a6", window2: c.champagne, glow: "#ffd9a0",
  };
  const city = skyline({ x0: 1190, base: y0, p: night, seed: 9, s: 1.06, lights: 0.8 });
  const water = linear([[0, mix(c.champagne, c.indigo, 0.55)], [0.12, mix(c.indigo, c.champagne, 0.16)], [0.5, mix(c.indigo, "#0d1622", 0.25)], [1, deep]]);
  const fade = linear([[0, "#fff", 0.7], [1, "#fff", 0]]);
  const steel = mix(c.indigo, "#0d1622", 0.62);
  return {
    sky: svg(`<defs>${sky.def}${glow.def}</defs><rect width="${W}" height="${H}" fill="${sky.ref}"/><g fill="${c.ivory}">${stars}</g><ellipse cx="1750" cy="1060" rx="1100" ry="430" fill="${glow.ref}"/>${wisp(700, 760, 520, 16, 0.12, c.champagne)}${wisp(1980, 560, 460, 15, 0.12, c.champagne)}`),
    far: svg(`${city.defs}<defs>${water.def}${fade.def}<mask id="rm"><rect y="${y0}" width="${W}" height="360" fill="${fade.ref}"/></mask></defs>${city.body}<rect y="${y0}" width="${W}" height="${H - y0}" fill="${water.ref}"/><g mask="url(#rm)"><g filter="url(#b8)" transform="translate(1190 ${y0}) scale(1.06 -.5)">${city.inner}</g></g>${glints({ seed: 3, y0: y0 + 4, y1: H, count: 260, color: "#ffdf9f", o: 0.7, cx: 1700, spread: 1000 })}${glints({ seed: 4, y0: y0 + 4, y1: H, count: 60, color: c.vermilion, o: 0.7, cx: 1290, spread: 130 })}`),
    near: svg(`<g transform="translate(0 0)">${gardenBridge(-210, 1290, 1.12, steel, mix(c.champagne, c.indigo, 0.2), "#ffe2a6")}</g><g transform="translate(-210 1398) scale(1.12 -.5)" opacity=".28" filter="url(#b4)">${gardenBridge(0, 0, 1, "#0d1622", c.champagne, "#ffe2a6")}</g>${boat(1560, 1372, 0.9, steel, mix(c.brown, "#0d1622", 0.4), c.champagne)}<circle cx="1560" cy="1352" r="60" fill="#ffd9a0" opacity=".22" filter="url(#b16)"/>`),
  };
}

/** West Lake early in the morning. */
export function hangzhou() {
  const y0 = 960;
  const sky = linear([[0, mix(c.celadon, c.ivory, 0.35)], [0.34, mix(c.celadon, c.ivory, 0.75)], [0.6, c.ivory], [1, c.ivory]]);
  const glow = radial([[0, "#fffdf6", 0.95], [0.35, "#fff6e2", 0.5], [1, "#fff6e2", 0]]);
  const water = linear([[0, mix(c.celadon, c.ivory, 0.72)], [0.25, mix(c.celadon, c.ivory, 0.3)], [0.65, mix(c.celadon, c.inkGreen, 0.28)], [1, mix(c.celadon, c.inkGreen, 0.68)]]);
  const g = (t) => mix(c.inkGreen, c.celadon, t);
  const leaf = { dark: g(0.28), light: g(0.85) };
  const stone = mix(c.sandstone, c.ivory, 0.35);
  const bridge = archBridge(stone, mix(c.sandstone, c.brown, 0.32), mix(c.brown, c.sandstone, 0.35));
  const causeway = `<path fill="${g(0.5)}" d="M720 1066Q960 1040 1180 1046L1180 1078H700ZM1700 1046Q2060 1040 2440 1056V1086H1700Z"/>${grove({ x: 900, y: 1060, s: 0.72, seed: 31, n: 7, spread: 190, ground: g(0.5), ...leaf })}${grove({ x: 1950, y: 1060, s: 0.8, seed: 32, n: 8, spread: 230, ground: g(0.5), ...leaf })}${grove({ x: 2320, y: 1066, s: 0.95, seed: 33, n: 6, spread: 170, ground: g(0.5), ...leaf })}`;
  const middle = `${causeway}<g transform="translate(1440 1052)">${bridge}</g>`;
  const fade = linear([[0, "#fff", 0.62], [1, "#fff", 0]]);
  return {
    sky: svg(`<defs>${sky.def}${glow.def}</defs><rect width="${W}" height="${H}" fill="${sky.ref}"/><circle cx="1180" cy="620" r="620" fill="${glow.ref}"/><circle cx="1180" cy="600" r="92" fill="#fffdf6"/>${wisp(1050, 640, 260, 11, 0.9)}${wisp(1700, 420, 420, 15, 0.7)}`),
    far: svg(`${range({ y: y0, amp: 430, seed: 44, scale: 640, crest: mix(c.celadon, c.ivory, 0.42), foot: c.ivory, footY: y0 + 30, envelope: (x) => 0.55 + 0.5 * Math.sin((x / W) * Math.PI * 0.9 + 0.6) })}${mist(1300, y0 - 70, 1200, 34, c.ivory, 0.85, 32)}${range({ y: y0 + 10, amp: 360, seed: 61, scale: 520, crest: mix(c.celadon, c.inkGreen, 0.12), foot: c.ivory, footY: y0 + 34, envelope: (x) => 0.3 + 0.85 * Math.exp(-(((x - 2050) / 620) ** 2)) + 0.35 * Math.exp(-(((x - 200) / 420) ** 2)) })}<g transform="translate(1905 716) scale(.62)">${pagoda({ lit: g(0.8), mid: g(0.45), shade: g(0.2), wall: mix(c.champagne, c.ivory, 0.55), wallShade: g(0.7) }, 7)}</g>${grove({ x: 1905, y: 728, s: 0.42, seed: 51, n: 8, spread: 210, dark: g(0.6), light: mix(c.celadon, c.ivory, 0.25) })}${range({ y: y0 + 16, amp: 250, seed: 77, scale: 430, crest: g(0.62), foot: mix(c.celadon, c.ivory, 0.6), footY: y0 + 34, solid: 0.6, envelope: (x) => 0.18 + 0.9 * Math.exp(-(((x - 2200) / 560) ** 2)) + 0.3 * Math.exp(-(((x - 60) / 380) ** 2)) })}${mist(1300, y0 + 2, 1300, 24, c.ivory, 0.9, 16)}`),
    city: svg(`<defs>${water.def}${fade.def}<mask id="rm"><rect y="1070" width="${W}" height="250" fill="${fade.ref}"/></mask></defs><rect y="${y0 + 20}" width="${W}" height="${H - y0 - 20}" fill="${water.ref}"/>${middle}<g mask="url(#rm)"><g filter="url(#b4)" transform="translate(0 2152) scale(1 -1)">${middle}</g></g>${glints({ seed: 13, y0: 1080, y1: H, count: 150, color: "#fffdf6", o: 0.6 })}${glints({ seed: 14, y0: 1000, y1: H, count: 60, color: "#fffdf6", o: 0.9, cx: 1180, spread: 160 })}${boat(1060, 1216, 0.78, mix(c.brown, c.sandalwood, 0.5), c.brown, c.champagne)}<ellipse cx="1060" cy="1246" rx="112" ry="9" fill="${c.inkGreen}" opacity=".35" filter="url(#b4)"/>`),
    near: svg(`${lotus({ seed: 19, x0: 1300, x1: 2440, y0: 1330, y1: 1490, n: 26, pad: g(0.18), padLight: g(0.42), bud: mix(c.vermilion, c.ivory, 0.6), stem: mix(c.inkGreen, c.sandalwood, 0.3) })}${lotus({ seed: 20, x0: -40, x1: 520, y0: 1410, y1: 1500, n: 9, pad: g(0.18), padLight: g(0.42), bud: mix(c.vermilion, c.ivory, 0.6), stem: mix(c.inkGreen, c.sandalwood, 0.3) })}${willow({ x: 2460, y: -130, seed: 6, strands: 34, width: 1000, length: 900, bough: mix(c.brown, c.inkGreen, 0.5), leaf: g(0.2), leaf2: g(0.52), sway: 40, dir: -1 })}`),
  };
}

/** A bamboo grove near Chengdu, with snow mountains behind. */
export function chengdu() {
  const sky = linear([[0, mix(c.champagne, c.ivory, 0.55)], [0.5, mix(c.champagne, c.ivory, 0.82)], [1, c.ivory]]);
  const glow = radial([[0, "#fffaf0", 0.95], [0.45, "#fff1d2", 0.4], [1, "#fff1d2", 0]]);
  const g = (t) => mix(c.inkGreen, c.celadon, t);
  const pale = { light: mix(c.celadon, c.ivory, 0.45), dark: mix(c.celadon, c.champagne, 0.25), leaf: mix(c.celadon, c.ivory, 0.3), leaf2: mix(c.celadon, c.champagne, 0.3) };
  const mid = { light: g(0.85), dark: g(0.42), leaf: g(0.62), leaf2: g(0.45) };
  const dark = { light: g(0.42), dark: mix(c.inkGreen, c.sandalwood, 0.35), leaf: g(0.12), leaf2: mix(c.inkGreen, c.sandalwood, 0.15) };
  const ground = linear([[0, g(0.45)], [1, mix(c.inkGreen, c.sandalwood, 0.35)]]);
  // Western Sichuan's snow line is a long, broken range, never a single cone.
  const snow = snowRange({
    y: 1040, seed: 8, light: "#fffdf8", shade: mix(c.celadon, c.ivory, 0.5), foot: c.ivory,
    peaks: [[640, 300, 330], [980, 330, 360], [60, 360, 360], [330, 420, 400], [820, 440, 390], [520, 350, 300], [180, 280, 260], [1180, 270, 320]],
  });
  const pads = { fur: "#fdfaf3", furShade: mix(c.sandstone, c.brown, 0.2), dark: c.sandalwood, darkLight: c.brown, pad: mix(c.brown, c.sandstone, 0.35), stalk: g(0.72), stalkDark: g(0.25), leaf: g(0.36) };
  return {
    sky: svg(`<defs>${sky.def}${glow.def}</defs><rect width="${W}" height="${H}" fill="${sky.ref}"/><circle cx="1250" cy="430" r="760" fill="${glow.ref}"/>${snow}${range({ y: 1050, amp: 300, seed: 95, scale: 420, crest: mix(c.celadon, c.ivory, 0.35), foot: c.ivory, footY: 1100, envelope: () => 0.8 })}${mist(1200, 1010, 1300, 60, c.ivory, 0.85)}${bamboo({ seed: 2, xs: [1010, 1120, 1290, 1420, 1500, 1660, 1790, 1905, 2060, 2170, 2310], y1: 1260, w: 20, ...pale })}${bamboo({ seed: 7, xs: [1220, 1590, 1980, 2240, 2370], y1: 1300, w: 30, ...mid })}${mist(1700, 1200, 1100, 70, c.ivory, 0.7)}`),
    city: svg(`<defs>${ground.def}</defs><path fill="${ground.ref}" d="M-20 1290C300 1230 620 1262 960 1250C1360 1236 1800 1210 2420 1262V1520H-20Z"/>${grove({ x: 1130, y: 1290, s: 0.8, seed: 41, n: 6, spread: 170, dark: g(0.1), light: g(0.6), ground: g(0.34) })}${grove({ x: 2300, y: 1300, s: 1.1, seed: 42, n: 6, spread: 150, dark: g(0.05), light: g(0.5), ground: g(0.34) })}<g transform="translate(1720 1392) scale(1.16)">${panda(pads)}</g>`),
    near: svg(`${bamboo({ seed: 16, xs: [2180, 2330], y1: 1540, w: 58, leaves: 6, ...dark })}${lantern(1290, 190, 1.15, c.vermilion, c.cinnabar, c.champagne)}${lantern(1480, 90, 0.86, c.vermilion, c.cinnabar, c.champagne)}`),
  };
}
