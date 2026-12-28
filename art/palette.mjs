/** The Serica palette. Scenes mix these colours; nothing else is introduced. */
export const c = {
  cinnabar: "#b3261e",
  vermilion: "#d94032",
  champagne: "#c5a46d",
  ivory: "#f8f5ef",
  sandstone: "#e8dfd2",
  sandalwood: "#302522",
  indigo: "#23374d",
  gold: "#b49a64",
  inkGreen: "#29483d",
  celadon: "#a8bba6",
  brown: "#59463c",
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** `t` of the way from colour `a` to colour `b`. */
export function mix(a, b, t) {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
