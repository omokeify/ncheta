import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-23 Auto-clean
export default function ScreenG23AutoClean() {
  return (
    <AppScreen className="s-g-23" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/create/photos" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Tidy before you design
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Wedding album · 232 photos
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div className="ag3" style={{"display": "grid", "gap": "8px"} as CSSProperties}>
          <div style={{"borderRadius": "12px", "background": "#FFD3BC", "padding": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "28px", "lineHeight": "1", "fontWeight": "300"} as CSSProperties}>
              31
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px"} as CSSProperties}>
              Duplicates
            </p>
          </div>
          <div style={{"borderRadius": "12px", "background": "#E3DDFF", "padding": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "28px", "lineHeight": "1", "fontWeight": "300"} as CSSProperties}>
              12
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px"} as CSSProperties}>
              Blurry
            </p>
          </div>
          <div style={{"borderRadius": "12px", "background": "#E5FDCB", "padding": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "28px", "lineHeight": "1", "fontWeight": "300"} as CSSProperties}>
              8
            </p>
            <p className="mono" style={{"margin": "6px 0 0", "fontSize": "10px"} as CSSProperties}>
              Screenshots
            </p>
          </div>
        </div>
        <p className="p">
          We kept the best of each set. Nothing is deleted from your library; these are just left out of the book.
        </p>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div className="row">
            <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
              Keep
            </span>
            <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
              Leave out
            </span>
          </div>
          <div style={{"display": "flex", "gap": "4px"} as CSSProperties}>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#FFD3BC", "position": "relative"} as CSSProperties}>
              <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
            </div>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#FFD3BC", "opacity": ".55", "position": "relative"} as CSSProperties}>
              <span className="mono" style={{"position": "absolute", "left": "4px", "bottom": "4px", "padding": "2px 6px", "borderRadius": "999px", "background": "#FFFFFF", "fontSize": "9px"} as CSSProperties}>
                Duplicate
              </span>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "4px"} as CSSProperties}>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
              <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
            </div>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#B2A1FF", "opacity": ".55", "position": "relative"} as CSSProperties}>
              <span className="mono" style={{"position": "absolute", "left": "4px", "bottom": "4px", "padding": "2px 6px", "borderRadius": "999px", "background": "#FFFFFF", "fontSize": "9px"} as CSSProperties}>
                Blurry
              </span>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "4px"} as CSSProperties}>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#B2FA63", "position": "relative"} as CSSProperties}>
              <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
            </div>
            <div style={{"flex": "1", "aspectRatio": "1", "background": "#B2FA63", "opacity": ".55", "position": "relative"} as CSSProperties}>
              <span className="mono" style={{"position": "absolute", "left": "4px", "bottom": "4px", "padding": "2px 6px", "borderRadius": "999px", "background": "#FFFFFF", "fontSize": "9px"} as CSSProperties}>
                Screenshot
              </span>
            </div>
          </div>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/create/format">
          Use 181 best photos
        </Link>
        <Link href="/create/photos" style={{"textAlign": "center", "fontWeight": "700", "padding": "4px"} as CSSProperties}>
          Review one by one
        </Link>
      </div>
    </AppScreen>
  );
}
