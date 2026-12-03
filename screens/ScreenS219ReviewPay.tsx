import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-19 Review & pay
export default function ScreenS219ReviewPay() {
  return (
    <AppScreen className="s-s2-19" background="#FFFFFF">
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
            3 of 3 · Payment
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i className="on" />
          <i className="on" />
        </div>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <div className="card" style={{"padding": "12px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <div style={{"width": "76px", "height": "57px", "background": "#FF7833", "boxShadow": "0 6px 12px rgba(0,0,0,.2)", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              {"Ada & Emeka"}
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767", "lineHeight": "16px"} as CSSProperties}>
              2 copies · Hardcover · 40 pages
            </p>
          </div>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "padding": "4px 0"} as CSSProperties}>
          <div className="row">
            <span className="p">
              Books × 2
            </span>
            <span style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
              ₦[subtotal]
            </span>
          </div>
          <div className="row">
            <span className="p">
              Delivery · Enugu
            </span>
            <span style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
              ₦[price]
            </span>
          </div>
          <div className="row" style={{"borderTop": "1.5px solid #000", "paddingTop": "10px"} as CSSProperties}>
            <span style={{"fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
              Total
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              ₦[total]
            </span>
          </div>
        </div>
        <h2 className="h2" style={{"marginTop": "4px"} as CSSProperties}>
          Pay with
        </h2>
        <div className="card sel" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio on" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Card
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Visa, Mastercard, Verve
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Bank transfer
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Pay from any Nigerian bank
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              USSD
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              No internet needed
            </p>
          </div>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/confirmed">
          <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"} />
          </svg>
          Pay ₦[total]
        </Link>
        <p className="mono" style={{"margin": "0", "textAlign": "center", "color": "#5B6767"} as CSSProperties}>
          Secure payment by Paystack
        </p>
      </div>
    </AppScreen>
  );
}
