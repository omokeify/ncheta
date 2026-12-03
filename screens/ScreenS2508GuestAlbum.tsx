import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-08 Guest album view
export default function ScreenS2508GuestAlbum() {
  return (
    <AppScreen className="s-s25-08" background="#FFFFFF">
      <div style={{"padding": "16px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <Logo tone="ink" style={{"width": "112px", "height": "30px"}} />
        <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
          Shared album
        </span>
      </div>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
        <h1 className="h1">
          {"Ada & Emeka — Wedding"}
        </h1>
        <div style={{"display": "flex", "gap": "8px", "alignItems": "center"} as CSSProperties}>
          <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "background": "#B2A1FF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700", "fontSize": "13px"} as CSSProperties}>
            A
          </span>
          <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
            Shared by Adaeze · 214 photos · 3 people adding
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
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2FA63", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#F2F4EF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties} />
      </div>
      <div style={{"margin": "16px 16px 0", "padding": "14px 16px", "borderRadius": "12px", "background": "#E5FDCB", "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "14px", "lineHeight": "20px"} as CSSProperties}>
        <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"} />
        </svg>
        <span>
          Adaeze invited you to add your photos. We’ll ask for your phone number once, so she knows who added what.
        </span>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/signin">
          Add your photos
        </Link>
      </div>
    </AppScreen>
  );
}
