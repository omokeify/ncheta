import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { BookPeek } from "@/components/BookPeek";

// Design: S2-09 Choose a template
export default function ScreenS209Template() {
  return (
    <AppScreen className="s-s2-09" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Create a book
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Step 1 of 4 · Template
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px"} as CSSProperties}>
        <div className="steps" aria-hidden={"true"}>
          <i className="on" />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div style={{"padding": "16px 0 0 16px", "display": "flex", "gap": "8px", "overflowX": "auto"} as CSSProperties}>
        <span className="chip">
          All
        </span>
        <span className="chip on">
          Wedding
        </span>
        <span className="chip">
          Baby
        </span>
        <span className="chip">
          Graduation
        </span>
        <span className="chip">
          Birthday
        </span>
        <span className="chip">
          Everyday
        </span>
      </div>
      <div className="ag2" style={{"padding": "16px", "display": "grid", "gap": "16px 12px"} as CSSProperties}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <BookPeek name="wedding" label="Wedding classic">
          <div className="sel" style={{"width": "100%", "aspectRatio": "3/4", "borderRadius": "12px", "background": "#FF7833", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "position": "relative"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              Wedding
            </p>
            <span className="arch" style={{"width": "54px", "height": "72px", "background": "#FFFFFF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "20px", "fontWeight": "700"} as CSSProperties}>
              {"Ada & Emeka"}
            </p>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12.5l4.5 4.5L19 7.5"} />
              </svg>
            </span>
          </div>
          </BookPeek>
          <p style={{"margin": "0", "fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Wedding classic
          </p>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <BookPeek name="naming" label="Naming classic">
          <div style={{"width": "100%", "aspectRatio": "3/4", "borderRadius": "12px", "background": "#B2A1FF", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "position": "relative"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              Naming
            </p>
            <span className="arch" style={{"width": "54px", "height": "72px", "background": "#FFFFFF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "20px", "fontWeight": "700"} as CSSProperties}>
              Welcome, baby
            </p>
          </div>
          </BookPeek>
          <p style={{"margin": "0", "fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Naming classic
          </p>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <BookPeek name="graduation" label="Graduation classic">
          <div style={{"width": "100%", "aspectRatio": "3/4", "borderRadius": "12px", "background": "#B2FA63", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "position": "relative"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              Graduation
            </p>
            <span className="arch" style={{"width": "54px", "height": "72px", "background": "#243838"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "20px", "fontWeight": "700"} as CSSProperties}>
              Class of 2026
            </p>
          </div>
          </BookPeek>
          <p style={{"margin": "0", "fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Graduation classic
          </p>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <BookPeek name="birthday" label="Birthday classic">
          <div style={{"width": "100%", "aspectRatio": "3/4", "borderRadius": "12px", "background": "#243838", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "position": "relative", "color": "#B2FA63"} as CSSProperties}>
            <p className="mono" style={{"margin": "0"} as CSSProperties}>
              Birthday
            </p>
            <span className="arch" style={{"width": "54px", "height": "72px", "background": "#FF7833"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "20px", "fontWeight": "700"} as CSSProperties}>
              Mama at 70
            </p>
          </div>
          </BookPeek>
          <p style={{"margin": "0", "fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
            Birthday classic
          </p>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/create/photos">
          Use Wedding classic
        </Link>
      </div>
    </AppScreen>
  );
}
