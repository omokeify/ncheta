import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-32 Offline
export default function ScreenS232Offline() {
  return (
    <AppScreen className="s-s2-32" background="#FFFFFF" nav="Library">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Your library
        </h1>
      </header>
      <div style={{"margin": "8px 16px 0", "padding": "14px 16px", "borderRadius": "12px", "background": "#000", "color": "#FFFFFF", "display": "flex", "gap": "12px", "alignItems": "flex-start"} as CSSProperties}>
        <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFB27A"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18"} />
        </svg>
        <div>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            You’re offline
          </p>
          <p style={{"margin": "4px 0 0", "fontSize": "14px", "lineHeight": "20px", "color": "#C3CCC6"} as CSSProperties}>
            24 photos are waiting. They’ll upload by themselves when you’re back online. Nothing is lost.
          </p>
        </div>
      </div>
      <div className="ag3" style={{"padding": "16px 16px 0", "display": "grid", "gap": "4px"} as CSSProperties}>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties} />
      </div>
    </AppScreen>
  );
}
