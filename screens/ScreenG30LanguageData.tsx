import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: G-30 Language & data saver
export default function ScreenG30LanguageData() {
  return (
    <AppScreen className="s-g-30" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/account" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            {"Language & data"}
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <h2 className="h2">
          App language
        </h2>
        <div className="card sel" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio on" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              English
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              English
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Igbo
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Igbo
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Yorùbá
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Yoruba
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Hausa
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Hausa
            </p>
          </div>
        </div>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              Naijá
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Nigerian Pidgin
            </p>
          </div>
        </div>
        <h2 className="h2" style={{"marginTop": "10px"} as CSSProperties}>
          Data saver
        </h2>
        <div className="card" style={{"padding": "0 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Upload on Wi-Fi only
              </p>
              <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                Uploads wait until Wi-Fi
              </p>
            </div>
            <span className="toggle" role={"switch"} aria-checked={"false"} aria-label={"Upload on Wi-Fi only"} />
          </div>
          <div className="row" style={{"padding": "14px 0"} as CSSProperties}>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Smaller previews
              </p>
              <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                Prints still use full quality
              </p>
            </div>
            <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Smaller previews"} />
          </div>
        </div>
      </div>
    </AppScreen>
  );
}
