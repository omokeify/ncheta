import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { naira, type Zone } from "@/lib/shop";

// Design: S2-28 Delivery information
export default function ScreenS228DeliveryInfo({ zones }: { zones: Zone[] }) {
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
        <div className="card shop-list">
          {zones.map((z) => (
            <div className="row" key={z.id}>
              <span style={{ fontWeight: 600 }}>
                {z.name}
                <br />
                <span className="mono" style={{ color: "#5B6767", fontWeight: 400 }}>{z.days || "Time to be confirmed"}</span>
              </span>
              <span className="mono-figure strong">{z.price === null ? "Not yet" : naira(z.price)}</span>
            </div>
          ))}
        </div>
        <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
          Times are working days after printing. We’ll notify you when your book ships.
        </p>
      </div>
    </AppScreen>
  );
}
