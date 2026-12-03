import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-28 Delivery information
export default function ScreenS228DeliveryInfo() {
  return (
    <AppScreen className="s-s2-28" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/account" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Delivery information
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <p className="p">
          Delivery is priced by state, and you always see it before you pay. Books are printed and dispatched by our partners in Enugu and Lagos.
        </p>
        <div className="card" style={{"padding": "0 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Enugu
              <br />
              <span className="mono" style={{"color": "#5B6767", "fontWeight": "400"} as CSSProperties}>
                [x–y] days
              </span>
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
              At checkout
            </span>
          </div>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Lagos
              <br />
              <span className="mono" style={{"color": "#5B6767", "fontWeight": "400"} as CSSProperties}>
                [x–y] days
              </span>
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
              At checkout
            </span>
          </div>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Rest of the southeast
              <br />
              <span className="mono" style={{"color": "#5B6767", "fontWeight": "400"} as CSSProperties}>
                [x–y] days
              </span>
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
              At checkout
            </span>
          </div>
          <div className="row" style={{"padding": "14px 0"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Rest of Nigeria
              <br />
              <span className="mono" style={{"color": "#5B6767", "fontWeight": "400"} as CSSProperties}>
                [x–y] days
              </span>
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
              At checkout
            </span>
          </div>
        </div>
        <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
          Times are working days after printing. We’ll WhatsApp you a tracking update when your book ships.
        </p>
      </div>
    </AppScreen>
  );
}
