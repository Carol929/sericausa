"use client";

import { useEffect } from "react";

/** Eases mouse-wheel scrolling. Touch screens and reduced motion keep the browser's own scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stop: (() => void) | undefined;
    let left = false;
    import("lenis").then(({ default: Lenis }) => {
      if (left) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
      stop = () => lenis.destroy();
    });
    return () => {
      left = true;
      stop?.();
    };
  }, []);
  return null;
}
