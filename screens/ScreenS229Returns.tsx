import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-29 Returns & reprints
export default function ScreenS229Returns() {
  return (
    <AppScreen className="s-s2-29" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/account" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Returns & reprints"}
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "18px"} as CSSProperties}>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
          <h2 className="h2">
            If something went wrong on our side
          </h2>
          <p className="p">
            A misprint, damage in delivery or a wrong item: we reprint it free. Send photos on WhatsApp within [x] days of delivery.
          </p>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
          <h2 className="h2">
            If something is in your design
          </h2>
          <p className="p">
            Because every book is made just for you, we can’t refund typos or photos you chose. You can fix the design and reprint at the usual price.
          </p>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
          <h2 className="h2">
            Reprints any time
          </h2>
          <p className="p">
            Your design stays saved. Reprint a lost or worn book from My books, with the same QR code and book ID.
          </p>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          Draft policy · to be confirmed by Ncheta
        </p>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <a className="cta2" href="#" data-todo>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
          </svg>
          Ask us on WhatsApp
        </a>
      </div>
    </AppScreen>
  );
}
