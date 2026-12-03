import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-26 Orders
export default function ScreenS226Orders() {
  return (
    <AppScreen className="s-s2-26" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/account" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Orders
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="card" href="/order/status" style={{"padding": "14px 16px", "display": "flex", "flexDirection": "column", "gap": "8px", "textDecoration": "none"} as CSSProperties}>
          <div className="row">
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              NC-4821
            </span>
            <StatusChip tone={"sun"}>
              Printing
            </StatusChip>
          </div>
          <div className="row">
            <span className="p" style={{"fontSize": "14px"} as CSSProperties}>
              {"Ada & Emeka · 2 copies"}
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "color": "#000"} as CSSProperties}>
              ₦[total]
            </span>
          </div>
        </Link>
        <Link className="card" href="/order/status" style={{"padding": "14px 16px", "display": "flex", "flexDirection": "column", "gap": "8px", "textDecoration": "none"} as CSSProperties}>
          <div className="row">
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              NC-4519
            </span>
            <StatusChip tone={"good"}>
              Delivered
            </StatusChip>
          </div>
          <div className="row">
            <span className="p" style={{"fontSize": "14px"} as CSSProperties}>
              Graduation 2026 · 1 copy
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "color": "#000"} as CSSProperties}>
              ₦[total]
            </span>
          </div>
        </Link>
        <Link className="card" href="/order/status" style={{"padding": "14px 16px", "display": "flex", "flexDirection": "column", "gap": "8px", "textDecoration": "none"} as CSSProperties}>
          <div className="row">
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              NC-4402
            </span>
            <StatusChip tone={"good"}>
              Delivered
            </StatusChip>
          </div>
          <div className="row">
            <span className="p" style={{"fontSize": "14px"} as CSSProperties}>
              Mama at 70 · 3 copies
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "color": "#000"} as CSSProperties}>
              ₦[total]
            </span>
          </div>
        </Link>
      </div>
    </AppScreen>
  );
}
