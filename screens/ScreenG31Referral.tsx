import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-31 Invite friends
export default function ScreenG31Referral() {
  return (
    <AppScreen className="s-g-31" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/account" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Invite friends
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"padding": "20px", "borderRadius": "20px", "background": "#B2FA63", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
          <p className="mono" style={{"margin": "0"} as CSSProperties}>
            Give ₦[x], get ₦[x]
          </p>
          <p style={{"margin": "0", "fontSize": "30px", "lineHeight": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
            Your friends get money off their first book. You get credit when they order.
          </p>
        </div>
        <div className="card" style={{"padding": "12px 14px", "display": "flex", "gap": "10px", "alignItems": "center"} as CSSProperties}>
          <span style={{"flex": "1", "fontFamily": "Space Mono, monospace", "fontWeight": "700", "fontSize": "18px", "letterSpacing": ".06em"} as CSSProperties}>
            ADAEZE-7K2
          </span>
          <button className="chip" data-todo type={"button"} style={{"background": "#FFFFFF", "fontFamily": "inherit"} as CSSProperties}>
            Copy
          </button>
        </div>
        <a className="cta" href="#" data-todo>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
          </svg>
          Share on WhatsApp
        </a>
        <div className="ag2" style={{"display": "grid", "gap": "8px"} as CSSProperties}>
          <div style={{"borderRadius": "12px", "background": "#E3DDFF", "padding": "14px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "30px", "fontWeight": "300"} as CSSProperties}>
              3
            </p>
            <p className="mono" style={{"margin": "4px 0 0"} as CSSProperties}>
              Friends joined
            </p>
          </div>
          <div style={{"borderRadius": "12px", "background": "#243838", "color": "#B2FA63", "padding": "14px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "30px", "fontWeight": "300", "fontFamily": "Space Mono, monospace"} as CSSProperties}>
              ₦[x]
            </p>
            <p className="mono" style={{"margin": "4px 0 0", "color": "#C3CCC6"} as CSSProperties}>
              Your credit
            </p>
          </div>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          Credit applies to your next order · terms apply
        </p>
      </div>
    </AppScreen>
  );
}
