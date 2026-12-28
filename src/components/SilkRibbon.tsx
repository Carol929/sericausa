"use client";

import { useEffect, useRef } from "react";

/**
 * A ribbon of silk drawn with WebGL. It unrolls across the opening scene once, then keeps drifting,
 * and moves a little faster while the page scrolls. Without WebGL the scene simply has no ribbon.
 */

const POINTS = 11;
/** Where the ribbon runs: x in canvas widths, y in heights of the opening scene. */
const WIDE = [1.3, 0.5, 1.16, 0.56, 1.0, 0.66, 0.84, 0.82, 0.66, 0.8, 0.5, 0.78, 0.36, 0.9, 0.2, 0.93, 0.07, 1.02, 0.09, 1.16, 0.13, 1.28];
const TALL = [1.7, 0.56, 1.4, 0.58, 1.0, 0.64, 0.62, 0.745, 0.18, 0.765, -0.04, 0.87, 0.24, 0.975, 0.72, 0.975, 1.05, 1.03, 1.3, 1.08, 1.5, 1.1];

const VERTEX = `
attribute vec2 a;
uniform vec2 pts[${POINTS}];
uniform vec2 view;
uniform float hero, time, grow, half_, drop;
varying vec3 n;
varying float v;
varying float u;
vec2 spline(float k) {
  float s = clamp(k, 0.0, 0.9999) * float(${POINTS - 3});
  int i = int(s);
  float t = s - float(i), r = 1.0 - t;
  return (pts[i] * r * r * r + pts[i + 1] * (3.0 * t * t * t - 6.0 * t * t + 4.0)
    + pts[i + 2] * (-3.0 * t * t * t + 3.0 * t * t + 3.0 * t + 1.0) + pts[i + 3] * t * t * t) / 6.0;
}
vec2 centre(float k) {
  vec2 p = spline(k) * vec2(view.x, hero);
  p.y += hero * (0.016 * sin(k * 10.0 - time * 0.55) + 0.009 * sin(k * 19.0 - time * 0.8 + 1.0));
  p.x += view.x * 0.008 * sin(k * 13.0 - time * 0.45);
  return p;
}
void main() {
  u = a.x * grow;
  v = a.y;
  vec2 c = centre(u);
  vec2 along = normalize(centre(u + 0.004) - c);
  vec2 across = vec2(-along.y, along.x);
  float turn = 0.35 + 0.95 * sin(u * 12.0 - time * 0.38 + 0.4) + 0.4 * sin(u * 23.0 - time * 0.6 + 2.0);
  float bow = 0.95 * sin(u * 15.0 - time * 0.42 + 1.2) * v * 0.5;
  float angle = turn + bow * 2.0;
  float w = half_ * mix(0.12, 1.0, smoothstep(0.0, 0.16, grow - u));
  // An arc across the ribbon, starting on its centre line.
  vec2 bend = vec2(cos(turn + bow), sin(turn + bow)) * (abs(bow) < 0.001 ? 1.0 : sin(bow) / bow) * v * w;
  vec2 p = c + across * bend.x + vec2(0.35, 1.0) * drop;
  n = vec3(-sin(angle) * across, cos(angle));
  gl_Position = vec4(p.x / view.x * 2.0 - 1.0, 1.0 - p.y / view.y * 2.0, -bend.y / 600.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec3 n;
varying float v;
varying float u;
uniform float shadow;
void main() {
  if (shadow > 0.0) {
    float soft = shadow * (1.0 - smoothstep(0.1, 1.0, abs(v)));
    gl_FragColor = vec4(vec3(0.10, 0.09, 0.11) * soft, soft);
    return;
  }
  vec3 m = normalize(n);
  float back = m.z < 0.0 ? 1.0 : 0.0;
  if (back > 0.5) m = -m;
  float d = dot(m, normalize(vec3(-0.42, -0.62, 0.66))) * 0.5 + 0.5;
  vec3 deep = vec3(0.32, 0.055, 0.05), red = vec3(0.702, 0.149, 0.118), bright = vec3(0.851, 0.251, 0.196);
  vec3 col = mix(deep, red, smoothstep(0.28, 0.72, d));
  col = mix(col, bright, smoothstep(0.72, 0.99, d) * 0.72);
  col += vec3(1.0, 0.78, 0.66) * pow(max(dot(m, normalize(vec3(-0.24, -0.36, 0.9))), 0.0), 26.0) * 0.13;
  col *= 1.0 - back * 0.22;
  col *= 1.0 + 0.012 * sin(v * 150.0);
  float edge = smoothstep(0.9, 0.915, abs(v)) * (1.0 - smoothstep(0.955, 0.97, abs(v)));
  col = mix(col, vec3(0.80, 0.68, 0.46) * (0.55 + 0.6 * d), edge * 0.9);
  gl_FragColor = vec4(col, 1.0);
}`;

function mesh(along: number, across: number) {
  const data: number[] = [];
  for (let j = 0; j < across; j++) {
    const v0 = (j / across) * 2 - 1;
    const v1 = ((j + 1) / across) * 2 - 1;
    if (j) data.push(0, v0);
    for (let i = 0; i <= along; i++) data.push(i / along, v0, i / along, v1);
    data.push(1, v1);
  }
  return new Float32Array(data);
}

export function SilkRibbon() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const gl = canvas?.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!canvas || !host || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const strip = mesh(300, 18);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, strip, gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const [pts, view, hero, time, grow, half, drop, shadow] = ["pts", "view", "hero", "time", "grow", "half_", "drop", "shadow"].map(at);

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let clock = 3;
    let grown = still.matches ? 1 : 0;
    let previous = 0;
    let scrolled = scrollY;
    let push = 0;
    let frame = 0;
    let visible = true;
    let width = 0;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const ratio = Math.min(devicePixelRatio, w < 700 ? 2 : 1.5);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(view, w, h);
      gl.uniform1f(hero, host.clientHeight);
      gl.uniform2fv(pts, w / host.clientHeight < 0.95 ? TALL : WIDE);
      width = Math.max(27, Math.min(78, w * 0.047));
      draw();
    };
    const draw = () => {
      const t = Math.min(1, grown);
      gl.uniform1f(time, clock);
      gl.uniform1f(grow, Math.max(0.001, t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2));
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const count = strip.length / 2;
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(shadow, 0.3);
      gl.uniform1f(drop, 26);
      gl.uniform1f(half, width * 1.35);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
      gl.enable(gl.DEPTH_TEST);
      gl.uniform1f(shadow, 0);
      gl.uniform1f(drop, 0);
      gl.uniform1f(half, width);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
    };
    const tick = (now: number) => {
      const step = Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;
      push += (Math.min(3, Math.abs(scrollY - scrolled) / 14) - push) * 0.08;
      scrolled = scrollY;
      clock += step * (1 + push);
      grown += step / 3.2;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (still.matches) {
        grown = 1;
        draw();
      } else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(canvas);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", update);
      still.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
