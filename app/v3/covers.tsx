// Book covers, open spreads and the logo mark for the v3 homepage. Everything scales with its box.
import type { CSSProperties, ReactNode } from "react";

const around = (n: number, shape: ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n} 100 100)`}>{shape}</g>);

const ART: Record<string, ReactNode> = {
  rings: (
    <>
      <circle cx="76" cy="118" r="52" fill="none" stroke="#FFFFFF" strokeWidth="13" />
      <circle cx="126" cy="118" r="52" fill="none" stroke="#243838" strokeWidth="13" />
      <path d="M76 66a52 52 0 0 1 37 15" fill="none" stroke="#FFFFFF" strokeWidth="13" />
      <path d="M76 38l-15 17 15 17 15-17z" fill="#B2FA63" />
    </>
  ),
  drum: (
    <>
      <path d="M48 40h104c-6 34-30 44-30 60s24 26 30 60H48c6-34 30-44 30-60S54 74 48 40z" fill="#FF7833" />
      <g stroke="#FFD3BC" strokeWidth="3"><path d="M54 40l34 120M76 40l18 120M100 40v120M124 40l-18 120M146 40l-34 120" /></g>
      <ellipse cx="100" cy="40" rx="56" ry="15" fill="#F3E3C3" stroke="#B2FA63" strokeWidth="6" />
      <ellipse cx="100" cy="160" rx="56" ry="15" fill="#F3E3C3" stroke="#B2FA63" strokeWidth="6" />
      <path d="M150 70c34 8 40 44 14 62" fill="none" stroke="#B2A1FF" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  palm: (
    <>
      <circle cx="142" cy="66" r="42" fill="#FF7833" />
      <path d="M96 190c-2-44 0-76 12-104l10 4c-10 28-10 62-6 100z" fill="#7A4A2A" />
      <g fill="#243838">
        <path d="M112 86C86 56 52 58 30 80c28-8 54-4 80 12z" /><path d="M112 86C96 46 70 34 42 38c30 8 52 24 66 52z" />
        <path d="M112 86c4-38 30-56 62-54-28 10-46 28-58 58z" /><path d="M112 86c30-18 62-8 76 18-24-14-48-14-76-8z" />
        <path d="M112 88c26 6 44 26 44 54-12-24-28-38-48-48z" />
      </g>
      <path d="M20 190q80-26 160 0z" fill="#2E6B3A" />
    </>
  ),
  danfo: (
    <>
      <path d="M18 78q4-30 34-30h104q24 0 28 34l4 58H14z" fill="#FFC629" />
      <path d="M34 64h34v34H30zM76 64h34v34H76zM118 64h30v34h-30zM156 66q14 2 17 20l2 12h-19zM14 108h172v8H14zM15 123h172v8H15z" fill="#243838" />
      <g fill="#243838"><circle cx="54" cy="142" r="19" /><circle cx="148" cy="142" r="19" /></g>
      <g fill="#FFFFFF"><circle cx="54" cy="142" r="7" /><circle cx="148" cy="142" r="7" /></g>
    </>
  ),
  moon: (
    <>
      <path d="M124 30a76 76 0 1 0 48 112a62 62 0 0 1-48-112z" fill="#FFFFFF" />
      <path d="M140 66l6 15 16 2-12 10 4 16-14-9-14 9 4-16-12-10 16-2z" fill="#B2FA63" />
      <g fill="#243838"><circle cx="46" cy="44" r="5" /><circle cx="180" cy="52" r="7" /><circle cx="30" cy="92" r="4" /><circle cx="170" cy="112" r="4" /></g>
    </>
  ),
  flower: (
    <>
      {around(7, <path d="M100 98C70 78 68 28 100 14c32 14 30 64 0 84z" fill="#FF7833" />)}
      {around(7, <path d="M100 98C86 86 86 56 100 40c14 16 14 46 0 58z" fill="#FFB08A" />)}
      <circle cx="100" cy="100" r="20" fill="#243838" /><circle cx="100" cy="100" r="8" fill="#B2FA63" />
    </>
  ),
  cap: (
    <>
      <path d="M100 40l86 36-86 36-86-36z" fill="#243838" />
      <path d="M52 98v42c26 26 70 26 96 0V98l-48 20z" fill="#2F4A4A" />
      <path d="M100 76l66 20v48" fill="none" stroke="#FF7833" strokeWidth="6" />
      <path d="M158 142h16l6 32h-28z" fill="#FF7833" /><circle cx="100" cy="76" r="8" fill="#FF7833" />
    </>
  ),
  candle: (
    <>
      <circle cx="100" cy="62" r="52" fill="#FFD3BC" opacity=".6" />
      <path d="M100 26c18 22 24 34 24 46a24 24 0 0 1-48 0c0-12 6-24 24-46z" fill="#FF7833" />
      <path d="M100 54c8 10 11 15 11 21a11 11 0 0 1-22 0c0-6 3-11 11-21z" fill="#FFE9A8" />
      <rect x="76" y="106" width="48" height="76" rx="8" fill="#FFFFFF" />
      <path d="M52 182h96" stroke="#243838" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
};

const COVERS = {
  wedding: { bg: "#FF7833", ink: "#FFFFFF", title: ["ADA &", "EMEKA"], sub: "ENUGU 2026", art: "rings" },
  owambe: { bg: "#243838", ink: "#B2FA63", title: ["OWAMBE"], sub: "LAGOS 2026", art: "drum" },
  december: { bg: "#BFE6D2", ink: "#243838", title: ["DEC IN THE", "VILLAGE"], sub: "2026", art: "palm" },
  lagos: { bg: "#E3DDFF", ink: "#243838", title: ["LAGOS"], sub: "OUR YEAR", art: "danfo" },
  naming: { bg: "#B2A1FF", ink: "#FFFFFF", title: ["CHIAMAKA"], sub: "WELCOME", art: "moon" },
  birthday: { bg: "#FFD3BC", ink: "#243838", title: ["MAMA", "AT 70"], sub: "1956 – 2026", art: "flower" },
  graduation: { bg: "#B2FA63", ink: "#243838", title: ["CLASS", "OF 26"], sub: "WE MADE IT", art: "cap" },
  memory: { bg: "#D9DDD6", ink: "#243838", title: ["PAPA"], sub: "IN LOVING MEMORY", art: "candle" },
};

export type CoverName = keyof typeof COVERS;

export function Cover({ name, className = "", style }: { name: CoverName; className?: string; style?: CSSProperties }) {
  const c = COVERS[name];
  const longest = Math.max(...c.title.map((line) => line.length));
  const size = Math.min(21.5, 172 / longest); // percent of the cover's width
  return (
    <div className={`cv ${className}`} style={style} aria-hidden>
      <div className="cv-face" style={{ background: c.bg, color: c.ink }}>
        <span className="cv-title" style={{ fontSize: `${size}cqw` }}>
          {c.title.map((line) => <span key={line}>{line}</span>)}
        </span>
        <span className="cv-sub">{c.sub}</span>
        <svg className="cv-art" viewBox="0 0 200 200">{ART[c.art]}</svg>
      </div>
    </div>
  );
}

/** The book standing at a slight angle, spine showing. */
export function Standing({ name }: { name: CoverName }) {
  const c = COVERS[name];
  return (
    <div className="standing">
      <div className="standing-book">
        <span className="standing-spine" style={{ background: c.bg, color: c.ink }} aria-hidden>{c.title.join(" ")}</span>
        <Cover name={name} />
      </div>
    </div>
  );
}

export type Shot = [name: string, position?: string];

export const Photo = ({ shot: [name, position] }: { shot: Shot }) => (
  <img src={`/photos/${name}.jpg`} alt="" loading="lazy" style={position ? { objectPosition: position } : undefined} />
);

/** An open photo book. */
export function Spread({ left, right, className = "", style }: { left: Shot[]; right: Shot[]; className?: string; style?: CSSProperties }) {
  return (
    <div className={`spread ${className}`} style={style} aria-hidden>
      {[left, right].map((page, i) => (
        <div key={i} className="spread-page">
          {page.map((shot) => <div key={shot[0]}><Photo shot={shot} /></div>)}
        </div>
      ))}
    </div>
  );
}

export function Magazine({ title, shot, tag, style }: { title: string; shot: Shot; tag: string; style?: CSSProperties }) {
  return (
    <div className="mag" style={style} aria-hidden>
      <div>
        <Photo shot={shot} />
        <b>{title}</b>
        <span>{tag}</span>
      </div>
    </div>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`mark ${className}`}>
      <svg viewBox="0 0 20 26" aria-hidden><path d="M0 26V10a10 10 0 0 1 20 0v16z" fill="currentColor" /><circle cx="10" cy="11" r="3.6" fill="#B2FA63" /></svg>
      ncheta
    </span>
  );
}
