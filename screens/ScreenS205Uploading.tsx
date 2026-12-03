import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip, StorageMeter } from "@/components/ds";

// Design: S2-05 Uploading
export default function ScreenS205Uploading() {
  return (
    <AppScreen className="s-s2-05" background="#FFFFFF" nav="Library">
      <header style={{"padding": "16px 16px 8px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <h1 style={{"margin": "0", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Your library
        </h1>
        <StatusChip tone={"sun"} dot={true}>
          Saving
        </StatusChip>
      </header>
      <div style={{"margin": "8px 16px 0", "padding": "16px", "borderRadius": "12px", "background": "#243838", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "baseline"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "17px", "fontWeight": "700"} as CSSProperties}>
            Saving 18 of 42
          </p>
          <p className="mono" style={{"margin": "0", "color": "#B2FA63"} as CSSProperties}>
            43%
          </p>
        </div>
        <div style={{"height": "8px", "borderRadius": "4px", "background": "#3A5050"} as CSSProperties}>
          <div style={{"width": "43%", "height": "100%", "borderRadius": "4px", "background": "#B2FA63"} as CSSProperties} />
        </div>
        <p style={{"margin": "0", "fontSize": "13px", "lineHeight": "19px", "color": "#C3CCC6"} as CSSProperties}>
          You can leave this screen. Uploads keep going and pick up again if the network drops.
        </p>
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "justifyContent": "space-between", "alignItems": "baseline"} as CSSProperties}>
        <h2 style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
          Today
        </h2>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          42 items
        </p>
      </div>
      <div className="ag3" style={{"padding": "12px 16px 0", "display": "grid", "gap": "6px"} as CSSProperties}>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "bottom": "6px", "width": "22px", "height": "22px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "bottom": "6px", "width": "22px", "height": "22px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "bottom": "6px", "width": "22px", "height": "22px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "right": "6px", "bottom": "6px", "width": "22px", "height": "22px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M5 12.5l4.5 4.5L19 7.5"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "left": "8px", "right": "8px", "bottom": "8px", "height": "6px", "borderRadius": "3px", "background": "rgba(255,255,255,.6)"} as CSSProperties}>
            <span style={{"display": "block", "width": "60%", "height": "100%", "borderRadius": "3px", "background": "#243838"} as CSSProperties} />
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "left": "8px", "right": "8px", "bottom": "8px", "height": "6px", "borderRadius": "3px", "background": "rgba(255,255,255,.6)"} as CSSProperties}>
            <span style={{"display": "block", "width": "60%", "height": "100%", "borderRadius": "3px", "background": "#243838"} as CSSProperties} />
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties}>
          <span className="mono" style={{"position": "absolute", "left": "0", "right": "0", "top": "50%", "marginTop": "-8px", "textAlign": "center", "fontSize": "9px", "color": "#3D4A4A"} as CSSProperties}>
            Waiting
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties}>
          <span className="mono" style={{"position": "absolute", "left": "0", "right": "0", "top": "50%", "marginTop": "-8px", "textAlign": "center", "fontSize": "9px", "color": "#3D4A4A"} as CSSProperties}>
            Waiting
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties}>
          <span className="mono" style={{"position": "absolute", "left": "0", "right": "0", "top": "50%", "marginTop": "-8px", "textAlign": "center", "fontSize": "9px", "color": "#3D4A4A"} as CSSProperties}>
            Waiting
          </span>
        </div>
      </div>
      <div style={{"padding": "16px 16px 0"} as CSSProperties}>
        <StorageMeter used={1.8} total={5} />
      </div>
    </AppScreen>
  );
}
