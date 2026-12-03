import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-02 Card builder
export default function ScreenS2502CardBuilder() {
  return (
    <AppScreen className="s-s25-02" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/cards" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Mama’s 70th
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Birthday card · saved
          </p>
        </div>
        <Link className="chip" href="/cards/preview" style={{"textDecoration": "none"} as CSSProperties}>
          Preview
        </Link>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <div className="card" style={{"padding": "14px 16px", "background": "#FFD3BC", "borderColor": "#FFD3BC"} as CSSProperties}>
          <p className="mono" style={{"margin": "0"} as CSSProperties}>
            Message
          </p>
          <p style={{"margin": "6px 0 0", "fontSize": "20px", "lineHeight": "26px", "fontWeight": "700"} as CSSProperties}>
            Happy 70th, Mama! Seventy years of love, and we’re still learning from you.
          </p>
        </div>
        <div className="card" style={{"padding": "10px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span className="mono" style={{"color": "#5B6767", "width": "16px"} as CSSProperties}>
            1
          </span>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "6px", "background": "#B2A1FF", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties} />
          <div style={{"flex": "1"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              Photo
            </p>
            <p style={{"margin": "2px 0 0", "fontWeight": "700"} as CSSProperties}>
              Mama in her gele, 1988
            </p>
          </div>
          <span aria-hidden={"true"} style={{"color": "#8A9494", "fontSize": "20px"} as CSSProperties}>
            ⋮⋮
          </span>
        </div>
        <div className="card" style={{"padding": "10px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span className="mono" style={{"color": "#5B6767", "width": "16px"} as CSSProperties}>
            2
          </span>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "6px", "background": "#FF7833", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M8 5v14l11-7z"} />
            </svg>
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              Video · 0:24
            </p>
            <p style={{"margin": "2px 0 0", "fontWeight": "700"} as CSSProperties}>
              The cake moment
            </p>
          </div>
          <span aria-hidden={"true"} style={{"color": "#8A9494", "fontSize": "20px"} as CSSProperties}>
            ⋮⋮
          </span>
        </div>
        <div className="card" style={{"padding": "10px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <span className="mono" style={{"color": "#5B6767", "width": "16px"} as CSSProperties}>
            3
          </span>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "6px", "background": "#243838", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"} />
            </svg>
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              Voice note · 0:42
            </p>
            <p style={{"margin": "2px 0 0", "fontWeight": "700"} as CSSProperties}>
              From Chidi
            </p>
          </div>
          <span aria-hidden={"true"} style={{"color": "#8A9494", "fontSize": "20px"} as CSSProperties}>
            ⋮⋮
          </span>
        </div>
        <p className="mono" style={{"margin": "4px 0 0", "color": "#5B6767"} as CSSProperties}>
          Add more · up to 10 photos, 3 videos, 1 voice note
        </p>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "gap": "8px"} as CSSProperties}>
          <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "padding": "12px 4px", "border": "1.5px solid #8A9494", "borderRadius": "12px", "fontSize": "12px", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M3 7h14v12H3zM7 3h14v12"} />
            </svg>
            Gallery
          </a>
          <Link href="/library" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "padding": "12px 4px", "border": "1.5px solid #8A9494", "borderRadius": "12px", "fontSize": "12px", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5"} />
            </svg>
            Library
          </Link>
          <Link href="/cards/voice" style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "padding": "12px 4px", "border": "1.5px solid #8A9494", "borderRadius": "12px", "fontSize": "12px", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"} />
            </svg>
            Voice note
          </Link>
          <a href="#" data-todo style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "padding": "12px 4px", "border": "1.5px solid #8A9494", "borderRadius": "12px", "fontSize": "12px", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 6V4h14v2M12 4v16M9 20h6"} />
            </svg>
            Message
          </a>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/cards/share">
          {"Finish & share"}
        </Link>
      </div>
    </AppScreen>
  );
}
