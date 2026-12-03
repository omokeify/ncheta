import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ds";

// Design: S1-05 FAQs
export default function ScreenS105FAQs() {
  return (
    <div className="s-s1-05 site" style={{"background": "#FFFFFF"} as CSSProperties}>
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
        <section style={{"background": "#FFFFFF"} as CSSProperties}>
          <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "72px clamp(16px, 4vw, 32px) 56px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
              FAQs
            </p>
            <h1 style={{"margin": "0", "maxWidth": "900px", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
              Questions, answered.
            </h1>
          </div>
        </section>
        <section style={{"maxWidth": "1280px", "width": "100%", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px) 96px", "boxSizing": "border-box"} as CSSProperties}>
          <div className="g2" style={{"display": "grid", "gap": "40px 48px"} as CSSProperties}>
            <div>
              <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
                Getting started
              </p>
              <details open style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  Is Ncheta free to use?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  Signing up, uploading and designing are free. You pay when you order a printed book. Free storage is [5 GB]; paid plans come later.
                </p>
              </details>
              <details style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  Do I need to download an app?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  No. Ncheta works in your phone’s browser. An app comes later.
                </p>
              </details>
            </div>
            <div>
              <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
                {"Books & printing"}
              </p>
              <details open style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  How much will a book cost?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  It depends on your book: how many photos and pages it has, its size, soft or hardcover, the number of copies and where we deliver it. You always see one total in naira before you pay.
                </p>
              </details>
              <details style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  What if a photo is blurry?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  We warn you before you order and suggest a fix. You can still go ahead if you choose.
                </p>
              </details>
            </div>
            <div>
              <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
                Delivery
              </p>
              <details open style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  Where do you deliver?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  We start in Enugu and Lagos, then the rest of Nigeria. See delivery information for times and prices.
                </p>
              </details>
              <details style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  Can I send a book as a gift?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  Yes. Add the recipient’s address and a gift note at checkout.
                </p>
              </details>
            </div>
            <div>
              <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
                {"Privacy & reprints"}
              </p>
              <details open style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  Who can see my photos?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  Only you, and anyone you invite. A book’s QR code shows only its cover unless you choose otherwise.
                </p>
              </details>
              <details style={{"borderTop": "2px solid #000", "padding": "16px 0"} as CSSProperties}>
                <summary style={{"fontSize": "19px", "fontWeight": "700", "cursor": "pointer"} as CSSProperties}>
                  What if I lose my book?
                </summary>
                <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
                  Scan its QR code or enter its book ID, log in and tap Reprint. Your design is always saved.
                </p>
              </details>
            </div>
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
