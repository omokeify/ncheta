import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-03 Recap · numbers
export default function ScreenG03RecapStats() {
  return (
    <AppScreen className="s-g-03" background="#B2A1FF">
      <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "14px", "display": "flex", "gap": "4px", "zIndex": "3"} as CSSProperties}>
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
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
      <div style={{"position": "absolute", "inset": "0", "background": "#B2A1FF"} as CSSProperties} />
      <div style={{"position": "absolute", "left": "20px", "right": "20px", "top": "120px", "zIndex": "2", "display": "flex", "flexDirection": "column", "gap": "22px"} as CSSProperties}>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "64px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
            1,204
          </p>
          <p style={{"margin": "6px 0 0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            photos and videos saved
          </p>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "64px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
            12
          </p>
          <p style={{"margin": "6px 0 0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            big days you celebrated
          </p>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "52px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
            December
          </p>
          <p style={{"margin": "6px 0 0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            your most photographed month
          </p>
        </div>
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
