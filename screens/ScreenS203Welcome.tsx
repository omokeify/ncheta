import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: S2-03 Welcome
export default function ScreenS203Welcome() {
  return (
    <AppScreen className="s-s2-03" background="#FFFFFF">
      <header style={{"padding": "16px"} as CSSProperties}>
        <Link className="back" href="/signin/code" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
      </header>
      <div style={{"padding": "8px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          Step 2 of 2
        </p>
        <h1 style={{"margin": "0", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          What should we call you?
        </h1>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
          We’ll use it on your orders and in messages.
        </p>
      </div>
      <div style={{"padding": "24px 16px 0", "display": "flex", "flexDirection": "column", "gap": "20px"} as CSSProperties}>
        <TextField label={"First name"} value={"Adaeze"} />
        <label style={{"display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "14px", "lineHeight": "20px", "color": "#3D4A4A"} as CSSProperties}>
          <input type={"checkbox"} style={{"width": "22px", "height": "22px", "margin": "0", "accentColor": "#243838", "flex": "none"} as CSSProperties} />
          {" Send me tips, new templates and offers. You can stop any time."}
        </label>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6"} as CSSProperties}>
        <Link href="/library/empty" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "height": "52px", "borderRadius": "8px", "background": "#243838", "color": "#B2FA63", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
          Continue
        </Link>
      </div>
    </AppScreen>
  );
}
