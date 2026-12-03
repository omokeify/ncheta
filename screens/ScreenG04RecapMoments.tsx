import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-04 Recap · top moment
export default function ScreenG04RecapMoments() {
  return (
    <AppScreen className="s-g-04" background="#FF7833">
      <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "14px", "display": "flex", "gap": "4px", "zIndex": "3"} as CSSProperties}>
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
      </div>
      <div className="row" style={{"position": "absolute", "left": "16px", "right": "16px", "top": "30px", "zIndex": "3"} as CSSProperties}>
        <div style={{"display": "flex", "gap": "10px", "alignItems": "center"} as CSSProperties}>
          <Logo tone="forest" mark style={{"width": "32px", "height": "32px", "borderRadius": "8px", "background": "#B2FA63", "padding": "3px", "boxSizing": "border-box"}} />
          <p className="mono" style={{"margin": "0", "color": "#FFFFFF"} as CSSProperties}>
            Ncheta Recap · 2026
          </p>
        </div>
        <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
          <button className="back" data-todo type={"button"} aria-label={"Music on"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6"} />
            </svg>
          </button>
          <Link className="back" href="/library" aria-label={"Close recap"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M6 6l12 12M18 6L6 18"} />
            </svg>
          </Link>
        </div>
      </div>
      <div style={{"position": "absolute", "inset": "0", "background": "#FF7833"} as CSSProperties} />
      <div style={{"position": "absolute", "left": "20px", "right": "20px", "top": "116px", "zIndex": "2", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0"} as CSSProperties}>
          Moment of the year
        </p>
        <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "40px", "fontWeight": "700", "letterSpacing": "-0.035em"} as CSSProperties}>
          {"Ada & Emeka’s wedding"}
        </p>
        <p style={{"margin": "0", "fontSize": "16px"} as CSSProperties}>
          214 photos · 14 Feb · Enugu
        </p>
      </div>
      <div className="ag3" style={{"position": "absolute", "left": "20px", "right": "20px", "bottom": "80px", "height": "380px", "display": "grid", "gap": "8px", "zIndex": "2"} as CSSProperties}>
        <div className="arch" style={{"gridColumn": "span 2", "gridRow": "span 2", "background": "#FFFFFF"} as CSSProperties} />
        <div style={{"background": "#FFD3BC"} as CSSProperties} />
        <div style={{"background": "#243838"} as CSSProperties} />
        <div style={{"background": "#B2FA63"} as CSSProperties} />
        <div style={{"background": "#B2A1FF"} as CSSProperties} />
        <div style={{"background": "#FFFFFF"} as CSSProperties} />
      </div>
      <div style={{"position": "absolute", "left": "16px", "bottom": "24px", "zIndex": "3", "display": "flex", "gap": "8px", "alignItems": "center", "padding": "8px 14px", "borderRadius": "999px", "background": "rgba(0,0,0,.55)", "color": "#FFFFFF", "fontSize": "13px", "fontWeight": "600"} as CSSProperties}>
        <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6"} />
        </svg>
        Highlife Glow · Ncheta Music
      </div>
    </AppScreen>
  );
}
