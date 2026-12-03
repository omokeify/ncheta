import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-29 Order from abroad
export default function ScreenG29Diaspora() {
  return (
    <AppScreen className="s-g-29" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order/delivery" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Review & pay"}
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Paying from abroad
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"padding": "14px 16px", "borderRadius": "12px", "background": "#E3DDFF", "display": "flex", "flexDirection": "column", "gap": "4px"} as CSSProperties}>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            Delivering to Enugu, Nigeria
          </p>
          <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
            For Mrs. Nkechi Okafor · gift wrapped
          </p>
        </div>
        <h2 className="h2">
          Pay in
        </h2>
        <div className="seg">
          <span>
            ₦ NGN
          </span>
          <span className="on">
            £ GBP
          </span>
          <span>
            $ USD
          </span>
          <span>
            € EUR
          </span>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "padding": "4px 0"} as CSSProperties}>
          <div className="row">
            <span className="p">
              Book × 1
            </span>
            <span style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
              £[price]
            </span>
          </div>
          <div className="row">
            <span className="p">
              Delivery in Nigeria
            </span>
            <span style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
              £[price]
            </span>
          </div>
          <div className="row" style={{"borderTop": "1.5px solid #000", "paddingTop": "10px"} as CSSProperties}>
            <span style={{"fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
              Total
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              £[total]
            </span>
          </div>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          Rate locked for 30 minutes · ₦[total] at today’s rate
        </p>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/confirmed">
          Pay £[total]
        </Link>
      </div>
    </AppScreen>
  );
}
