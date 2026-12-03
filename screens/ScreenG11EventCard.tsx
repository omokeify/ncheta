import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-11 Event table card (print)
export default function ScreenG11EventCard() {
  return (
    <AppScreen className="s-g-11" background="#FFFFFF">
      <div style={{"flex": "1", "background": "#FFFFFF", "padding": "36px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "18px", "textAlign": "center", "boxSizing": "border-box"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          14.02.2027 · Enugu
        </p>
        <p style={{"margin": "0", "fontSize": "44px", "lineHeight": "0.95", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
          {"Ada & Emeka"}
        </p>
        <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "26px"} as CSSProperties}>
          Took a photo today? Share it with us.
        </p>
        <div style={{"width": "220px", "height": "220px", "borderRadius": "16px", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <div aria-label={"QR code placeholder"} role={"img"} style={{"width": "170px", "height": "170px", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"130"} height={"130"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.4"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z"} />
            </svg>
          </div>
        </div>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
          Scan with your phone camera.
          <br />
          No app, no sign-up.
        </p>
        <div style={{"marginTop": "auto", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px"} as CSSProperties}>
          <Logo tone="ink" style={{"width": "120px", "height": "32px"}} />
          <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
            Memories kept by Ncheta
          </p>
        </div>
      </div>
    </AppScreen>
  );
}
