import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { BookId } from "@/components/ds";

// Design: S2-25 Book detail
export default function ScreenS225BookDetail() {
  return (
    <AppScreen className="s-s2-25" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/books" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Ada & Emeka"}
          </p>
        </div>
        <a className="back" href="#" data-todo aria-label={"Share"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"} />
          </svg>
        </a>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"height": "180px", "borderRadius": "16px", "background": "#F2F4EF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <div style={{"width": "200px", "height": "150px", "background": "#FF7833", "boxShadow": "0 14px 28px rgba(0,0,0,.22)", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between"} as CSSProperties}>
            <span className="arch" style={{"width": "40px", "height": "52px", "background": "#FFFFFF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
              {"Ada & Emeka"}
            </p>
          </div>
        </div>
        <BookId id={"NC-7K2M-Q9XD"} meta={"Version 2 · ordered 14 Feb 2027"} />
        <div style={{"display": "flex", "gap": "8px", "overflowX": "auto"} as CSSProperties}>
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#FFD3BC", "border": "1px solid #D9DDD6"} as CSSProperties} />
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#E3DDFF", "border": "1px solid #D9DDD6"} as CSSProperties} />
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#E5FDCB", "border": "1px solid #D9DDD6"} as CSSProperties} />
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#243838", "border": "1px solid #D9DDD6"} as CSSProperties} />
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#B2A1FF", "border": "1px solid #D9DDD6"} as CSSProperties} />
          <div style={{"flex": "none", "width": "76px", "height": "48px", "background": "#FF7833", "border": "1px solid #D9DDD6"} as CSSProperties} />
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Anyone with the code can view
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Off · only the cover shows
            </p>
          </div>
          <span className="toggle" role={"switch"} aria-checked={"false"} aria-label={"Public viewing"} />
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order">
          Reprint this book
        </Link>
        <Link className="cta2" href="/design">
          Edit as a new version
        </Link>
      </div>
    </AppScreen>
  );
}
