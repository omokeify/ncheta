// Pieces shared by the order and book screens.
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusChip } from "@/components/ds";
import { STATUS, type Status } from "@/lib/shop";

export const BackArrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export function Header({ back, title, sub, children }: { back: string; title: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="shop-head">
      <Link className="back" href={back} aria-label="Back"><BackArrow /></Link>
      <div>
        <h1>{title}</h1>
        {sub ? <p className="mono">{sub}</p> : null}
      </div>
      {children}
    </header>
  );
}

export const Steps = ({ at }: { at: 1 | 2 | 3 }) => (
  <div className="steps shop-pad" aria-hidden="true">
    {[1, 2, 3].map((n) => <i key={n} className={n <= at ? "on" : undefined} />)}
  </div>
);

export const Footer = ({ children }: { children: ReactNode }) => <div className="shop-foot">{children}</div>;

export const OrderChip = ({ status, dot }: { status: Status; dot?: boolean }) => (
  <StatusChip tone={STATUS[status].tone} dot={dot} style={{ alignSelf: "flex-start" }}>{STATUS[status].label}</StatusChip>
);

export type Cover = { title: string; colour: string; src: string | null };

const dark = (hex: string) => {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return Number.isFinite(n) && ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 128;
};

/** A small drawing of the front cover. */
export function CoverArt({ cover, size = "small" }: { cover: Cover; size?: "small" | "large" }) {
  return (
    <span className={`cover-art ${size}${dark(cover.colour) ? " dark" : ""}`} style={{ backgroundColor: cover.colour }} aria-hidden="true">
      {cover.src ? <img src={cover.src} alt="" /> : <i />}
      {size === "large" ? <b>{cover.title}</b> : null}
    </span>
  );
}

export function WhatsAppHelp({ about, label = "Get help on WhatsApp" }: { about: string; label?: string }) {
  const number = process.env.NCHETA_WHATSAPP?.replace(/\D/g, "");
  if (!number) return null;
  return (
    <a className="cta2" href={`https://wa.me/${number}?text=${encodeURIComponent(about)}`} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
