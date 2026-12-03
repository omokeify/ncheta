import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-33 Upload failed
export default function ScreenS233UploadFailed() {
  return (
    <AppScreen className="s-s2-33" background="#FFFFFF" nav="Library">
      <header className="row" style={{"padding": "16px 16px 8px"} as CSSProperties}>
        <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
          Your library
        </h1>
        <StatusChip tone={"bad"}>
          3 not saved
        </StatusChip>
      </header>
      <div style={{"margin": "8px 16px 0", "padding": "14px 16px", "borderRadius": "12px", "background": "#FBDAD6", "color": "#C0281C", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
          We couldn’t save 3 photos
        </p>
        <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "20px", "color": "#000"} as CSSProperties}>
          They may be in a format we can’t read, or the file was damaged. The other 39 are safe.
        </p>
        <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
          <Link className="chip" href="/library/uploading" style={{"background": "#FFFFFF", "borderColor": "#C0281C", "color": "#C0281C", "textDecoration": "none"} as CSSProperties}>
            Try again
          </Link>
          <Link className="chip" href="/library" style={{"background": "transparent", "borderColor": "transparent", "color": "#000", "textDecoration": "underline"} as CSSProperties}>
            Remove them
          </Link>
        </div>
      </div>
      <div className="ag3" style={{"padding": "16px 16px 0", "display": "grid", "gap": "4px"} as CSSProperties}>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FFD3BC", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E3DDFF", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#E5FDCB", "borderRadius": "4px"} as CSSProperties} />
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#243838", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "inset": "0", "background": "rgba(192,40,28,.18)", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#C0281C"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 4l9 16H3zM12 10v4.5M12 17.5v.01"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#B2A1FF", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "inset": "0", "background": "rgba(192,40,28,.18)", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#C0281C"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 4l9 16H3zM12 10v4.5M12 17.5v.01"} />
            </svg>
          </span>
        </div>
        <div style={{"position": "relative", "aspectRatio": "1", "background": "#FF7833", "borderRadius": "4px"} as CSSProperties}>
          <span style={{"position": "absolute", "inset": "0", "background": "rgba(192,40,28,.18)", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
            <svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#C0281C"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 4l9 16H3zM12 10v4.5M12 17.5v.01"} />
            </svg>
          </span>
        </div>
      </div>
    </AppScreen>
  );
}
