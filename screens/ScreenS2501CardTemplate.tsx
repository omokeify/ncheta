import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-01 Choose a card
export default function ScreenS2501CardTemplate() {
  return (
    <AppScreen className="s-s25-01" background="#FFFFFF" nav="Cards">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Memory Cards
        </h1>
      </header>
      <p className="p" style={{"padding": "0 16px"} as CSSProperties}>
        A card made of photos, short videos and your voice. Send it as a QR code or a link.
      </p>
      <div className="ag2" style={{"padding": "16px", "display": "grid", "gap": "12px"} as CSSProperties}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div className="sel" style={{"aspectRatio": "3/4", "borderRadius": "16px", "background": "#FF7833", "padding": "14px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "position": "relative"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              Birthday
            </p>
            <span className="arch" style={{"width": "60px", "height": "80px", "background": "#B2A1FF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "20px", "lineHeight": "22px", "fontWeight": "700"} as CSSProperties}>
              Happy birthday!
            </p>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12.5l4.5 4.5L19 7.5"} />
              </svg>
            </span>
          </div>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            Birthday
          </p>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div style={{"aspectRatio": "3/4", "borderRadius": "16px", "background": "#F2F4EF", "padding": "14px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "color": "#5B6767"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              More soon
            </p>
            <svg width={"28"} height={"28"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#5B6767"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"} />
            </svg>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "20px", "fontWeight": "700"} as CSSProperties}>
              Wedding, thank you, new month and more
            </p>
          </div>
          <p style={{"margin": "0", "fontWeight": "700", "color": "#5B6767"} as CSSProperties}>
            Coming soon
          </p>
        </div>
      </div>
      <div style={{"padding": "0 16px 16px", "marginTop": "auto"} as CSSProperties}>
        <Link className="cta" href="/cards/build">
          Start a birthday card
        </Link>
      </div>
    </AppScreen>
  );
}
