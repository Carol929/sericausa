"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "./Arrow";

/** One row that scrolls sideways, by touch, by keyboard or with the two buttons. */
export function Rail({ label, previous, next, children }: { label: string; previous: string; next: string; children: ReactNode }) {
  const strip = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const node = strip.current;
    if (!node) return;
    const update = () => {
      const start = node.scrollLeft < 8;
      const end = node.scrollLeft + node.clientWidth > node.scrollWidth - 8;
      setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    update();
    node.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const node = strip.current;
    const item = node?.querySelector("li");
    if (!node || !item) return;
    // As many whole pictures as fit, so that none is skipped.
    const step = item.getBoundingClientRect().width + parseFloat(getComputedStyle(item.parentElement!).columnGap || "0");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * step * Math.max(1, Math.floor(node.clientWidth / step) - 1), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="rail">
      <div ref={strip} className="rail__strip" role="region" aria-label={label} tabIndex={0} data-lenis-prevent-touch="">
        {children}
      </div>
      <div className="round-buttons">
        <button type="button" aria-label={previous} disabled={edge.start} onClick={() => move(-1)}>
          <Arrow flip />
        </button>
        <button type="button" aria-label={next} disabled={edge.end} onClick={() => move(1)}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}
