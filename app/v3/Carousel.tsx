"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** A swipeable row with page dots and arrows. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [{ page, pages }, setState] = useState({ page: 0, pages: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const max = el.scrollWidth - el.clientWidth;
    const count = max > 4 ? Math.ceil(max / el.clientWidth) + 1 : 1;
    setState({ page: max > 4 ? Math.round((el.scrollLeft / max) * (count - 1)) : 0, pages: count });
  }, []);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, [measure]);

  function go(to: number) {
    const el = track.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * to) / Math.max(1, pages - 1), behavior: calm ? "auto" : "smooth" });
  }

  return (
    <div className="carousel" role="group" aria-label={label}>
      <div className="track" ref={track} onScroll={measure}>{children}</div>
      {pages > 1 ? (
        <div className="controls">
          <div className="dots">
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} type="button" aria-label={`${label}: page ${i + 1}`} aria-current={i === page} onClick={() => go(i)} />
            ))}
          </div>
          <div className="arrows">
            <button type="button" aria-label="Previous" disabled={page === 0} onClick={() => go(page - 1)}>‹</button>
            <button type="button" aria-label="Next" disabled={page === pages - 1} onClick={() => go(page + 1)}>›</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
