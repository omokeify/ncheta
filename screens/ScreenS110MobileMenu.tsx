import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: S1-10 Mobile menu
export default function ScreenS110MobileMenu() {
  return (
    <AppScreen className="s-s1-10" background="#243838">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "justifyContent": "space-between"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <Link className="back" href="/" aria-label={"Close menu"} style={{"background": "transparent", "borderColor": "#FFFFFF", "color": "#FFFFFF"} as CSSProperties}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M6 6l12 12M18 6L6 18"} />
          </svg>
        </Link>
      </header>
      <nav aria-label={"Menu"} style={{"padding": "24px 16px", "display": "flex", "flexDirection": "column"} as CSSProperties}>
        <Link href="/" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          How it works
        </Link>
        <Link href="/" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Templates
        </Link>
        <Link href="/" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Reprint promise
        </Link>
        <Link href="/faqs" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          FAQs
        </Link>
        <Link href="/about" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          About
        </Link>
        <Link href="/contact" style={{"padding": "14px 0", "borderBottom": "1px solid #3A5050", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "32px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Contact
        </Link>
      </nav>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
        <Link className="ctal" href="/waitlist">
          Join the waitlist
        </Link>
        <a href="#" data-todo style={{"color": "#B2FA63", "fontWeight": "700", "textAlign": "center", "padding": "6px"} as CSSProperties}>
          WhatsApp us
        </a>
      </div>
    </AppScreen>
  );
}
