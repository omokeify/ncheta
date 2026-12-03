import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: S2-15 Cover & text
export default function ScreenS215CoverText() {
  return (
    <AppScreen className="s-s2-15" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/design" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Cover & text"}
          </p>
        </div>
        <Link href="/design" style={{"fontWeight": "700"} as CSSProperties}>
          Done
        </Link>
      </header>
      <div style={{"padding": "8px 16px 0", "display": "flex", "justifyContent": "center"} as CSSProperties}>
        <div style={{"width": "220px", "height": "220px", "background": "#FF7833", "padding": "16px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "boxShadow": "0 16px 32px rgba(0,0,0,.22)"} as CSSProperties}>
          <p className="mono" style={{"margin": "0"} as CSSProperties}>
            14.02.2027
          </p>
          <span className="arch" style={{"width": "64px", "height": "84px", "background": "#FFFFFF"} as CSSProperties} />
          <p style={{"margin": "0", "fontSize": "26px", "lineHeight": "26px", "fontWeight": "700", "letterSpacing": "-0.02em"} as CSSProperties}>
            {"Ada & Emeka"}
          </p>
        </div>
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <TextField label={"Title"} value={"Ada & Emeka"} />
        <TextField label={"Date or subtitle"} value={"14.02.2027"} />
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "600"} as CSSProperties}>
            Title style
          </p>
          <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
            <span className="chip on">
              Bold
            </span>
            <span className="chip" style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
              Mono
            </span>
            <span className="chip" style={{"fontWeight": "300"} as CSSProperties}>
              Light
            </span>
          </div>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "600"} as CSSProperties}>
            Cover colour
          </p>
          <div style={{"display": "flex", "gap": "10px"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#FF7833", "boxShadow": "0 0 0 3px #FFFFFF, 0 0 0 5px #243838"} as CSSProperties} />
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2A1FF", "border": "1px solid #D9DDD6"} as CSSProperties} />
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2FA63", "border": "1px solid #D9DDD6"} as CSSProperties} />
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#243838", "border": "1px solid #D9DDD6"} as CSSProperties} />
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#FFFFFF", "border": "1px solid #D9DDD6"} as CSSProperties} />
          </div>
        </div>
      </div>
    </AppScreen>
  );
}
