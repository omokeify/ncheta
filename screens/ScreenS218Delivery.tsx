import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-18 Delivery
export default function ScreenS218Delivery() {
  return (
    <AppScreen className="s-s2-18" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Delivery
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            2 of 3 · Address
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i className="on" />
          <i />
        </div>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <div className="card sel" style={{"padding": "14px 16px", "display": "flex", "gap": "14px", "alignItems": "flex-start"} as CSSProperties}>
          <span className="radio on" style={{"marginTop": "2px"} as CSSProperties} />
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Home · Adaeze Okafor
            </p>
            <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
              12 Ogui Road, Enugu, Enugu State · 0803 123 4567
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "14px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            Add a new address
          </p>
        </div>
        <div style={{"padding": "14px 16px", "borderRadius": "12px", "background": "#243838", "color": "#FFFFFF", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"} />
          </svg>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Enugu delivery
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#C3CCC6"} as CSSProperties}>
              [x–y] working days
            </p>
          </div>
          <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "color": "#B2FA63"} as CSSProperties}>
            ₦[price]
          </span>
        </div>
        <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
          {"Delivery price is set by state. See "}
          <Link href="/delivery">
            delivery information
          </Link>
          .
        </p>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/review">
          Continue to payment
        </Link>
      </div>
    </AppScreen>
  );
}
