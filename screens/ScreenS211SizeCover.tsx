import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-11 Size & cover
export default function ScreenS211SizeCover() {
  return (
    <AppScreen className="s-s2-11" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/create/photos" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Size & cover"}
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Step 3 of 4 · Format
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i className="on" />
          <i className="on" />
          <i />
        </div>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <h2 className="h2">
          Size
        </h2>
        <div className="card" style={{"padding": "14px 16px", "display": "flex", "alignItems": "center", "gap": "16px"} as CSSProperties}>
          <span className="radio" />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Small square
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              20 × 20 cm · from ₦[price]
            </p>
          </div>
          <span style={{"width": "56px", "height": "56px", "background": "#E3DDFF", "boxShadow": "0 6px 12px rgba(0,0,0,.18)"} as CSSProperties} />
        </div>
        <div className="card sel" style={{"padding": "14px 16px", "display": "flex", "alignItems": "center", "gap": "16px"} as CSSProperties}>
          <span className="radio on" />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Medium landscape
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              28 × 21 cm · from ₦[price]
            </p>
          </div>
          <span style={{"width": "76px", "height": "57px", "background": "#B2A1FF", "boxShadow": "0 6px 12px rgba(0,0,0,.18)"} as CSSProperties} />
        </div>
        <div className="card" style={{"padding": "14px 16px", "display": "flex", "alignItems": "center", "gap": "16px"} as CSSProperties}>
          <span className="radio" />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Large square
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              30 × 30 cm · from ₦[price]
            </p>
          </div>
          <span style={{"width": "72px", "height": "72px", "background": "#E3DDFF", "boxShadow": "0 6px 12px rgba(0,0,0,.18)"} as CSSProperties} />
        </div>
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <h2 className="h2">
          Cover
        </h2>
        <div className="seg">
          <span>
            Softcover
          </span>
          <span className="on">
            Hardcover
          </span>
        </div>
      </div>
      <div className="row" style={{"padding": "20px 16px 0"} as CSSProperties}>
        <div>
          <h2 className="h2">
            Pages
          </h2>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            20 to 80, in steps of 2
          </p>
        </div>
        <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
          <button className="back" data-todo type={"button"} aria-label={"Fewer pages"} style={{"fontSize": "22px"} as CSSProperties}>
            −
          </button>
          <span style={{"fontFamily": "'Space Mono', monospace", "fontWeight": "700", "fontSize": "18px"} as CSSProperties}>
            40
          </span>
          <button className="back" data-todo type={"button"} aria-label={"More pages"}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 5v14M5 12h14"} />
            </svg>
          </button>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/design">
          Make my book
        </Link>
      </div>
    </AppScreen>
  );
}
