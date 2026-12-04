// Line icons from the Studio design.
const PATHS = {
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  undo: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
  redo: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  history: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  photos: "M3 7h14v12H3zM7 3h14v12",
  templates: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  layouts: "M4 4h16v16H4zM12 4v16M4 12h8",
  background: "M4 4h16v16H4zM4 15l16-11",
  graphic: "M3 12l9-9h9v9l-9 9z",
  text: "M5 6V4h14v2M12 4v16M9 20h6",
  elements: "M7 3l4 7H3zM14 3.5h6.5V10H14zM7 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.2 13.5l3.8 3.8-3.8 3.7-3.7-3.7z",
  computer: "M3 5h18v11H3zM8 20h8M12 16v4",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z",
  addPhoto: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M17 3v4M15 5h4",
  plus: "M12 5v14M5 12h14",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 13l4 4L19 7",
  warn: "M12 4l9 16H3zM12 10v4.5M12 17.5v.01",
  rect: "M4 6h16v12H4z",
  ellipse: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  forward: "M12 19V5M6 11l6-6 6 6",
  backward: "M12 5v14M6 13l6 6 6-6",
  duplicate: "M9 9h11v11H9zM5 15H4V4h11v1",
  alignLeft: "M4 6h16M4 10h10M4 14h16M4 18h10",
  alignCenter: "M4 6h16M7 10h10M4 14h16M7 18h10",
  alignRight: "M4 6h16M10 10h10M4 14h16M10 18h10",
  reset: "M4 12a8 8 0 1 1 3 6.2M4 19v-5h5",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  unlock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2",
  position: "M4 4v16M8 7h11v4H8zM8 14h7v4H8z",
  guides: "M4 4h16v16H4zM8 8h2M14 8h2M8 16h2M14 16h2M8 11v2M16 11v2",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
