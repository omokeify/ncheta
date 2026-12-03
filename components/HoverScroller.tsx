"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const SPEED = 70; // pixels per second

/**
 * A row with no scrollbar that scrolls by itself, in a loop, while the mouse is over it.
 * Touch screens swipe it instead. With reduced motion it stays an ordinary scrolling row.
 */
export function HoverScroller({ label, style, children }: { label: string; style?: CSSProperties; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const stop = () => cancelAnimationFrame(frame.current);
  useEffect(() => stop, []);

  function start(pointerType: string) {
    const el = row.current;
    if (!el || pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = el.firstElementChild as HTMLElement;
    const copy = el.querySelector("[data-copy]")?.firstElementChild as HTMLElement | null;
    if (!copy) return;
    const loop = copy.offsetLeft - first.offsetLeft; // width of one full set
    let position = el.scrollLeft;
    let last = performance.now();
    const step = (now: number) => {
      position = (position + (SPEED * Math.max(0, now - last)) / 1000) % loop;
      last = now;
      el.scrollLeft = position;
      frame.current = requestAnimationFrame(step);
    };
    stop();
    frame.current = requestAnimationFrame(step);
  }

  return (
    <div ref={row} className="hover-scroller" role="group" aria-label={label} tabIndex={0} style={style}
      onPointerEnter={(e) => start(e.pointerType)} onPointerLeave={stop}>
      {children}
      {/* second set, so the loop has no visible end */}
      <div className="loop-copy" data-copy aria-hidden>{children}</div>
    </div>
  );
}
