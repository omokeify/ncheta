import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Button, TextField } from "@/components/ds";

// Design: S1-06 Contact
export default function ScreenS106Contact() {
  return (
    <div className="s-s1-06 site" style={{"background": "#FFFFFF"} as CSSProperties}>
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
              Contact
            </p>
            <h1 style={{"margin": "0", "maxWidth": "900px", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
              Talk to a real person.
            </h1>
          </div>
        </section>
        <section style={{"maxWidth": "1280px", "width": "100%", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px) 96px", "boxSizing": "border-box"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "24px", "flexWrap": "wrap"} as CSSProperties}>
            <div style={{"flex": "1 1 min(300px, 100%)", "background": "#243838", "color": "#FFFFFF", "borderRadius": "20px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                Fastest
              </p>
              <h2 style={{"margin": "0", "fontSize": "clamp(28px, 2.50vw, 32px)", "fontWeight": "700", "color": "#B2FA63"} as CSSProperties}>
                WhatsApp us
              </h2>
              <p style={{"margin": "0", "color": "#C3CCC6", "lineHeight": "24px"} as CSSProperties}>
                [+234 number] · Mon–Sat, [9am–6pm]. Tell us your order number if you have one.
              </p>
              <a className="ctal" href="#" data-todo style={{"alignSelf": "flex-start", "padding": "0 20px"} as CSSProperties}>
                <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
                </svg>
                Open WhatsApp
              </a>
            </div>
            <form aria-label={"Send a message"} style={{"flex": "2 1 min(480px, 100%)", "border": "1.5px solid #000", "borderRadius": "20px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
              <h2 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
                Or send a message
              </h2>
              <TextField label={"Your name"} placeholder={"Adaeze Okafor"} />
              <TextField label={"Email or phone"} placeholder={"you@example.com"} />
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "15px", "fontWeight": "600"} as CSSProperties}>
                Message
                <textarea placeholder={"How can we help?"} style={{"height": "120px", "border": "1.5px solid #8A9494", "borderRadius": "8px", "padding": "12px", "font": "inherit", "resize": "none"} as CSSProperties} defaultValue={""} />
              </label>
              <a className="cta" href="#" data-todo style={{"alignSelf": "flex-start", "padding": "0 24px"} as CSSProperties}>
                Send message
              </a>
              <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
                We reply within one working day · [hello@ncheta.com]
              </p>
            </form>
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
