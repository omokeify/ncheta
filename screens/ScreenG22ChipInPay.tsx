import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-22 Pay my share
export default function ScreenG22ChipInPay() {
  return (
    <AppScreen className="s-g-22" background="#FFFFFF">
      <div style={{"padding": "16px"} as CSSProperties}>
        <Logo tone="ink" style={{"width": "112px", "height": "30px"}} />
      </div>
      <div style={{"padding": "8px 16px 0", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"height": "200px", "borderRadius": "16px", "background": "#E3DDFF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <div style={{"width": "150px", "height": "150px", "background": "#243838", "boxShadow": "0 14px 28px rgba(0,0,0,.25)", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between"} as CSSProperties}>
            <span className="arch" style={{"width": "40px", "height": "52px", "background": "#FF7833"} as CSSProperties} />
            <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700", "color": "#B2FA63"} as CSSProperties}>
              Mama at 70
            </p>
          </div>
        </div>
        <h1 className="h1">
          Adaeze asked you to chip in for Mama’s book
        </h1>
        <p className="p">
          3 hardcover copies, one for each household. Your share is the same as everyone’s.
        </p>
        <div className="row" style={{"padding": "12px 0", "borderTop": "1.5px solid #000", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
          <span style={{"fontWeight": "700"} as CSSProperties}>
            Your share
          </span>
          <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
            ₦[share]
          </span>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <a className="cta" href="#" data-todo>
          Pay my share
        </a>
        <p className="mono" style={{"margin": "0", "textAlign": "center", "color": "#5B6767"} as CSSProperties}>
          No account needed · secure payment by Paystack
        </p>
      </div>
    </AppScreen>
  );
}
