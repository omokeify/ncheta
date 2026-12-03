import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-17 Order setup
export default function ScreenS217OrderSetup() {
  return (
    <AppScreen className="s-s2-17" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/design/preview" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Order your book
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            1 of 3 · Book
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i />
          <i />
        </div>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div className="card" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <div style={{"width": "76px", "height": "57px", "background": "#FF7833", "boxShadow": "0 6px 12px rgba(0,0,0,.2)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              {"Ada & Emeka"}
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767", "lineHeight": "16px"} as CSSProperties}>
              Medium landscape · Hardcover · 40 pages
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "4px 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "12px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span>
              Size
            </span>
            <a href="#" data-todo style={{"fontWeight": "700"} as CSSProperties}>
              Medium landscape
            </a>
          </div>
          <div className="row" style={{"padding": "12px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span>
              Cover
            </span>
            <a href="#" data-todo style={{"fontWeight": "700"} as CSSProperties}>
              Hardcover
            </a>
          </div>
          <div className="row" style={{"padding": "12px 0"} as CSSProperties}>
            <span>
              Copies
            </span>
            <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
              <button className="back" data-todo type={"button"} aria-label={"Fewer copies"} style={{"fontSize": "22px"} as CSSProperties}>
                −
              </button>
              <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "fontSize": "18px"} as CSSProperties}>
                2
              </span>
              <button className="back" data-todo type={"button"} aria-label={"More copies"}>
                <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M12 5v14M5 12h14"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <span className="p">
            ₦[price] per copy
          </span>
          <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
            ₦[subtotal]
          </span>
        </div>
        <div style={{"padding": "12px 14px", "borderRadius": "10px", "background": "#E3DDFF", "fontSize": "14px", "lineHeight": "20px"} as CSSProperties}>
          Extra copies for parents or grandparents? Each one gets the same QR code and book ID.
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/delivery">
          Continue to delivery
        </Link>
      </div>
    </AppScreen>
  );
}
