import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-28 Family tree page
export default function ScreenG28FamilyTree() {
  return (
    <AppScreen className="s-g-28" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/design" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Family tree page
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Page 2 · template
          </p>
        </div>
        <Link href="/design" style={{"fontWeight": "700"} as CSSProperties}>
          Done
        </Link>
      </header>
      <div style={{"margin": "0 16px", "padding": "20px 12px", "background": "#FFFFFF", "boxShadow": "0 12px 28px rgba(0,0,0,.15)", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "10px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0"} as CSSProperties}>
          The Okafor family
        </p>
        <div style={{"display": "flex", "gap": "24px"} as CSSProperties}>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#243838"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Grandpa Obi
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              1932–2019
            </p>
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#B2A1FF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Grandma Ada
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              b. 1940
            </p>
          </div>
        </div>
        <span style={{"width": "2px", "height": "16px", "background": "#000"} as CSSProperties} />
        <span style={{"width": "220px", "height": "2px", "background": "#000"} as CSSProperties} />
        <div style={{"display": "flex", "gap": "6px"} as CSSProperties}>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#FF7833"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Nkechi
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              Mama
            </p>
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#B2FA63"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Emeka
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              Uncle
            </p>
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#FFD3BC"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Ifeoma
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties}>
              Aunty
            </p>
          </div>
        </div>
        <span style={{"width": "2px", "height": "16px", "background": "#000"} as CSSProperties} />
        <div style={{"display": "flex", "gap": "6px"} as CSSProperties}>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#E3DDFF"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Adaeze
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties} />
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#E5FDCB"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Chidi
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties} />
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px", "width": "96px"} as CSSProperties}>
            <div className="arch" style={{"width": "64px", "height": "80px", "background": "#FFD3BC"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "textAlign": "center"} as CSSProperties}>
              Uche
            </p>
            <p className="mono" style={{"margin": "0", "fontSize": "9px", "color": "#5B6767"} as CSSProperties} />
          </div>
        </div>
      </div>
      <p className="p" style={{"padding": "14px 16px 0", "fontSize": "14px"} as CSSProperties}>
        Tap a person to add their photo, dates and a voice note.
      </p>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <a className="cta2" href="#" data-todo>
          Add a person
        </a>
      </div>
    </AppScreen>
  );
}
