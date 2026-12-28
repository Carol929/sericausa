"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks its content as waiting until it scrolls into view; the stylesheet does the rest.
 * Nothing is hidden without JavaScript, or if the content is already on screen.
 */
export function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || node.getBoundingClientRect().top < innerHeight * 0.9) return;
    node.dataset.waiting = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        delete node.dataset.waiting;
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} data-reveal="">
      {children}
    </div>
  );
}
