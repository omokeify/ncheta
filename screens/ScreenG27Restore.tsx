import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-27 Restore old photo
export default function ScreenG27Restore() {
  return (
    <AppScreen className="s-g-27" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Restore an old photo
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <div style={{"height": "360px", "position": "relative", "overflow": "hidden", "borderRadius": "12px"} as CSSProperties}>
          <div style={{"position": "absolute", "inset": "0", "background": "#C9B79C"} as CSSProperties}>
            <div className="arch" style={{"position": "absolute", "left": "25%", "marginLeft": "-60px", "bottom": "0", "width": "120px", "height": "220px", "background": "#A8957A"} as CSSProperties} />
            <span style={{"position": "absolute", "left": "12%", "top": "18%", "width": "2px", "height": "120px", "background": "rgba(255,255,255,.7)", "transform": "rotate(28deg)"} as CSSProperties} />
            <span style={{"position": "absolute", "left": "30%", "top": "55%", "width": "2px", "height": "90px", "background": "rgba(255,255,255,.6)", "transform": "rotate(-20deg)"} as CSSProperties} />
          </div>
          <div style={{"position": "absolute", "left": "50%", "top": "0", "bottom": "0", "right": "0", "background": "#B2A1FF"} as CSSProperties}>
            <div className="arch" style={{"position": "absolute", "left": "-60px", "bottom": "0", "width": "120px", "height": "220px", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div style={{"position": "absolute", "left": "50%", "top": "0", "bottom": "0", "width": "3px", "marginLeft": "-1px", "background": "#FFFFFF"} as CSSProperties} />
          <span style={{"position": "absolute", "left": "50%", "top": "50%", "margin": "-20px 0 0 -20px", "width": "40px", "height": "40px", "borderRadius": "50%", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "boxShadow": "0 4px 12px rgba(0,0,0,.25)"} as CSSProperties}>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M9 6l-6 6 6 6M15 6l6 6-6 6"} />
            </svg>
          </span>
          <span className="mono" style={{"position": "absolute", "left": "10px", "top": "10px", "padding": "4px 8px", "borderRadius": "999px", "background": "#FFFFFF"} as CSSProperties}>
            Before
          </span>
          <span className="mono" style={{"position": "absolute", "right": "10px", "top": "10px", "padding": "4px 8px", "borderRadius": "999px", "background": "#FFFFFF"} as CSSProperties}>
            After
          </span>
        </div>
        <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
          We straightened it, removed scratches and dust, and brought back the colour. Faces are never changed.
        </p>
        <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
          <span className="chip on">
            Fix scratches
          </span>
          <span className="chip on">
            Restore colour
          </span>
          <span className="chip">
            {"Black & white"}
          </span>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/library">
          Save to library
        </Link>
        <a className="cta2" href="#" data-todo>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 7h4l2-3h4l2 3h4v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"} />
          </svg>
          Scan another
        </a>
      </div>
    </AppScreen>
  );
}
