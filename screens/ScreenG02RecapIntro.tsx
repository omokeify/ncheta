import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-02 Recap · intro
export default function ScreenG02RecapIntro() {
  return (
    <AppScreen className="s-g-02" background="#243838">
      <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "14px", "display": "flex", "gap": "4px", "zIndex": "3"} as CSSProperties}>
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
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
      <div style={{"position": "absolute", "inset": "0", "background": "#243838"} as CSSProperties} />
      <div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "height": "430px", "display": "flex", "gap": "10px", "alignItems": "flex-end", "justifyContent": "center"} as CSSProperties}>
        <div style={{"width": "90px", "height": "240px", "background": "#B2A1FF"} as CSSProperties} />
        <div className="arch" style={{"width": "150px", "height": "360px", "background": "#B2FA63", "position": "relative"} as CSSProperties}>
          <span style={{"position": "absolute", "left": "50px", "top": "100px", "width": "50px", "height": "50px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
        </div>
        <div style={{"width": "90px", "height": "170px", "background": "#FF7833"} as CSSProperties} />
      </div>
      <div style={{"position": "absolute", "left": "20px", "right": "20px", "top": "120px", "zIndex": "2"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Adaeze, this was
        </p>
        <p style={{"margin": "8px 0 0", "fontSize": "64px", "lineHeight": "0.92", "fontWeight": "700", "letterSpacing": "-0.05em", "color": "#B2FA63"} as CSSProperties}>
          Your 2026,
          <br />
          kept.
        </p>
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
