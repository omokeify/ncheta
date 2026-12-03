import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-24 On this day & occasions
export default function ScreenG24OnThisDay() {
  return (
    <AppScreen className="s-g-24" background="#FFFFFF" nav="Library">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Memories
        </h1>
      </header>
      <div style={{"margin": "8px 16px 0", "height": "220px", "borderRadius": "20px", "background": "#FF7833", "position": "relative", "overflow": "hidden"} as CSSProperties}>
        <div className="arch" style={{"position": "absolute", "right": "20px", "bottom": "0", "width": "120px", "height": "180px", "background": "#FFFFFF"} as CSSProperties} />
        <div style={{"position": "absolute", "left": "18px", "top": "18px", "right": "160px"} as CSSProperties}>
          <p className="mono" style={{"margin": "0"} as CSSProperties}>
            On this day · 2024
          </p>
          <p style={{"margin": "8px 0 0", "fontSize": "26px", "lineHeight": "28px", "fontWeight": "700"} as CSSProperties}>
            Chiamaka’s naming ceremony
          </p>
        </div>
        <a className="chip" href="#" data-todo style={{"position": "absolute", "left": "18px", "bottom": "18px", "background": "#000", "color": "#B2FA63", "borderColor": "#000", "textDecoration": "none"} as CSSProperties}>
          Relive 48 photos
        </a>
      </div>
      <div className="row" style={{"padding": "20px 16px 0"} as CSSProperties}>
        <h2 className="h2">
          Coming up
        </h2>
        <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
          Add a date
        </a>
      </div>
      <div style={{"padding": "10px 16px 0", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <div className="card" style={{"padding": "12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "12px", "background": "#FF7833", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <span style={{"fontSize": "20px", "fontWeight": "700", "lineHeight": "1"} as CSSProperties}>
              2
            </span>
            <span className="mono" style={{"fontSize": "10px"} as CSSProperties}>
              Mar
            </span>
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Mama’s birthday
            </p>
            <Link href="/cards" style={{"fontSize": "14px", "fontWeight": "600"} as CSSProperties}>
              Make a Memory Card
            </Link>
          </div>
        </div>
        <div className="card" style={{"padding": "12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "12px", "background": "#B2A1FF", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <span style={{"fontSize": "20px", "fontWeight": "700", "lineHeight": "1"} as CSSProperties}>
              14
            </span>
            <span className="mono" style={{"fontSize": "10px"} as CSSProperties}>
              Feb
            </span>
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              {"Ada & Emeka’s 1st anniversary"}
            </p>
            <Link href="/create" style={{"fontSize": "14px", "fontWeight": "600"} as CSSProperties}>
              Print an anniversary book
            </Link>
          </div>
        </div>
        <div className="card" style={{"padding": "12px", "display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
          <div style={{"width": "56px", "height": "56px", "borderRadius": "12px", "background": "#B2FA63", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <span style={{"fontSize": "20px", "fontWeight": "700", "lineHeight": "1"} as CSSProperties}>
              20
            </span>
            <span className="mono" style={{"fontSize": "10px"} as CSSProperties}>
              May
            </span>
          </div>
          <div style={{"flex": "1"} as CSSProperties}>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Chiamaka turns 1
            </p>
            <Link href="/create" style={{"fontSize": "14px", "fontWeight": "600"} as CSSProperties}>
              Make a first-year book
            </Link>
          </div>
        </div>
      </div>
      <p className="mono" style={{"padding": "12px 16px 0", "margin": "0", "color": "#5B6767"} as CSSProperties}>
        We remind you two weeks before, on WhatsApp
      </p>
    </AppScreen>
  );
}
