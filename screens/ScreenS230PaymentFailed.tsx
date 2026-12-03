import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-30 Payment failed
export default function ScreenS230PaymentFailed() {
  return (
    <AppScreen className="s-s2-30" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order/review" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Payment
          </p>
        </div>
      </header>
      <div style={{"flex": "1", "padding": "24px 16px 0", "display": "flex", "flexDirection": "column", "gap": "16px", "alignItems": "flex-start"} as CSSProperties}>
        <span style={{"width": "64px", "height": "64px", "borderRadius": "50%", "background": "#FBDAD6", "color": "#C0281C", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <svg width={"30"} height={"30"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 4l9 16H3zM12 10v4.5M12 17.5v.01"} />
          </svg>
        </span>
        <h1 className="h1">
          Your payment didn’t go through
        </h1>
        <p className="p">
          Your book is saved and nothing has been lost. Try again, or choose another way to pay.
        </p>
        <p className="p">
          If your bank shows a debit, don’t pay twice. Message us on WhatsApp with order NC-4821 and we’ll check it with Paystack.
        </p>
        <StatusChip tone={"bad"}>
          Reason from bank: declined
        </StatusChip>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/review">
          Try again
        </Link>
        <Link className="cta2" href="/order/review">
          Pay another way
        </Link>
      </div>
    </AppScreen>
  );
}
