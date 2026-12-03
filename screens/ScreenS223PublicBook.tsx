import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-23 Public book page
export default function ScreenS223PublicBook() {
  return (
    <AppScreen className="s-s2-23" background="#243838">
      <div style={{"padding": "16px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <span className="mono" style={{"color": "#C3CCC6"} as CSSProperties}>
          ncheta.com/book
        </span>
      </div>
      <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "18px", "padding": "0 24px", "textAlign": "center", "color": "#FFFFFF"} as CSSProperties}>
        <div style={{"width": "240px", "height": "240px", "background": "#FF7833", "padding": "18px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "textAlign": "left", "color": "#000", "boxShadow": "0 20px 40px rgba(0,0,0,.4)"} as CSSProperties}>
          <p className="mono" style={{"margin": "0"} as CSSProperties}>
            14.02.2027
          </p>
          <span className="arch" style={{"width": "70px", "height": "92px", "background": "#FFFFFF"} as CSSProperties} />
          <p style={{"margin": "0", "fontSize": "28px", "lineHeight": "28px", "fontWeight": "700"} as CSSProperties}>
            {"Ada & Emeka"}
          </p>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#B2FA63"} as CSSProperties}>
          NC-7K2M-Q9XD · 40 pages
        </p>
        <div style={{"display": "flex", "gap": "8px", "alignItems": "center", "color": "#C3CCC6", "fontSize": "15px", "lineHeight": "22px"} as CSSProperties}>
          <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#C3CCC6"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"} />
          </svg>
          <span>
            This book is private. Only its owner can see the pages or reprint it.
          </span>
        </div>
      </div>
      <div style={{"padding": "16px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="ctal" href="/signin">
          I own this book · Log in
        </Link>
        <Link href="/signin" style={{"color": "#FFFFFF", "textAlign": "center", "fontWeight": "700", "padding": "6px"} as CSSProperties}>
          Make your own book
        </Link>
      </div>
    </AppScreen>
  );
}
