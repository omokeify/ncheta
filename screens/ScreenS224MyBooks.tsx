import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-24 My books
export default function ScreenS224MyBooks() {
  return (
    <AppScreen className="s-s2-24" background="#FFFFFF" nav="Books">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          My books
        </h1>
        <Link className="back" href="/scan" aria-label={"Scan a book"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z"} />
          </svg>
        </Link>
      </header>
      <div className="seg" style={{"margin": "8px 16px 0"} as CSSProperties}>
        <span className="on">
          All
        </span>
        <span>
          Drafts
        </span>
        <span>
          Ordered
        </span>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="card" href="/books/detail" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center", "textDecoration": "none"} as CSSProperties}>
          <div style={{"width": "64px", "height": "64px", "background": "#FF7833", "boxShadow": "0 6px 12px rgba(0,0,0,.18)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              {"Ada & Emeka"}
            </p>
            <p className="mono" style={{"margin": "2px 0 8px", "color": "#5B6767"} as CSSProperties}>
              Hardcover · 40 pages
            </p>
            <StatusChip tone={"sun"}>
              Printing
            </StatusChip>
          </div>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#3D4A4A"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M9 6l6 6-6 6"} />
          </svg>
        </Link>
        <Link className="card" href="/design" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center", "textDecoration": "none"} as CSSProperties}>
          <div style={{"width": "64px", "height": "64px", "background": "#B2A1FF", "boxShadow": "0 6px 12px rgba(0,0,0,.18)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Chiamaka’s naming
            </p>
            <p className="mono" style={{"margin": "2px 0 8px", "color": "#5B6767"} as CSSProperties}>
              Draft · edited today
            </p>
            <StatusChip tone={"neutral"}>
              Draft 60%
            </StatusChip>
          </div>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#3D4A4A"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M9 6l6 6-6 6"} />
          </svg>
        </Link>
        <Link className="card" href="/design" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center", "textDecoration": "none"} as CSSProperties}>
          <div style={{"width": "64px", "height": "64px", "background": "#B2FA63", "boxShadow": "0 6px 12px rgba(0,0,0,.18)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Graduation 2026
            </p>
            <p className="mono" style={{"margin": "2px 0 8px", "color": "#5B6767"} as CSSProperties}>
              Softcover · 24 pages
            </p>
            <StatusChip tone={"good"}>
              Delivered
            </StatusChip>
          </div>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#3D4A4A"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M9 6l6 6-6 6"} />
          </svg>
        </Link>
        <Link className="card" href="/design" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center", "textDecoration": "none"} as CSSProperties}>
          <div style={{"width": "64px", "height": "64px", "background": "#243838", "boxShadow": "0 6px 12px rgba(0,0,0,.18)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Mama at 70
            </p>
            <p className="mono" style={{"margin": "2px 0 8px", "color": "#5B6767"} as CSSProperties}>
              Hardcover · 32 pages
            </p>
            <StatusChip tone={"good"}>
              Delivered
            </StatusChip>
          </div>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#3D4A4A"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M9 6l6 6-6 6"} />
          </svg>
        </Link>
      </div>
    </AppScreen>
  );
}
