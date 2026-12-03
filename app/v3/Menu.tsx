"use client";

import type { ReactNode } from "react";

/** The phone menu. Closes itself once a link is picked. */
export function Menu({ children }: { children: ReactNode }) {
  return (
    <details className="menu" onClick={(e) => { if ((e.target as Element).closest("a")) e.currentTarget.open = false; }}>
      {children}
    </details>
  );
}
