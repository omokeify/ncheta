import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ds";

// Design: S1-08 Terms
export default function ScreenS108Terms() {
  return (
    <div className="s-s1-08 site" style={{"background": "#FFFFFF"} as CSSProperties}>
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
        <section style={{"background": "#E5FDCB"} as CSSProperties}>
          <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "72px clamp(16px, 4vw, 32px) 56px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
              Terms of use
            </p>
            <h1 style={{"margin": "0", "maxWidth": "900px", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
              The simple version.
            </h1>
          </div>
        </section>
        <section style={{"maxWidth": "1280px", "width": "100%", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px) 96px", "boxSizing": "border-box"} as CSSProperties}>
          <div style={{"maxWidth": "760px", "display": "flex", "flexDirection": "column", "gap": "28px"} as CSSProperties}>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Your account
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                You’re responsible for the photos you upload and must have the right to use them. Don’t upload anything illegal or anyone else’s private images without permission.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Orders and payment
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                Prices are in naira and shown before you pay, including delivery. An order is confirmed once Paystack confirms payment. Orders can be cancelled until they are sent to print.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Custom books
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                {"Every book is made for you, so we reprint free for printing or delivery faults, not for content you chose. See Returns & reprints."}
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Storage
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                Free storage is [5 GB]. If you go over, new uploads pause until you free space or a paid plan is available.
              </p>
            </div>
            <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Changes
              </h2>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
                We’ll tell you by email or WhatsApp before these terms change in a way that affects you.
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
