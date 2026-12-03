import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-06 Recap · edit
export default function ScreenG06RecapEdit() {
  return (
    <AppScreen className="s-g-06" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/recap" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Edit your recap
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            2026 · 6 slides · auto-picked
          </p>
        </div>
        <Link className="chip" href="/recap/moments" style={{"textDecoration": "none"} as CSSProperties}>
          Preview
        </Link>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <div className="card" style={{"padding": "12px 14px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6"} />
          </svg>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Highlife Glow
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Ncheta Music · licensed
            </p>
          </div>
          <Link href="/recap/music" style={{"fontWeight": "700"} as CSSProperties}>
            Change
          </Link>
        </div>
        <div className="row">
          <h2 className="h2">
            Photos in this recap
          </h2>
          <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Swap
          </a>
        </div>
        <div className="ag3" style={{"display": "grid", "gap": "4px"} as CSSProperties}>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              1
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              2
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              3
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              4
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              5
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              6
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              7
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              8
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "top": "4px", "width": "20px", "height": "20px", "borderRadius": "50%", "background": "#000", "color": "#FFF", "font": "700 11px Space Mono, monospace", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              9
            </span>
          </div>
        </div>
        <div className="row">
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Show numbers slide
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Photos, big days, top month
            </p>
          </div>
          <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Show numbers slide"} />
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/recap/print">
          Save recap
        </Link>
      </div>
    </AppScreen>
  );
}
