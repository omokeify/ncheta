"use client";

// The team's announcement, across the top of the site until the visitor closes it.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LOOK, type Look } from "@/lib/messages";

type Shown = { id: string; text: string; href: string; linkLabel: string } & Look;

const KEY = "ncheta-announcement-closed";

/** Whether white lettering reads better than black on this colour. */
const isDark = (colour: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 < 130;
};
// Not over the team console or the full-screen editors.
const HIDDEN = ["/admin", "/studio", "/design", "/offline"];

export function AnnouncementBanner() {
  const [shown, setShown] = useState<Shown | null>(null);
  const bar = useRef<HTMLElement>(null);
  const path = usePathname();
  const hidden = HIDDEN.some((start) => path === start || path.startsWith(`${start}/`));

  useEffect(() => {
    fetch("/api/announcement")
      .then((res) => (res.ok ? res.json() : null))
      .then((a: Shown | null) => {
        if (a && localStorage.getItem(KEY) !== a.id) setShown(a);
      })
      .catch(() => {});
  }, []);

  const showing = !!shown && !hidden;
  // Pages with a header of their own sit just under the bar, so tell them how tall it is.
  useEffect(() => {
    const root = document.documentElement;
    const node = bar.current;
    if (!showing || !node) {
      root.style.removeProperty("--announce-h");
      return;
    }
    const measure = () => root.style.setProperty("--announce-h", `${node.offsetHeight}px`);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(node);
    return () => {
      watch.disconnect();
      root.style.removeProperty("--announce-h");
    };
  }, [showing]);

  if (!shown || hidden) return null;
  const close = () => {
    localStorage.setItem(KEY, shown.id);
    setShown(null);
  };
  return (
    <aside
      ref={bar}
      className={`announcement no-print align-${shown.align ?? DEFAULT_LOOK.align}${(shown.fade ?? DEFAULT_LOOK.fade) ? " fade" : ""}`}
      aria-label="Announcement"
      style={{ background: shown.colour ?? DEFAULT_LOOK.colour, color: isDark(shown.colour ?? DEFAULT_LOOK.colour) ? "#FFFFFF" : "#000000" } as CSSProperties}
    >
      <p>
        {shown.text}
        {shown.href ? <> <Link href={shown.href}>{shown.linkLabel}</Link></> : null}
      </p>
      <button type="button" onClick={close} aria-label="Close announcement">×</button>
    </aside>
  );
}
