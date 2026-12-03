import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";
import { BookId } from "@/components/ds";

// Design: S2-20 Order confirmed
export default function ScreenS220OrderConfirmed() {
  return (
    <AppScreen className="s-s2-20" background="#243838">
      <div style={{"padding": "24px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "16px", "color": "#FFFFFF"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <div style={{"display": "flex", "gap": "10px", "alignItems": "flex-end"} as CSSProperties}>
          <div className="arch" style={{"width": "96px", "height": "128px", "background": "#B2FA63", "position": "relative"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "34px", "top": "40px", "width": "28px", "height": "28px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
          </div>
          <div style={{"width": "56px", "height": "72px", "background": "#B2A1FF"} as CSSProperties} />
        </div>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Payment confirmed
        </p>
        <h1 style={{"margin": "0", "fontSize": "40px", "lineHeight": "40px", "fontWeight": "700", "letterSpacing": "-0.035em", "color": "#B2FA63"} as CSSProperties}>
          Your book is on its way to print.
        </h1>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#C3CCC6"} as CSSProperties}>
          {"Order "}
          <b style={{"color": "#FFFFFF", "fontFamily": "Space Mono, monospace"} as CSSProperties}>
            NC-4821
          </b>
          {" · expected [day, date]. We’ve sent the receipt to adaeze@example.com."}
        </p>
      </div>
      <div style={{"marginTop": "auto", "background": "#FFFFFF", "borderRadius": "20px 20px 0 0", "padding": "20px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <BookId id={"NC-7K2M-Q9XD"} meta={"On the back cover of every copy"} />
        <div className="row">
          <div style={{"display": "flex", "gap": "10px", "alignItems": "center"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
            </svg>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              WhatsApp me updates
            </span>
          </div>
          <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"WhatsApp updates"} />
        </div>
        <Link className="cta" href="/order/status">
          Track my order
        </Link>
        <Link href="/library" style={{"textAlign": "center", "fontWeight": "700", "padding": "6px"} as CSSProperties}>
          Back to library
        </Link>
      </div>
    </AppScreen>
  );
}
