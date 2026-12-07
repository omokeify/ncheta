import Link from "next/link";
import type { ReactNode } from "react";

export const ICONS = {
  back: "M15 5l-7 7 7 7",
  next: "M9 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  warn: "M12 4l9 16H3zM12 10v4.5M12 17.5v.01",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  photos: "M3 7h14v12H3zM7 3h14v12",
  layout: "M4 4h16v16H4zM12 4v16M4 12h8",
  sizes: "M4 4h10v10H4zM9 9h11v11H9z",
  text: "M5 6V4h14v2M12 4v16M9 20h6",
  background: "M4 4h16v16H4zM4 15l16-11",
  templates: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  elements: "M7 4l4 7H3zM17 4a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7zM4 14h6v6H4zM17 13v8M13 17h8",
  swap: "M7 7h11l-3-3M17 17H6l3 3",
  move: "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  plus: "M12 5v14M5 12h14",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6",
  redo: "M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6",
};

export function Svg({ name, size = 22 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

/** The heading of the steps that lead to a new book. */
export function StepHeader({ back, title, step, name, children }: { back: string; title: string; step: number; name: string; children?: ReactNode }) {
  return (
    <>
      <header className="ph-head">
        <Link className="back" href={back} aria-label="Back">
          <Svg name="back" />
        </Link>
        <div>
          <h1>{title}</h1>
          <p className="mono">Step {step} of 4 · {name}</p>
        </div>
        {children}
      </header>
      <div className="ph-pad">
        <div className="steps" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <i key={n} className={n <= step ? "on" : undefined} />
          ))}
        </div>
      </div>
    </>
  );
}
