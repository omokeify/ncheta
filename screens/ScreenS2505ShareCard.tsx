import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-05 Share card
export default function ScreenS2505ShareCard() {
  return (
    <AppScreen className="s-s25-05" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/cards/preview" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Share card
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "16px"} as CSSProperties}>
        <div style={{"width": "100%", "padding": "28px", "borderRadius": "20px", "background": "#FF7833", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "14px", "boxSizing": "border-box"} as CSSProperties}>
          <div aria-hidden={"true"} style={{"width": "180px", "height": "180px", "background": "#FFFFFF", "borderRadius": "12px", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"120"} height={"120"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z"} />
            </svg>
          </div>
          <p style={{"margin": "0", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
            Mama’s 70th
          </p>
        </div>
        <div className="card" style={{"width": "100%", "padding": "12px 14px", "display": "flex", "gap": "10px", "alignItems": "center", "boxSizing": "border-box"} as CSSProperties}>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"} />
          </svg>
          <span style={{"flex": "1", "fontFamily": "Space Mono, monospace", "fontSize": "14px"} as CSSProperties}>
            ncheta.com/c/[link]
          </span>
          <button className="chip" data-todo type={"button"} style={{"background": "#FFFFFF", "fontFamily": "inherit"} as CSSProperties}>
            Copy
          </button>
        </div>
        <div style={{"width": "100%", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
          <Link className="cta" href="/c/demo">
            <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
            </svg>
            Send on WhatsApp
          </Link>
          <a className="cta2" href="#" data-todo>
            <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 4v12M7 11l5 5 5-5M5 20h14"} />
            </svg>
            Save QR image
          </a>
        </div>
        <div className="row" style={{"width": "100%"} as CSSProperties}>
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Link is on
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Turn off to stop anyone opening it
            </p>
          </div>
          <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Card link on"} />
        </div>
      </div>
    </AppScreen>
  );
}
