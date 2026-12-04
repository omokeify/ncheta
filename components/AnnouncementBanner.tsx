"use client";

// The team's announcement, across the top of the site until the visitor closes it.
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Shown = { id: string; text: string; href: string; linkLabel: string };

const KEY = "ncheta-announcement-closed";
// Not over the team console or the full-screen editors.
const HIDDEN = ["/admin", "/studio", "/design", "/offline"];

export function AnnouncementBanner() {
  const [shown, setShown] = useState<Shown | null>(null);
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

  if (!shown || hidden) return null;
  const close = () => {
    localStorage.setItem(KEY, shown.id);
    setShown(null);
  };
  return (
    <aside className="announcement no-print" aria-label="Announcement">
      <p>
        {shown.text}
        {shown.href ? <> <Link href={shown.href}>{shown.linkLabel}</Link></> : null}
      </p>
      <button type="button" onClick={close} aria-label="Close announcement">×</button>
    </aside>
  );
}
