import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-14 Host dashboard
export default function ScreenG14EventHost() {
  return (
    <AppScreen className="s-g-14" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Ada & Emeka’s Wedding"}
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Live · 14 Feb 2027
          </p>
        </div>
        <Link className="back" href="/events/card" aria-label={"Show QR card"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z"} />
          </svg>
        </Link>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div className="ag3" style={{"display": "grid", "gap": "8px"} as CSSProperties}>
          <div style={{"borderRadius": "12px", "background": "#243838", "padding": "12px", "color": "#B2FA63"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "30px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
              486
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px", "color": "#C3CCC6"} as CSSProperties}>
              Photos
            </p>
          </div>
          <div style={{"borderRadius": "12px", "background": "#E3DDFF", "padding": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "30px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
              57
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px"} as CSSProperties}>
              Guests
            </p>
          </div>
          <div style={{"borderRadius": "12px", "background": "#FFD3BC", "padding": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "30px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
              3
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px"} as CSSProperties}>
              To approve
            </p>
          </div>
        </div>
        <div className="row">
          <h2 className="h2">
            Waiting for approval
          </h2>
          <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Show all
          </a>
        </div>
        <div className="ag3" style={{"display": "grid", "gap": "4px"} as CSSProperties}>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "right": "4px", "bottom": "4px", "display": "flex", "gap": "4px"} as CSSProperties}>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#243838", "color": "#B2FA63", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Show
              </span>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#FFFFFF", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Hide
              </span>
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "right": "4px", "bottom": "4px", "display": "flex", "gap": "4px"} as CSSProperties}>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#243838", "color": "#B2FA63", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Show
              </span>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#FFFFFF", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Hide
              </span>
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "4px", "right": "4px", "bottom": "4px", "display": "flex", "gap": "4px"} as CSSProperties}>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#243838", "color": "#B2FA63", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Show
              </span>
              <span style={{"flex": "1", "height": "26px", "borderRadius": "6px", "background": "#FFFFFF", "font": "700 11px Space Grotesk, sans-serif", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                Hide
              </span>
            </span>
          </div>
        </div>
        <div style={{"padding": "14px", "borderRadius": "12px", "background": "#E5FDCB", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            486 photos is enough for an 80-page book
          </p>
          <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
            We’ll pick the best, remove blurry ones and duplicates.
          </p>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/create">
          Make the wedding book
        </Link>
      </div>
    </AppScreen>
  );
}
