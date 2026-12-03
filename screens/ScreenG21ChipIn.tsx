import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: G-21 Family chip-in
export default function ScreenG21ChipIn() {
  return (
    <AppScreen className="s-g-21" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order/review" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Chip in together
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            Mama at 70 · 3 copies
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <div style={{"padding": "16px", "borderRadius": "16px", "background": "#243838", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
          <div className="row">
            <span className="mono" style={{"color": "#C3CCC6"} as CSSProperties}>
              Collected
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700", "color": "#B2FA63"} as CSSProperties}>
              2 of 5 paid
            </span>
          </div>
          <div style={{"height": "10px", "borderRadius": "5px", "background": "#3A5050"} as CSSProperties}>
            <div style={{"width": "40%", "height": "100%", "borderRadius": "5px", "background": "#B2FA63"} as CSSProperties} />
          </div>
          <p style={{"margin": "0", "fontSize": "14px", "color": "#C3CCC6"} as CSSProperties}>
            Total ₦[total] · ₦[share] each · we print when everyone has paid
          </p>
        </div>
        <h2 className="h2">
          Family
        </h2>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#FFD3BC", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              A
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Adaeze
              </p>
              <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
                Organiser
              </p>
            </div>
          </div>
          <StatusChip tone={"good"}>
            Paid
          </StatusChip>
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#E3DDFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              C
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Chidi
              </p>
            </div>
          </div>
          <StatusChip tone={"good"}>
            Paid
          </StatusChip>
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#E5FDCB", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              O
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Obinna
              </p>
            </div>
          </div>
          <StatusChip tone={"neutral"}>
            Waiting
          </StatusChip>
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700", "color": "#FFF"} as CSSProperties}>
              N
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Ngozi
              </p>
            </div>
          </div>
          <StatusChip tone={"neutral"}>
            Waiting
          </StatusChip>
        </div>
        <div className="row" style={{"padding": "4px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2A1FF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              U
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Uche
              </p>
            </div>
          </div>
          <StatusChip tone={"neutral"}>
            Waiting
          </StatusChip>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/chip-in/pay">
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
          </svg>
          Remind the family
        </Link>
        <p className="mono" style={{"margin": "0", "textAlign": "center", "color": "#5B6767"} as CSSProperties}>
          If not everyone pays by [date], payments are refunded
        </p>
      </div>
    </AppScreen>
  );
}
