import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: G-25 Send as a gift
export default function ScreenG25GiftBook() {
  return (
    <AppScreen className="s-g-25" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Send as a gift
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Mama at 70 · Hardcover
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div className="row">
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              This is a gift
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              No prices in the parcel
            </p>
          </div>
          <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"This is a gift"} />
        </div>
        <TextField label={"Recipient’s name"} value={"Mrs. Nkechi Okafor"} />
        <TextField label={"Recipient’s phone (for delivery)"} prefix={"+234"} value={"803 555 0101"} />
        <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "15px", "fontWeight": "600"} as CSSProperties}>
          Gift note
          <textarea style={{"height": "96px", "border": "1.5px solid #8A9494", "borderRadius": "8px", "padding": "12px", "font": "inherit", "resize": "none"} as CSSProperties} defaultValue={"Happy 70th, Mama. Every page is for you. \u2014 Adaeze, Chidi & Uche"} />
        </label>
        <div className="row">
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Let them reprint it
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Gives Mama her own copy access
            </p>
          </div>
          <span className="toggle" role={"switch"} aria-checked={"false"} aria-label={"Let them reprint it"} />
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/address">
          Add delivery address
        </Link>
      </div>
    </AppScreen>
  );
}
