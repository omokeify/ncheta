import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-07 Recap · print your year
export default function ScreenG07RecapPrint() {
  return (
    <AppScreen className="s-g-07" background="#B2FA63">
      <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "14px", "display": "flex", "gap": "4px", "zIndex": "3"} as CSSProperties}>
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
        <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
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
      <div style={{"position": "absolute", "inset": "0", "background": "#B2FA63"} as CSSProperties} />
      <div style={{"position": "absolute", "left": "20px", "right": "20px", "top": "116px", "zIndex": "2", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0"} as CSSProperties}>
          One more thing
        </p>
        <p style={{"margin": "0", "fontSize": "52px", "lineHeight": "0.95", "fontWeight": "700", "letterSpacing": "-0.045em"} as CSSProperties}>
          Hold your 2026 in your hands.
        </p>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px"} as CSSProperties}>
          We’ve laid out a year book from your recap. Change anything before you order.
        </p>
      </div>
      <div style={{"position": "absolute", "left": "50%", "marginLeft": "-95px", "top": "400px", "width": "190px", "height": "190px", "background": "#243838", "boxShadow": "0 20px 40px rgba(0,0,0,.3)", "padding": "16px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "zIndex": "2"} as CSSProperties}>
        <span className="arch" style={{"width": "50px", "height": "66px", "background": "#FF7833"} as CSSProperties} />
        <p style={{"margin": "0", "fontSize": "22px", "fontWeight": "700", "color": "#B2FA63"} as CSSProperties}>
          Our 2026
        </p>
      </div>
      <div style={{"position": "absolute", "left": "16px", "right": "16px", "bottom": "28px", "zIndex": "3", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="cta" href="/design">
          Print my 2026 book
        </Link>
        <a className="cta2" href="#" data-todo style={{"background": "transparent", "borderColor": "#000"} as CSSProperties}>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"} />
          </svg>
          Share recap
        </a>
      </div>
    </AppScreen>
  );
}
