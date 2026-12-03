import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-10 Select photos
export default function ScreenS210SelectPhotos() {
  return (
    <AppScreen className="s-s2-10" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/create" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Select photos
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Step 2 of 4 · Photos
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i className="on" />
          <i />
          <i />
        </div>
      </div>
      <div className="row" style={{"padding": "16px 16px 0"} as CSSProperties}>
        <button className="chip" data-todo type={"button"} style={{"background": "#FFFFFF", "gap": "6px", "fontFamily": "inherit"} as CSSProperties}>
          {"Ada & Emeka — Wedding "}
          <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 9l6 6 6-6"} />
          </svg>
        </button>
        <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
          Select all
        </a>
      </div>
      <div className="ag3" style={{"padding": "12px 16px 0", "display": "grid", "gap": "4px"} as CSSProperties}>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
          <span className="mono" style={{"position": "absolute", "left": "4px", "bottom": "4px", "padding": "2px 6px", "borderRadius": "999px", "background": "#FFE6D4", "color": "#9A4E00", "fontSize": "9px"} as CSSProperties}>
            Low quality
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <div className="row">
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            36 selected
          </p>
          <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
            Good for about 40 pages
          </p>
        </div>
        <Link className="cta" href="/create/format">
          {"Next: size & cover"}
        </Link>
      </div>
    </AppScreen>
  );
}
