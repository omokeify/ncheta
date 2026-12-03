import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: G-10 Create event
export default function ScreenG10CreateEvent() {
  return (
    <AppScreen className="s-g-10" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            New event album
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Guests add photos with a QR code
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <TextField label={"Event name"} value={"Ada & Emeka’s Wedding"} />
        <div style={{"display": "flex", "gap": "12px"} as CSSProperties}>
          <div style={{"flex": "1"} as CSSProperties}>
            <TextField label={"Date"} value={"14 Feb 2027"} />
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <TextField label={"City"} value={"Enugu"} />
          </div>
        </div>
        <h2 className="h2" style={{"marginTop": "4px"} as CSSProperties}>
          Guests can
        </h2>
        <div className="card sel" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio on" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Add and see photos
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Everyone sees the shared album
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Only add photos
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Only you see what’s added
            </p>
          </div>
        </div>
        <div className="row">
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Approve photos first
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Hide anything before others see it
            </p>
          </div>
          <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Approve photos first"} />
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/events/card">
          {"Create event & QR code"}
        </Link>
      </div>
    </AppScreen>
  );
}
