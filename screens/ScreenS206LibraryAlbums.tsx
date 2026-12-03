import Link from "next/link";
import type { CSSProperties } from "react";
import { NavButton } from "@/components/NavButton";
import { AppScreen } from "@/components/AppScreen";
import { StorageMeter } from "@/components/ds";

// Design: S2-06 Library — albums
export default function ScreenS206LibraryAlbums() {
  return (
    <AppScreen className="s-s2-06" background="#FFFFFF" nav="Library">
      <header style={{"padding": "16px 16px 8px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <h1 style={{"margin": "0", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Your library
        </h1>
        <a href="#" data-todo aria-label={"New album"} style={{"width": "44px", "height": "44px", "border": "1.5px solid #000", "borderRadius": "8px", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 5v14M5 12h14"} />
          </svg>
        </a>
      </header>
      <div role={"tablist"} aria-label={"Library view"} style={{"margin": "8px 16px 0", "padding": "4px", "borderRadius": "999px", "background": "#F2F4EF", "display": "flex"} as CSSProperties}>
        <NavButton to="/library" type={"button"} role={"tab"} aria-selected={"true"} style={{"flex": "1", "height": "40px", "border": "0", "borderRadius": "999px", "background": "#243838", "color": "#B2FA63", "font": "700 14px 'Space Grotesk', system-ui, sans-serif"} as CSSProperties}>
          Albums
        </NavButton>
        <NavButton to="/library/date" type={"button"} role={"tab"} aria-selected={"false"} style={{"flex": "1", "height": "40px", "border": "0", "borderRadius": "999px", "background": "transparent", "font": "600 14px 'Space Grotesk', system-ui, sans-serif"} as CSSProperties}>
          By date
        </NavButton>
      </div>
      <div style={{"padding": "16px 16px 0"} as CSSProperties}>
        <StorageMeter used={1.8} total={5} />
      </div>
      <div className="ag2" style={{"padding": "16px 16px 0", "display": "grid", "gap": "16px 12px"} as CSSProperties}>
        <Link href="/library/date" style={{"textDecoration": "none", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div style={{"aspectRatio": "1", "borderRadius": "12px", "background": "#FF7833", "position": "relative", "overflow": "hidden"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "50%", "bottom": "0", "width": "46%", "height": "62%", "marginLeft": "-23%", "borderRadius": "999px 999px 0 0", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div>
            <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              {"Ada & Emeka — Wedding"}
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              214 photos · 6 videos
            </p>
          </div>
        </Link>
        <Link href="/library/date" style={{"textDecoration": "none", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div style={{"aspectRatio": "1", "borderRadius": "12px", "background": "#B2A1FF", "position": "relative", "overflow": "hidden"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "50%", "bottom": "0", "width": "46%", "height": "62%", "marginLeft": "-23%", "borderRadius": "999px 999px 0 0", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div>
            <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Chiamaka’s naming
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              96 photos
            </p>
          </div>
        </Link>
        <Link href="/library/date" style={{"textDecoration": "none", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div style={{"aspectRatio": "1", "borderRadius": "12px", "background": "#B2FA63", "position": "relative", "overflow": "hidden"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "50%", "bottom": "0", "width": "46%", "height": "62%", "marginLeft": "-23%", "borderRadius": "999px 999px 0 0", "background": "#FFFFFF"} as CSSProperties} />
          </div>
          <div>
            <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Graduation 2026
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              58 photos
            </p>
          </div>
        </Link>
        <Link href="/library/date" style={{"textDecoration": "none", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
          <div style={{"aspectRatio": "1", "borderRadius": "12px", "background": "#243838", "position": "relative", "overflow": "hidden"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "50%", "bottom": "0", "width": "46%", "height": "62%", "marginLeft": "-23%", "borderRadius": "999px 999px 0 0", "background": "#B2FA63"} as CSSProperties} />
          </div>
          <div>
            <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "700", "color": "#000"} as CSSProperties}>
              Everyday
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              1,204 photos
            </p>
          </div>
        </Link>
      </div>
    </AppScreen>
  );
}
