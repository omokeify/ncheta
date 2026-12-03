import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ds";

// Design: S1-07 Privacy notice
export default function ScreenS107Privacy() {
  return (
    <div className="s-s1-07 site" style={{"background": "#FFFFFF"} as CSSProperties}>
      <div style={{"width": "100%", "display": "flex", "flexDirection": "column", "background": "#FFFFFF"} as CSSProperties}>
        <header style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px)", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "24px", "flexWrap": "wrap"} as CSSProperties}>
          <Link href="/" aria-label={"Ncheta home"} style={{"display": "flex"} as CSSProperties}>
            <Logo tone="ink" style={{"width": "150px", "height": "40px"}} />
          </Link>
          <nav aria-label={"Main"} style={{"display": "flex", "alignItems": "center", "gap": "32px", "flexWrap": "wrap"} as CSSProperties}>
            <Link href="/#how" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
              How it works
            </Link>
            <Link href="/#reprint" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
              Reprint promise
            </Link>
            <Link href="/faqs" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
              FAQs
            </Link>
            <Button variant={"primary"} href="/waitlist">
              Join the waitlist
            </Button>
          </nav>
        </header>
        <section style={{"background": "#E3DDFF"} as CSSProperties}>
          <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "72px clamp(16px, 4vw, 32px) 56px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
              Privacy notice
            </p>
            <h1 style={{"margin": "0", "maxWidth": "900px", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
              Your memories are yours.
            </h1>
          </div>
        </section>
        <section style={{"maxWidth": "1280px", "width": "100%", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px) 96px", "boxSizing": "border-box"} as CSSProperties}>
          <div style={{"maxWidth": "760px", "display": "flex", "flexDirection": "column", "gap": "28px"} as CSSProperties}>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                What we collect
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                Your name, phone number and email; the photos, videos and voice notes you upload; your designs and orders; delivery addresses; and basic device and usage data.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Why we use it
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                To store your library, print and deliver your books, send order updates by WhatsApp and email, and keep your account secure. Marketing messages only if you ticked the box.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Who sees it
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                Only you and the people you invite. Our print partners receive the print files and delivery details for your order. Payments are handled by Paystack. We never sell your data.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Your rights
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                You can download or delete your data, change marketing choices and close your account at any time, in line with the Nigeria Data Protection Act. Contact [privacy@ncheta.com].
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                How long we keep it
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                As long as your account is open. When you delete your account, photos and designs are removed after [30] days; order records are kept as the law requires.
              </p>
            </div>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              Draft template · to be reviewed by Ncheta’s legal adviser before launch
            </p>
          </div>
        </section>
        <footer style={{"background": "#243838", "color": "#FFFFFF"} as CSSProperties}>
          <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "72px clamp(16px, 4vw, 32px) 40px", "display": "flex", "flexDirection": "column", "gap": "48px"} as CSSProperties}>
            <div style={{"display": "flex", "justifyContent": "space-between", "gap": "48px", "flexWrap": "wrap"} as CSSProperties}>
              <Logo tone="lime" tagline style={{"width": "320px", "height": "110px"}} />
              <div style={{"display": "flex", "gap": "64px", "flexWrap": "wrap"} as CSSProperties}>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                    Ncheta
                  </p>
                  <Link href="/about" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    About
                  </Link>
                  <Link href="/faqs" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    FAQs
                  </Link>
                  <Link href="/contact" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    Contact
                  </Link>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                    Legal
                  </p>
                  <Link href="/privacy" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    Privacy notice
                  </Link>
                  <Link href="/terms" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    Terms
                  </Link>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                    Talk to us
                  </p>
                  <a href="#" data-todo style={{"color": "#B2FA63", "textDecoration": "none", "fontWeight": "700"} as CSSProperties}>
                    WhatsApp us
                  </a>
                  <a href="#" data-todo style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                    [hello@ncheta.com]
                  </a>
                </div>
              </div>
            </div>
            <div style={{"borderTop": "1px solid #3A5050", "paddingTop": "20px", "display": "flex", "justifyContent": "space-between", "gap": "16px", "flexWrap": "wrap"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                © 2026 Ncheta · Memory, kept.
              </p>
              <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                Made in Nigeria
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
