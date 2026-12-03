import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-02 Enter code
export default function ScreenS202Code() {
  return (
    <AppScreen className="s-s2-02" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/signin" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
      </header>
      <div style={{"padding": "8px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          Step 1 of 2
        </p>
        <h1 style={{"margin": "0", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Enter the 6-digit code
        </h1>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
          {"We sent it on WhatsApp to "}
          <b style={{"color": "#000"} as CSSProperties}>
            +234 803 123 4567
          </b>
          {". "}
          <Link href="/signin">
            Change number
          </Link>
        </p>
      </div>
      <div role={"group"} aria-label={"6-digit code"} style={{"padding": "28px 16px 0", "display": "flex", "gap": "10px", "justifyContent": "space-between"} as CSSProperties}>
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #243838", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700"} as CSSProperties}>
          4
        </div>
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #243838", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700"} as CSSProperties}>
          8
        </div>
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #243838", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700"} as CSSProperties}>
          2
        </div>
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #243838", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700"} as CSSProperties}>
          9
        </div>
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #8A9494", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700", "boxShadow": "0 0 0 1px #243838"} as CSSProperties} />
        <div style={{"width": "48px", "height": "60px", "border": "1.5px solid #8A9494", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Mono', monospace", "fontSize": "26px", "fontWeight": "700"} as CSSProperties} />
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          Resend in 0:24
        </p>
        <a href="#" data-todo style={{"fontSize": "15px", "fontWeight": "700", "textUnderlineOffset": "4px"} as CSSProperties}>
          Send by SMS instead
        </a>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6"} as CSSProperties}>
        <Link href="/welcome" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "height": "52px", "borderRadius": "8px", "background": "#243838", "color": "#B2FA63", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
          Verify
        </Link>
      </div>
    </AppScreen>
  );
}
