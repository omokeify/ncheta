import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-04 Library — empty
export default function ScreenS204LibraryEmpty() {
  return (
    <AppScreen className="s-s2-04" background="#FFFFFF" nav="Library">
      <header style={{"padding": "16px 16px 8px", "display": "flex", "justifyContent": "space-between", "alignItems": "center"} as CSSProperties}>
        <h1 style={{"margin": "0", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Your library
        </h1>
        <StatusChip>
          0 GB of 5 GB
        </StatusChip>
      </header>
      <div style={{"flex": "1", "padding": "24px 24px 0", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "16px", "textAlign": "center"} as CSSProperties}>
        <div aria-hidden={"true"} style={{"position": "relative", "width": "220px", "height": "200px"} as CSSProperties}>
          <div style={{"position": "absolute", "left": "30px", "top": "20px", "width": "160px", "height": "180px", "background": "#E3DDFF"} as CSSProperties} />
          <div style={{"position": "absolute", "left": "70px", "top": "50px", "width": "80px", "height": "150px", "borderRadius": "999px 999px 0 0", "background": "#243838"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "26px", "top": "38px", "width": "28px", "height": "28px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
          </div>
          <span style={{"position": "absolute", "left": "22px", "top": "12px", "width": "24px", "height": "24px", "background": "#000", "clipPath": "polygon(0 0,100% 0,0 100%)"} as CSSProperties} />
          <span style={{"position": "absolute", "right": "22px", "top": "12px", "width": "24px", "height": "24px", "background": "#000", "clipPath": "polygon(0 0,100% 0,100% 100%)"} as CSSProperties} />
        </div>
        <h2 style={{"margin": "0", "fontSize": "26px", "lineHeight": "30px", "fontWeight": "700", "letterSpacing": "-0.02em"} as CSSProperties}>
          Welcome, Adaeze.
          <br />
          Let’s bring your photos home.
        </h2>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
          Everything you add saves automatically. Nothing to press, nothing to lose.
        </p>
        <Link href="/library/uploading" style={{"width": "100%", "display": "flex", "alignItems": "center", "justifyContent": "center", "height": "52px", "borderRadius": "8px", "background": "#243838", "color": "#B2FA63", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
          {"Add photos & videos"}
        </Link>
        <p className="mono" style={{"margin": "0 0 16px", "color": "#5B6767"} as CSSProperties}>
          JPG · PNG · HEIC · MP4 · MOV
        </p>
      </div>
    </AppScreen>
  );
}
