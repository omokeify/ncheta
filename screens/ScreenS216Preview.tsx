import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-16 Preview
export default function ScreenS216Preview() {
  return (
    <AppScreen className="s-s2-16" background="#243838">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px", "color": "#FFFFFF"} as CSSProperties}>
        <Link className="back" href="/design" aria-label={"Back to editing"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Preview
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#C3CCC6"} as CSSProperties}>
            Step 4 of 4 · 40 pages · Hardcover
          </p>
        </div>
      </header>
      <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "24px"} as CSSProperties}>
        <div className="fb-stage" role={"img"} aria-label={"An Ncheta photo book turning its pages"}>
          <div className="fb" style={{"--fbw": "340px", "--fbh": "214px", "--fbp": "10px", "--fbg": "6px", "--fbc": "8px"} as CSSProperties}>
            <div className="fb-pg fb-l">
              <div className="fb-ph" style={{"background": "#FF7833"} as CSSProperties} />
              <div style={{"display": "flex", "gap": "6px", "height": "38%"} as CSSProperties}>
                <div className="fb-ph" style={{"background": "#E3DDFF"} as CSSProperties} />
                <div className="fb-ph" style={{"background": "#243838"} as CSSProperties} />
              </div>
              <p className="fb-cap">
                {"Ada & Emeka · Enugu"}
              </p>
            </div>
            <div className="fb-pg fb-r">
              <div style={{"display": "flex", "gap": "6px", "flex": "1"} as CSSProperties}>
                <div className="fb-ph" style={{"background": "#B2FA63"} as CSSProperties} />
                <div className="fb-ph" style={{"background": "#FFD3BC"} as CSSProperties} />
              </div>
              <div className="fb-ph" style={{"background": "#B2A1FF"} as CSSProperties} />
              <p className="fb-cap">
                The reception · 14.02.2027
              </p>
            </div>
            <div className="fb-leaf">
              <div className="fb-pg fb-r">
                <div style={{"flex": "1", "borderRadius": "999px 999px 0 0", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
                  <span style={{"position": "absolute", "left": "50%", "top": "34%", "width": "18%", "aspectRatio": "1", "marginLeft": "-9%", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
                </div>
                <p className="fb-cap">
                  The traditional wedding
                </p>
              </div>
              <div className="fb-pg fb-l fb-back">
                <div style={{"display": "flex", "gap": "6px", "flex": "1"} as CSSProperties}>
                  <div className="fb-ph" style={{"background": "#FFD3BC"} as CSSProperties} />
                  <div className="fb-ph" style={{"background": "#B2FA63"} as CSSProperties} />
                </div>
                <div className="fb-ph" style={{"background": "#243838", "flex": "0.6"} as CSSProperties} />
                <p className="fb-cap">
                  Family, all of us
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Pages 6–7 of 40
        </p>
        <div style={{"display": "flex", "gap": "12px"} as CSSProperties}>
          <button className="back" data-todo type={"button"} aria-label={"Previous pages"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M15 5l-7 7 7 7"} />
            </svg>
          </button>
          <button className="back" data-todo type={"button"} aria-label={"Next pages"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
            <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M9 6l6 6-6 6"} />
            </svg>
          </button>
        </div>
      </div>
      <div style={{"margin": "0 16px 12px", "padding": "12px 14px", "borderRadius": "10px", "background": "#DDF0DD", "color": "#2E6B3A", "display": "flex", "gap": "8px", "alignItems": "center", "fontWeight": "600"} as CSSProperties}>
        <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M5 12.5l4.5 4.5L19 7.5"} />
        </svg>
        All photos are sharp enough to print
      </div>
      <div style={{"padding": "0 16px 28px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="ctal" href="/order">
          Order this book
        </Link>
        <Link href="/design" style={{"color": "#FFFFFF", "textAlign": "center", "fontWeight": "700", "padding": "8px"} as CSSProperties}>
          Back to editing
        </Link>
      </div>
    </AppScreen>
  );
}
