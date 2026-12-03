import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-34 My books — empty
export default function ScreenS234MyBooksEmpty() {
  return (
    <AppScreen className="s-s2-34" background="#FFFFFF" nav="Books">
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
      <div style={{"flex": "1", "padding": "0 24px", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "16px", "textAlign": "center"} as CSSProperties}>
        <div aria-hidden={"true"} style={{"display": "flex", "gap": "10px", "alignItems": "flex-end"} as CSSProperties}>
          <div style={{"width": "70px", "height": "92px", "background": "#B2A1FF", "boxShadow": "0 8px 16px rgba(0,0,0,.15)"} as CSSProperties} />
          <div style={{"width": "96px", "height": "128px", "background": "#FF7833", "boxShadow": "0 8px 16px rgba(0,0,0,.15)", "display": "flex", "alignItems": "flex-end", "padding": "10px", "boxSizing": "border-box"} as CSSProperties}>
            <span className="arch" style={{"width": "30px", "height": "40px", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div style={{"width": "70px", "height": "70px", "background": "#B2FA63", "boxShadow": "0 8px 16px rgba(0,0,0,.15)"} as CSSProperties} />
        </div>
        <h2 style={{"margin": "0", "fontSize": "26px", "lineHeight": "30px", "fontWeight": "700", "letterSpacing": "-0.02em"} as CSSProperties}>
          No books yet
        </h2>
        <p className="p">
          Pick an occasion and we’ll lay out your first book in minutes.
        </p>
        <Link className="cta" href="/create" style={{"width": "100%"} as CSSProperties}>
          Create your first book
        </Link>
      </div>
    </AppScreen>
  );
}
