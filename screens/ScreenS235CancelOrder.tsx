import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-35 Cancel order
export default function ScreenS235CancelOrder() {
  return (
    <AppScreen className="s-s2-35" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/orders" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Order NC-4821
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            {"Ada & Emeka · 2 copies"}
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <StatusChip tone={"neutral"} dot={true}>
          Paid · not yet sent to print
        </StatusChip>
      </div>
      <div className="dim" style={{"top": "0"} as CSSProperties} />
      <div className="sheet">
        <div className="grab" />
        <h2 className="h2" style={{"fontSize": "22px"} as CSSProperties}>
          Cancel this order?
        </h2>
        <p className="p">
          It hasn’t gone to print yet, so you can cancel. Your ₦[total] goes back to the card or account you paid with in [x] working days. Your design stays saved.
        </p>
        <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
          Once an order is sent to print it can’t be cancelled.
        </p>
        <Link className="cta" href="/orders" style={{"background": "#C0281C", "color": "#FFFFFF"} as CSSProperties}>
          Cancel order
        </Link>
        <Link className="cta2" href="/order/status">
          Keep my order
        </Link>
      </div>
    </AppScreen>
  );
}
