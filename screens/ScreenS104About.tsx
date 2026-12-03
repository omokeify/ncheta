import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ds";

// Design: S1-04 About
export default function ScreenS104About() {
  return (
    <div className="s-s1-04 site" style={{"background": "#FFFFFF"} as CSSProperties}>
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
              About Ncheta
            </p>
            <h1 style={{"margin": "0", "maxWidth": "900px", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
              We keep the moments families can’t afford to lose.
            </h1>
          </div>
        </section>
        <section style={{"maxWidth": "1280px", "width": "100%", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px) 96px", "boxSizing": "border-box"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "64px", "flexWrap": "wrap"} as CSSProperties}>
            <div style={{"flex": "1 1 min(520px, 100%)", "display": "flex", "flexDirection": "column", "gap": "20px", "fontSize": "18px", "lineHeight": "28px", "color": "#3D4A4A"} as CSSProperties}>
              <p style={{"margin": "0"} as CSSProperties}>
                <b style={{"color": "#000"} as CSSProperties}>
                  Ncheta
                </b>
                {" means memory, remembrance in Igbo. We started it because the photos that matter most, the wedding, the naming ceremony, Mama’s 70th, were living on phones that break, fill up or get stolen."}
              </p>
              <p style={{"margin": "0"} as CSSProperties}>
                Ncheta turns those photos into printed books families can hold, gift and pass down. Every book carries a QR code linked to a safe digital copy, so if a book is ever lost or damaged, it can be printed again with one tap.
              </p>
              <p style={{"margin": "0"} as CSSProperties}>
                We’re starting in Enugu and Lagos, working with local print partners, and building for the way Nigerian families celebrate: big, loud and full of people.
              </p>
            </div>
            <div style={{"flex": "0 1 min(380px, 100%)", "display": "flex", "gap": "16px", "alignItems": "flex-end"} as CSSProperties}>
              <div className="arch" style={{"width": "220px", "height": "300px", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
                <span style={{"position": "absolute", "left": "85px", "top": "90px", "width": "50px", "height": "50px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
              </div>
              <div style={{"width": "120px", "height": "180px", "background": "#B2FA63"} as CSSProperties} />
            </div>
          </div>
          <p className="mono" style={{"margin": "32px 0 0", "color": "#5B6767"} as CSSProperties}>
            [Founder story and team photo to be added]
          </p>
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
