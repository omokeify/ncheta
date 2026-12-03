import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-04 Card preview
export default function ScreenS2504CardPreview() {
  return (
    <AppScreen className="s-s25-04" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/cards/build" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Preview
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            This is what Mama will see
          </p>
        </div>
      </header>
      <div style={{"flex": "1", "padding": "0 40px 16px", "display": "flex"} as CSSProperties}>
        <div style={{"flex": "1", "borderRadius": "24px", "background": "#000", "overflow": "hidden", "position": "relative", "boxShadow": "0 16px 32px rgba(0,0,0,.25)"} as CSSProperties}>
          <div style={{"position": "absolute", "left": "12px", "right": "12px", "top": "12px", "display": "flex", "gap": "4px"} as CSSProperties}>
            <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
            <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "#FFFFFF"} as CSSProperties} />
            <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
            <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
            <span style={{"flex": "1", "height": "3px", "borderRadius": "2px", "background": "rgba(255,255,255,.35)"} as CSSProperties} />
          </div>
          <div style={{"position": "absolute", "left": "0", "right": "0", "top": "40px", "bottom": "120px", "background": "#B2A1FF"} as CSSProperties}>
            <div className="arch" style={{"position": "absolute", "left": "50%", "marginLeft": "-70px", "bottom": "0", "width": "140px", "height": "230px", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div style={{"position": "absolute", "left": "16px", "right": "16px", "bottom": "20px", "color": "#FFFFFF"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              From Chidi · 2 of 5
            </p>
            <p style={{"margin": "6px 0 0", "fontSize": "22px", "lineHeight": "26px", "fontWeight": "700"} as CSSProperties}>
              Mama in her gele, 1988
            </p>
          </div>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/cards/share">
          Looks good · share
        </Link>
      </div>
    </AppScreen>
  );
}
