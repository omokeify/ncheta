import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: G-12 Guest upload (no app)
export default function ScreenG12GuestUpload() {
  return (
    <AppScreen className="s-g-12" background="#FFFFFF">
      <div style={{"padding": "16px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "background": "#243838"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <span className="mono" style={{"color": "#C3CCC6"} as CSSProperties}>
          ncheta.com/e/[code]
        </span>
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          You’re at
        </p>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          {"Ada & Emeka’s Wedding"}
        </h1>
        <p className="p">
          Add the photos you took today. The couple will keep them in their wedding album.
        </p>
      </div>
      <div style={{"padding": "16px 16px 0", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <TextField label={"Your name (optional)"} placeholder={"So they know who took it"} />
        <div className="ag3" style={{"display": "grid", "gap": "4px"} as CSSProperties}>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12.5l4.5 4.5L19 7.5"} />
              </svg>
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12.5l4.5 4.5L19 7.5"} />
              </svg>
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M5 12.5l4.5 4.5L19 7.5"} />
              </svg>
            </span>
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
          </div>
          <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties}>
            <span style={{"position": "absolute", "right": "6px", "top": "6px", "width": "24px", "height": "24px", "borderRadius": "50%", "border": "2px solid #FFFFFF", "background": "rgba(0,0,0,.2)", "boxSizing": "border-box"} as CSSProperties} />
          </div>
        </div>
        <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
          3 of 6 uploaded
        </p>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/events/done">
          Add photos
        </Link>
        <p className="mono" style={{"margin": "0", "textAlign": "center", "color": "#5B6767"} as CSSProperties}>
          {"By adding photos you agree to the "}
          <Link href="/terms" style={{"color": "#5B6767"} as CSSProperties}>
            terms
          </Link>
        </p>
      </div>
    </AppScreen>
  );
}
