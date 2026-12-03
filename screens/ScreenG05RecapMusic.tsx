import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-05 Recap · music
export default function ScreenG05RecapMusic() {
  return (
    <AppScreen className="s-g-05" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/recap/edit" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Music for your recap
          </p>
        </div>
      </header>
      <div className="seg" style={{"margin": "0 16px"} as CSSProperties}>
        <span className="on">
          Ncheta Music
        </span>
        <span>
          Your voice
        </span>
        <span>
          Song link
        </span>
      </div>
      <p className="p" style={{"padding": "12px 16px 0", "fontSize": "13px"} as CSSProperties}>
        Every track here is licensed for sharing, so your recap won’t be muted or taken down.
      </p>
      <div style={{"padding": "12px 16px 0", "display": "flex", "gap": "8px", "overflowX": "auto"} as CSSProperties}>
        <span className="chip on">
          All
        </span>
        <span className="chip">
          Warm
        </span>
        <span className="chip">
          Party
        </span>
        <span className="chip">
          Soft
        </span>
        <span className="chip">
          Praise
        </span>
      </div>
      <div style={{"padding": "12px 16px 0", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
        <div className="card sel" style={{"padding": "10px 12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M8 5v14l11-7z"} />
            </svg>
          </span>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Highlife Glow
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Warm · 1:12
            </p>
          </div>
          <span className="radio on" />
        </div>
        <div className="card" style={{"padding": "10px 12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#F2F4EF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M8 5v14l11-7z"} />
            </svg>
          </span>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Sunday Morning
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Soft · 0:58
            </p>
          </div>
          <span className="radio" />
        </div>
        <div className="card" style={{"padding": "10px 12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#F2F4EF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M8 5v14l11-7z"} />
            </svg>
          </span>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Owambe Energy
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Party · 1:05
            </p>
          </div>
          <span className="radio" />
        </div>
        <div className="card" style={{"padding": "10px 12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#F2F4EF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M8 5v14l11-7z"} />
            </svg>
          </span>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Lullaby for Ada
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Gentle · 1:20
            </p>
          </div>
          <span className="radio" />
        </div>
        <div className="card" style={{"padding": "12px 14px", "display": "flex", "gap": "12px", "alignItems": "center", "background": "#E5FDCB", "borderColor": "#E5FDCB"} as CSSProperties}>
          <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"} />
            </svg>
          </span>
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Or record a message over it
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#3D4A4A"} as CSSProperties}>
              Music plays softly under your voice
            </p>
          </div>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/recap/edit">
          Use Highlife Glow
        </Link>
      </div>
    </AppScreen>
  );
}
