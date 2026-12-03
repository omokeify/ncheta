import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-01 Recap ready
export default function ScreenG01RecapReady() {
  return (
    <AppScreen className="s-g-01" background="#FFFFFF" nav="Library">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Your library
        </h1>
        <Link className="back" href="/notifications" aria-label={"Notifications"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"} />
          </svg>
        </Link>
      </header>
      <Link href="/recap/intro" style={{"margin": "8px 16px 0", "height": "300px", "borderRadius": "20px", "background": "#243838", "position": "relative", "overflow": "hidden", "textDecoration": "none", "display": "block"} as CSSProperties}>
        <div style={{"position": "absolute", "right": "-10px", "bottom": "0", "display": "flex", "gap": "8px", "alignItems": "flex-end"} as CSSProperties}>
          <div className="arch" style={{"width": "110px", "height": "170px", "background": "#B2FA63"} as CSSProperties} />
          <div style={{"width": "70px", "height": "110px", "background": "#FF7833"} as CSSProperties} />
          <div style={{"width": "70px", "height": "200px", "background": "#B2A1FF"} as CSSProperties} />
        </div>
        <div style={{"position": "absolute", "left": "20px", "top": "20px", "right": "20px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
            New · Ncheta Recap
          </p>
          <p style={{"margin": "0", "fontSize": "34px", "lineHeight": "34px", "fontWeight": "700", "letterSpacing": "-0.03em", "color": "#B2FA63"} as CSSProperties}>
            Your 2026,
            <br />
            in memories.
          </p>
        </div>
        <span style={{"position": "absolute", "left": "20px", "bottom": "20px", "display": "flex", "alignItems": "center", "gap": "8px", "height": "44px", "padding": "0 18px", "borderRadius": "999px", "background": "#B2FA63", "color": "#000", "fontWeight": "700"} as CSSProperties}>
          <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M8 5v14l11-7z"} />
          </svg>
          Watch · 1 min
        </span>
      </Link>
      <div className="row" style={{"padding": "20px 16px 0"} as CSSProperties}>
        <h2 className="h2">
          Monthly recaps
        </h2>
        <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
          See all
        </a>
      </div>
      <div style={{"padding": "12px 16px 0", "display": "flex", "gap": "10px", "overflowX": "auto"} as CSSProperties}>
        <div style={{"flex": "none", "width": "104px", "height": "140px", "borderRadius": "14px", "background": "#FF7833", "padding": "10px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            December
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "fontSize": "10px"} as CSSProperties}>
            312 photos
          </p>
        </div>
        <div style={{"flex": "none", "width": "104px", "height": "140px", "borderRadius": "14px", "background": "#B2A1FF", "padding": "10px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            November
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "fontSize": "10px"} as CSSProperties}>
            96 photos
          </p>
        </div>
        <div style={{"flex": "none", "width": "104px", "height": "140px", "borderRadius": "14px", "background": "#B2FA63", "padding": "10px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            October
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "fontSize": "10px"} as CSSProperties}>
            140 photos
          </p>
        </div>
        <div style={{"flex": "none", "width": "104px", "height": "140px", "borderRadius": "14px", "background": "#243838", "padding": "10px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end", "color": "#B2FA63"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            September
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "fontSize": "10px"} as CSSProperties}>
            58 photos
          </p>
        </div>
      </div>
    </AppScreen>
  );
}
