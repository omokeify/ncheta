import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-26 Elders’ voices
export default function ScreenG26EldersVoice() {
  return (
    <AppScreen className="s-g-26" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/design" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Add a voice to this page
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Page 12 · Grandpa’s village, 1962
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"height": "220px", "background": "#FFFFFF", "boxShadow": "0 12px 28px rgba(0,0,0,.15)", "padding": "14px", "display": "flex", "gap": "12px"} as CSSProperties}>
          <div style={{"flex": "1", "background": "#E3DDFF"} as CSSProperties} />
          <div style={{"width": "110px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "fontSize": "10px", "color": "#3D4A4A"} as CSSProperties}>
              Grandpa Obi tells the story
            </p>
            <div aria-label={"QR code placeholder"} role={"img"} style={{"width": "80px", "height": "80px", "border": "1px solid #000", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"56"} height={"56"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.4"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z"} />
              </svg>
            </div>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              Scan to listen
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "14px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
          <div className="row">
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Grandpa Obi · 3:42
            </p>
            <span className="mono" style={{"color": "#2E6B3A"} as CSSProperties}>
              ✓ Saved
            </span>
          </div>
          <div aria-hidden={"true"} style={{"display": "flex", "alignItems": "center", "gap": "3px"} as CSSProperties}>
            <span style={{"display": "block", "width": "4px", "height": "10px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "22px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "14px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "30px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "18px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "26px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "12px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "34px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "20px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "16px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "28px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "12px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "24px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "18px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "30px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
            <span style={{"display": "block", "width": "4px", "height": "14px", "borderRadius": "2px", "background": "#243838"} as CSSProperties} />
          </div>
          <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
            <span className="chip">
              <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M8 5v14l11-7z"} />
              </svg>
              {" Play"}
            </span>
            <span className="chip">
              Re-record
            </span>
            <span className="chip">
              Upload file
            </span>
          </div>
        </div>
        <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
          A small QR code is printed on the page. Anyone holding the book can scan it and hear Grandpa, in his own voice and language.
        </p>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/design">
          Add to page
        </Link>
      </div>
    </AppScreen>
  );
}
