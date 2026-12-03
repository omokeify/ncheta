import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-08 Photo viewer
export default function ScreenS208Viewer() {
  return (
    <AppScreen className="s-s2-08" background="#000000">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px", "color": "#FFFFFF"} as CSSProperties}>
        <Link className="back" href="/library/date" aria-label={"Close"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 6l12 12M18 6L6 18"} />
          </svg>
        </Link>
        <div>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            14 Feb 2027
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#C3CCC6"} as CSSProperties}>
            10:42 · Saved
          </p>
        </div>
      </header>
      <div style={{"flex": "1", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0 0 24px"} as CSSProperties}>
        <div style={{"width": "390px", "height": "480px", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
          <div className="arch" style={{"position": "absolute", "left": "115px", "bottom": "0", "width": "160px", "height": "300px", "background": "#FFFFFF"} as CSSProperties} />
          <span style={{"position": "absolute", "left": "175px", "top": "240px", "width": "40px", "height": "40px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
        </div>
      </div>
      <div style={{"display": "flex", "justifyContent": "space-around", "padding": "8px 8px 32px", "color": "#FFFFFF"} as CSSProperties}>
        <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "12px", "fontWeight": "600", "minWidth": "72px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 4h16v16H4zM8 4v16"} />
          </svg>
          Add to album
        </a>
        <Link href="/create" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "12px", "fontWeight": "600", "minWidth": "72px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"} />
          </svg>
          Use in a book
        </Link>
        <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "12px", "fontWeight": "600", "minWidth": "72px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"} />
          </svg>
          Share
        </a>
        <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "12px", "fontWeight": "600", "minWidth": "72px"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"} />
          </svg>
          Delete
        </a>
      </div>
    </AppScreen>
  );
}
