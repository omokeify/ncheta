"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

/** Draws something of a fixed size at whatever width there is, and within `maxHeight` if given. */
export function Scaled({ width, height, maxHeight, children, className }: { width: number; height: number; maxHeight?: number; children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = box.current!;
    const fit = () => setScale(Math.min(el.clientWidth / width, (maxHeight ?? Infinity) / height));
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [width, height, maxHeight]);
  return (
    <div ref={box} className={className} style={{ width: "100%" }}>
      <div style={{ width: width * scale, height: height * scale, margin: "0 auto", overflow: "hidden" }}>
        <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: "0 0", visibility: scale ? undefined : "hidden" }}>{children}</div>
      </div>
    </div>
  );
}
