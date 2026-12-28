import { H, W, glints, linear, mist, radial, range, svg } from "./lib.mjs";
import { c, mix } from "./palette.mjs";
import { grove, pagoda } from "./props.mjs";
import { skyline } from "./skyline.mjs";

const HORIZON = 1130;
const haze = (t) => mix(c.indigo, c.sandstone, t);
const dawn = {
  lit: mix(c.champagne, c.ivory, 0.5), mid: haze(0.6), shade: haze(0.4),
  glassLit: mix(c.champagne, c.ivory, 0.55), glass: haze(0.52), glassShade: haze(0.28),
  sphereLit: mix(c.vermilion, c.ivory, 0.62), sphere: mix(c.cinnabar, c.sandstone, 0.38), sphereShade: mix(c.cinnabar, c.indigo, 0.42),
  near: mix(c.champagne, c.sandstone, 0.4), nearMid: haze(0.44), nearShade: haze(0.24),
  far: haze(0.74), farFoot: haze(0.92), line: c.indigo,
};

export function hero() {
  const sky = linear([[0, mix(c.celadon, c.ivory, 0.62)], [0.22, c.ivory], [0.5, c.ivory], [0.68, mix(c.champagne, c.ivory, 0.62)], [0.76, mix(c.champagne, c.ivory, 0.42)], [1, c.sandstone]]);
  const glow = radial([[0, "#fffaf0", 0.95], [0.22, mix(c.champagne, "#fff3dc", 0.45), 0.5], [0.5, c.champagne, 0.2], [0.78, c.champagne, 0.05], [1, c.champagne, 0]]);
  const sun = linear([[0, "#fffdf6"], [1, mix(c.champagne, "#ffe9c2", 0.55)]]);
  const wisp = (x, y, w, h, o) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fffdf8" opacity="${o}" filter="url(#b16)"/>`;
  const skyLayer = svg(`<defs>${sky.def}${glow.def}${sun.def}</defs>
    <rect width="${W}" height="${H}" fill="${sky.ref}"/>
    <circle cx="1530" cy="860" r="820" fill="${glow.ref}"/>
    <circle cx="1530" cy="860" r="172" fill="${sun.ref}"/>
    ${wisp(1360, 930, 330, 13, 0.9)}${wisp(1720, 846, 240, 10, 0.8)}${wisp(2080, 470, 380, 16, 0.7)}${wisp(980, 690, 340, 14, 0.75)}${wisp(1880, 660, 300, 12, 0.6)}`);

  const leftTall = (x) => 0.34 + 0.95 * Math.exp(-(((x - 240) / 760) ** 2));
  const farLayer = svg(`
    ${range({ y: 1090, amp: 400, seed: 21, scale: 520, crest: mix(c.celadon, c.sandstone, 0.35), foot: c.ivory, footY: 1150, envelope: leftTall })}
    ${mist(500, 1010, 900, 60, c.ivory, 0.8)}
    ${range({ y: 1120, amp: 320, seed: 34, scale: 430, crest: mix(c.indigo, c.celadon, 0.62), foot: c.ivory, footY: 1160, envelope: (x) => leftTall(x) * (x > 1300 ? 0.55 : 1) })}
    ${mist(300, 1085, 800, 46, c.ivory, 0.85, 32)}
    ${mist(1900, 1090, 700, 46, mix(c.champagne, c.ivory, 0.7), 0.8, 32)}`);

  const city = skyline({ x0: 1220, base: HORIZON, p: dawn });
  const water = linear([[0, mix(c.champagne, c.ivory, 0.5)], [0.2, mix(c.sandstone, c.celadon, 0.4)], [0.6, haze(0.42)], [1, haze(0.12)]]);
  const fade = linear([[0, "#fff", 0.5], [1, "#fff", 0]]);
  const cityLayer = svg(`${city.defs}<defs>${water.def}${fade.def}<mask id="rm"><rect x="0" y="${HORIZON}" width="${W}" height="330" fill="${fade.ref}"/></mask></defs>
    ${city.body}
    ${mist(1700, HORIZON - 8, 900, 20, c.ivory, 0.8, 16)}
    <rect y="${HORIZON}" width="${W}" height="${H - HORIZON}" fill="${water.ref}"/>
    <g mask="url(#rm)"><g filter="url(#b4)" transform="translate(1220 ${HORIZON}) scale(1 -.42)">${city.inner}</g></g>
    ${glints({ seed: 8, y0: HORIZON + 8, y1: H, count: 150, color: "#fffaf0", o: 0.6 })}
    ${glints({ seed: 9, y0: HORIZON + 4, y1: H, count: 190, color: "#fff3d6", o: 0.95, cx: 1530, spread: 190 })}
    ${glints({ seed: 10, y0: HORIZON + 60, y1: H, count: 70, color: c.indigo, o: 0.22 })}`);

  const bank = linear([[0, haze(0.14)], [1, mix(c.indigo, c.sandalwood, 0.35)]]);
  const bank2 = linear([[0, mix(c.indigo, c.celadon, 0.5)], [1, haze(0.2)]]);
  const leaf = { dark: mix(c.inkGreen, c.indigo, 0.35), light: mix(c.inkGreen, c.celadon, 0.55) };
  const g2 = mix(mix(c.indigo, c.celadon, 0.5), haze(0.2), 0.14);
  const nearLayer = svg(`<defs>${bank.def}${bank2.def}</defs>
    <path fill="${bank2.ref}" d="M-20 1236C140 1196 330 1206 520 1192C700 1178 880 1172 1000 1200C1110 1226 1120 1262 1230 1300C1380 1352 1500 1420 1580 1520H-20Z"/>
    ${grove({ x: 560, y: 1204, s: 0.86, seed: 4, n: 8, spread: 190, ground: g2, ...leaf })}
    <g transform="translate(850 1190) scale(0.86)">${pagoda({ lit: mix(c.champagne, c.ivory, 0.2), mid: mix(c.brown, c.indigo, 0.3), shade: mix(c.indigo, c.sandalwood, 0.2), wall: mix(c.champagne, c.ivory, 0.62), wallShade: haze(0.4) })}</g>
    ${grove({ x: 1000, y: 1222, s: 0.7, seed: 11, n: 5, spread: 100, ground: g2, ...leaf })}
    ${grove({ x: 850, y: 1208, s: 0.5, seed: 15, n: 6, spread: 120, ground: g2, ...leaf })}
    <path fill="${bank.ref}" d="M-20 1322C140 1262 300 1262 470 1312C660 1368 820 1430 1040 1462C1200 1484 1330 1494 1440 1520H-20Z"/>
    ${grove({ x: 90, y: 1310, s: 1.3, seed: 21, n: 7, spread: 170, dark: mix(c.inkGreen, c.sandalwood, 0.45), light: mix(c.inkGreen, c.celadon, 0.18), ground: haze(0.12) })}`);
  return { sky: skyLayer, far: farLayer, city: cityLayer, near: nearLayer };
}

/** Distant hills on a clear ground, for the head of the inner pages. */
export function hills() {
  const y = 1400;
  const layer = (o) => range({ footY: y + 90, foot: c.ivory, ...o });
  return {
    band: svg(`${layer({ y: y - 40, amp: 520, seed: 205, scale: 560, crest: mix(c.celadon, c.ivory, 0.55), envelope: (x) => 0.2 + 0.85 * (x / W) })}${mist(1300, y - 110, 1300, 40, c.ivory, 0.8, 32)}${layer({ y, amp: 430, seed: 214, scale: 470, crest: mix(c.celadon, c.ivory, 0.18), envelope: (x) => 0.12 + 0.9 * (x / W) ** 1.4 })}${mist(1500, y - 40, 1300, 36, c.ivory, 0.75, 32)}${layer({ y: y + 40, amp: 330, seed: 233, scale: 420, crest: mix(c.celadon, c.inkGreen, 0.28), envelope: (x) => 0.08 + 0.95 * (x / W) ** 2 })}${mist(1300, y + 70, 1400, 34, c.ivory, 0.95, 16)}`),
  };
}
