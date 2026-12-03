import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";
import { Button } from "@/components/ds";

// Design: S2-01 Sign up / log in
export default function ScreenS201SignIn() {
  return (
    <AppScreen className="s-s2-01" background="#FFFFFF">
      <div style={{"padding": "16px"} as CSSProperties}>
        <Logo tone="ink" style={{"width": "112px", "height": "30px"}} />
      </div>
      <div style={{"margin": "8px 16px 0", "height": "300px", "borderRadius": "20px", "background": "#243838", "position": "relative", "overflow": "hidden"} as CSSProperties}>
        <div aria-hidden={"true"} style={{"position": "absolute", "left": "32px", "bottom": "0", "width": "150px", "height": "210px", "borderRadius": "999px 999px 0 0", "background": "#B2FA63"} as CSSProperties}>
          <span style={{"position": "absolute", "left": "53px", "top": "64px", "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
        </div>
        <div aria-hidden={"true"} style={{"position": "absolute", "right": "32px", "bottom": "0", "width": "110px", "height": "140px", "background": "#B2A1FF"} as CSSProperties} />
        <div aria-hidden={"true"} style={{"position": "absolute", "right": "32px", "top": "32px", "width": "110px", "height": "70px", "background": "#FF7833"} as CSSProperties} />
      </div>
      <div style={{"padding": "24px 16px 0", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
        <h1 style={{"margin": "0", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Start your book
        </h1>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
          New here or coming back, it’s the same step. No password to remember.
        </p>
      </div>
      <div style={{"padding": "20px 16px 0", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <Link href="/signin/code" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "10px", "height": "52px", "borderRadius": "8px", "background": "#243838", "color": "#B2FA63", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
          Continue with phone number
        </Link>
        <Button variant={"secondary"} size={"lg"} full={true}>
          Continue with email
        </Button>
        <button data-todo type={"button"} style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "10px", "height": "52px", "borderRadius": "8px", "border": "1.5px solid #8A9494", "background": "#FFFFFF", "font": "700 16px 'Space Grotesk', system-ui, sans-serif"} as CSSProperties}>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
            <path d={"M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"} fill={"#4285F4"} />
            <path d={"M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"} fill={"#34A853"} />
            <path d={"M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z"} fill={"#FBBC05"} />
            <path d={"M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4 5.6-4z"} fill={"#EA4335"} />
          </svg>
          Continue with Google
        </button>
      </div>
      <p style={{"margin": "auto 16px 28px", "fontSize": "13px", "lineHeight": "19px", "color": "#5B6767", "textAlign": "center"} as CSSProperties}>
        {"By continuing you agree to our "}
        <Link href="/terms">
          terms
        </Link>
        {" and "}
        <Link href="/privacy">
          privacy notice
        </Link>
        .
      </p>
    </AppScreen>
  );
}
