import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: S2-22 Find a book
export default function ScreenS222FindBook() {
  return (
    <AppScreen className="s-s2-22" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/books" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Find a book
          </p>
        </div>
      </header>
      <div style={{"padding": "8px 16px 0", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
        <div style={{"height": "300px", "borderRadius": "20px", "background": "#000000", "position": "relative", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <div style={{"width": "180px", "height": "180px", "position": "relative"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "0", "top": "0", "width": "36px", "height": "36px", "borderLeft": "4px solid #B2FA63", "borderTop": "4px solid #B2FA63"} as CSSProperties} />
            <span style={{"position": "absolute", "right": "0", "top": "0", "width": "36px", "height": "36px", "borderRight": "4px solid #B2FA63", "borderTop": "4px solid #B2FA63"} as CSSProperties} />
            <span style={{"position": "absolute", "left": "0", "bottom": "0", "width": "36px", "height": "36px", "borderLeft": "4px solid #B2FA63", "borderBottom": "4px solid #B2FA63"} as CSSProperties} />
            <span style={{"position": "absolute", "right": "0", "bottom": "0", "width": "36px", "height": "36px", "borderRight": "4px solid #B2FA63", "borderBottom": "4px solid #B2FA63"} as CSSProperties} />
          </div>
          <p className="mono" style={{"position": "absolute", "bottom": "16px", "margin": "0", "color": "#C3CCC6"} as CSSProperties}>
            Point at the QR code on the back cover
          </p>
        </div>
        <div className="row" style={{"gap": "12px"} as CSSProperties}>
          <span style={{"flex": "1", "height": "1px", "background": "#D9DDD6"} as CSSProperties} />
          <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
            or type the book ID
          </span>
          <span style={{"flex": "1", "height": "1px", "background": "#D9DDD6"} as CSSProperties} />
        </div>
        <TextField label={"Book ID"} value={"NC-7K2M-Q9XD"} />
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/book">
          Find book
        </Link>
      </div>
    </AppScreen>
  );
}
