import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-07 Library — by date
export default function ScreenS207LibraryDate() {
  return (
    <AppScreen className="s-s2-07" background="#FFFFFF" nav="Library">
      <header style={{"padding": "16px 16px 8px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Your library
        </h1>
        <a className="back" href="#" data-todo aria-label={"Select photos"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M5 12.5l4.5 4.5L19 7.5"} />
          </svg>
        </a>
      </header>
      <div className="seg" role={"tablist"} aria-label={"Library view"} style={{"margin": "8px 16px 0"} as CSSProperties}>
        <Link href="/library" style={{"flex": "1", "textDecoration": "none"} as CSSProperties}>
          <span style={{"height": "40px"} as CSSProperties}>
            Albums
          </span>
        </Link>
        <span className="on" role={"tab"} aria-selected={"true"}>
          By date
        </span>
      </div>
      <div className="row" style={{"padding": "20px 16px 0"} as CSSProperties}>
        <h2 className="h2">
          February 2027
        </h2>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          8 items
        </p>
      </div>
      <div style={{"padding": "10px 16px 0", "display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "gap": "4px"} as CSSProperties}>
        <Link href="/library/photo" style={{"display": "contents"} as CSSProperties}>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties} />
        </Link>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties} />
      </div>
      <div className="row" style={{"padding": "20px 16px 0"} as CSSProperties}>
        <h2 className="h2">
          January 2027
        </h2>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          8 items
        </p>
      </div>
      <div style={{"padding": "10px 16px 0", "display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "gap": "4px"} as CSSProperties}>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties} />
      </div>
    </AppScreen>
  );
}
