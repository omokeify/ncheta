import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-14 Change layout
export default function ScreenS214Layout() {
  return (
    <AppScreen className="s-s2-14" background="#F2F4EF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="back" href="/books" aria-label={"Back to my books"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "17px", "fontWeight": "700"} as CSSProperties}>
            {"Ada & Emeka"}
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#2E6B3A"} as CSSProperties}>
            ✓ Saved
          </p>
        </div>
        <Link className="chip" href="/design/preview" style={{"textDecoration": "none", "gap": "6px"} as CSSProperties}>
          <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"} />
          </svg>
          Preview
        </Link>
      </header>
      <div style={{"margin": "0 16px", "padding": "10px 12px", "borderRadius": "10px", "background": "#FFE6D4", "color": "#9A4E00", "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "14px", "fontWeight": "600"} as CSSProperties}>
        <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M12 4l9 16H3zM12 10v4.5M12 17.5v.01"} />
        </svg>
        <span style={{"flex": "1"} as CSSProperties}>
          1 photo may print blurry
        </span>
        <Link href="/design/photo" style={{"color": "#9A4E00", "fontWeight": "700"} as CSSProperties}>
          Fix
        </Link>
      </div>
      <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "12px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "textAlign": "center", "color": "#5B6767"} as CSSProperties}>
          Pages 3–4 of 40
        </p>
        <div style={{"margin": "0 16px", "background": "#FFFFFF", "boxShadow": "0 12px 28px rgba(0,0,0,.18)", "display": "flex", "height": "214px"} as CSSProperties}>
          <div className="ag2" style={{"flex": "1", "padding": "10px", "display": "grid", "gap": "6px", "borderRight": "1px solid #D9DDD6"} as CSSProperties}>
            <div style={{"background": "#FFD3BC", "gridRow": "span 2"} as CSSProperties} />
            <div style={{"background": "#E3DDFF"} as CSSProperties} />
            <div style={{"background": "#243838"} as CSSProperties} />
          </div>
          <div style={{"flex": "1", "padding": "10px", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div style={{"flex": "1", "background": "#B2FA63", "position": "relative", "outline": "3px solid #243838", "outlineOffset": "-3px"} as CSSProperties}>
              <span style={{"position": "absolute", "right": "6px", "top": "6px", "padding": "2px 6px", "borderRadius": "999px", "background": "#FFE6D4", "color": "#9A4E00", "fontFamily": "Space Mono, monospace", "fontSize": "9px"} as CSSProperties}>
                LOW QUALITY
              </span>
            </div>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#3D4A4A"} as CSSProperties}>
              The reception · 14.02.2027
            </p>
          </div>
        </div>
        <p style={{"margin": "0", "textAlign": "center", "fontSize": "13px", "color": "#3D4A4A"} as CSSProperties}>
          Tap a photo to swap, crop or caption
        </p>
      </div>
      <div style={{"display": "flex", "gap": "10px", "overflowX": "auto", "padding": "12px 16px", "background": "#FFFFFF", "borderTop": "1px solid #D9DDD6"} as CSSProperties}>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FF7833", "border": "1px solid #D9DDD6", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            Cover
          </span>
        </div>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FFFFFF", "border": "1px solid #D9DDD6", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            1–2
          </span>
        </div>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FFFFFF", "border": "2px solid #243838", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            3–4
          </span>
        </div>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FFFFFF", "border": "1px solid #D9DDD6", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            5–6
          </span>
        </div>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FFFFFF", "border": "1px solid #D9DDD6", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            7–8
          </span>
        </div>
        <div style={{"flex": "none", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"} as CSSProperties}>
          <div style={{"width": "64px", "height": "40px", "background": "#FFFFFF", "border": "1px solid #D9DDD6", "boxSizing": "border-box"} as CSSProperties} />
          <span className="mono" style={{"fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
            9–10
          </span>
        </div>
      </div>
      <div style={{"display": "flex", "justifyContent": "space-around", "padding": "10px 8px 28px", "borderTop": "1px solid #D9DDD6", "background": "#FFFFFF"} as CSSProperties}>
        <Link href="/design/photo" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "fontSize": "12px", "fontWeight": "600", "textDecoration": "none", "minWidth": "64px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M3 7h14v12H3zM7 3h14v12"} />
          </svg>
          Photos
        </Link>
        <Link href="/design/layout" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "fontSize": "12px", "fontWeight": "600", "textDecoration": "none", "minWidth": "64px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 4h16v16H4zM12 4v16M4 12h8"} />
          </svg>
          Layout
        </Link>
        <Link href="/design/cover" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "fontSize": "12px", "fontWeight": "600", "textDecoration": "none", "minWidth": "64px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M5 6V4h14v2M12 4v16M9 20h6"} />
          </svg>
          Text
        </Link>
        <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "fontSize": "12px", "fontWeight": "600", "textDecoration": "none", "minWidth": "64px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 4h16v16H4zM4 15l16-11"} />
          </svg>
          Background
        </a>
      </div>
      <div className="dim" />
      <div className="sheet">
        <div className="grab" />
        <div className="row">
          <h2 className="h2">
            Layout for page 4
          </h2>
          <Link href="/design" style={{"fontWeight": "700"} as CSSProperties}>
            Done
          </Link>
        </div>
        <div className="seg">
          <span>
            1 photo
          </span>
          <span>
            2
          </span>
          <span className="on">
            3
          </span>
          <span>
            4
          </span>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "gap": "10px"} as CSSProperties}>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
          </div>
          <div className="sel" style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "2", "background": "#243838"} as CSSProperties} />
            <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "3px"} as CSSProperties}>
              <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
              <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
            </div>
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "3px"} as CSSProperties}>
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
            </div>
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
            <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "2", "background": "#243838"} as CSSProperties} />
            <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "3px"} as CSSProperties}>
              <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
              <div style={{"flex": "1", "background": "#243838"} as CSSProperties} />
            </div>
          </div>
          <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "border": "1px solid #D9DDD6", "padding": "8px", "boxSizing": "border-box", "display": "flex", "gap": "3px"} as CSSProperties}>
            <div style={{"flex": "1", "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "3px"} as CSSProperties}>
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
              <div style={{"background": "#243838"} as CSSProperties} />
            </div>
          </div>
        </div>
        <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
          Layouts that fit the photos on this page are shown first.
        </p>
      </div>
    </AppScreen>
  );
}
