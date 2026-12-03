import Link from "next/link";
import type { CSSProperties } from "react";
import { NavButton } from "@/components/NavButton";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-03 Voice note
export default function ScreenS2503VoiceNote() {
  return (
    <AppScreen className="s-s25-03" background="#243838">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px", "color": "#FFFFFF"} as CSSProperties}>
        <Link className="back" href="/cards/build" aria-label={"Close"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 6l12 12M18 6L6 18"} />
          </svg>
        </Link>
        <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
          Voice note
        </p>
      </header>
      <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "28px", "color": "#FFFFFF"} as CSSProperties}>
        <p style={{"margin": "0", "fontFamily": "Space Mono, monospace", "fontSize": "44px", "fontWeight": "700"} as CSSProperties}>
          0:18
          <span style={{"color": "#5B6767", "fontSize": "20px"} as CSSProperties}>
            {" / 1:00"}
          </span>
        </p>
        <div aria-hidden={"true"} style={{"display": "flex", "alignItems": "center", "gap": "4px", "height": "64px"} as CSSProperties}>
          <span style={{"display": "block", "width": "5px", "height": "18px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "34px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "22px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "48px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "30px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "60px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "40px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "26px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "52px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "36px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "20px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "44px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "28px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "38px", "borderRadius": "3px", "background": "#B2FA63"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "16px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "30px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "24px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "42px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "18px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
          <span style={{"display": "block", "width": "5px", "height": "26px", "borderRadius": "3px", "background": "#3A5050"} as CSSProperties} />
        </div>
        <NavButton to="/cards/build" type={"button"} aria-label={"Stop recording"} style={{"width": "96px", "height": "96px", "borderRadius": "50%", "border": "6px solid #FFD3BC", "background": "#FF7833", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <span style={{"width": "28px", "height": "28px", "borderRadius": "4px", "background": "#000"} as CSSProperties} />
        </NavButton>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Recording · tap to stop
        </p>
      </div>
      <div style={{"padding": "16px 16px 28px", "display": "flex", "gap": "10px"} as CSSProperties}>
        <a className="cta2" href="#" data-todo style={{"flex": "1", "background": "transparent", "color": "#FFFFFF"} as CSSProperties}>
          Re-record
        </a>
        <Link className="ctal" href="/cards/build" style={{"flex": "1"} as CSSProperties}>
          Use this
        </Link>
      </div>
    </AppScreen>
  );
}
