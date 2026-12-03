import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-06 Receiver view
export default function ScreenS2506Receiver() {
  return (
    <AppScreen className="s-s25-06" background="#000000">
      <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "14px", "display": "flex", "gap": "4px", "zIndex": "2"} as CSSProperties}>
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
      </div>
      <div className="row" style={{"position": "absolute", "left": "16px", "right": "16px", "top": "30px", "zIndex": "2"} as CSSProperties}>
        <div style={{"display": "flex", "gap": "10px", "alignItems": "center", "color": "#FFFFFF"} as CSSProperties}>
          <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2FA63", "color": "#000", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
            C
          </span>
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              From Chidi
            </p>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              Memory Card
            </p>
          </div>
        </div>
        <button className="back" data-todo type={"button"} aria-label={"Sound on"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6"} />
          </svg>
        </button>
      </div>
      <div style={{"position": "absolute", "inset": "0", "background": "#B2A1FF"} as CSSProperties}>
        <div className="arch" style={{"position": "absolute", "left": "50%", "marginLeft": "-110px", "bottom": "220px", "width": "220px", "height": "380px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"position": "absolute", "left": "50%", "marginLeft": "-28px", "top": "330px", "width": "56px", "height": "56px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
      </div>
      <div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "padding": "24px 16px 28px", "background": "#000", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <p style={{"margin": "0", "fontSize": "26px", "lineHeight": "30px", "fontWeight": "700"} as CSSProperties}>
          Happy 70th, Mama!
        </p>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#C3CCC6"} as CSSProperties}>
          Tap to see the next photo. No app or sign-up needed.
        </p>
        <Link href="/" style={{"color": "#B2FA63", "fontWeight": "700"} as CSSProperties}>
          Make your own on Ncheta
        </Link>
      </div>
    </AppScreen>
  );
}
