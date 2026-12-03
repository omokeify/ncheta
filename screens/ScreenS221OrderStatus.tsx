import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-21 Order status
export default function ScreenS221OrderStatus() {
  return (
    <AppScreen className="s-s2-21" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/orders" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Order NC-4821
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            {"Ada & Emeka · 2 copies"}
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
        <StatusChip tone={"sun"} dot={true} style={{"alignSelf": "flex-start"}}>
          Printing
        </StatusChip>
        <div style={{"paddingTop": "4px"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "16px"} as CSSProperties}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "width": "28px"} as CSSProperties}>
              <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
              <span style={{"width": "2px", "flex": "1", "minHeight": "30px", "background": "#243838"} as CSSProperties} />
            </div>
            <div style={{"paddingBottom": "18px"} as CSSProperties}>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Paid
              </p>
              <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                14 Feb · 10:42
              </p>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px"} as CSSProperties}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "width": "28px"} as CSSProperties}>
              <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "background": "#243838", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
              <span style={{"width": "2px", "flex": "1", "minHeight": "30px", "background": "#243838"} as CSSProperties} />
            </div>
            <div style={{"paddingBottom": "18px"} as CSSProperties}>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Sent to print
              </p>
              <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                14 Feb · 11:05
              </p>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px"} as CSSProperties}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "width": "28px"} as CSSProperties}>
              <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "background": "#FF7833", "boxShadow": "0 0 0 6px #FFD3BC"} as CSSProperties} />
              <span style={{"width": "2px", "flex": "1", "minHeight": "30px", "background": "#D9DDD6"} as CSSProperties} />
            </div>
            <div style={{"paddingBottom": "18px"} as CSSProperties}>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Printing
              </p>
              <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                In progress at our Enugu partner
              </p>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px"} as CSSProperties}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "width": "28px"} as CSSProperties}>
              <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "border": "2px solid #8A9494", "boxSizing": "border-box"} as CSSProperties} />
              <span style={{"width": "2px", "flex": "1", "minHeight": "30px", "background": "#D9DDD6"} as CSSProperties} />
            </div>
            <div style={{"paddingBottom": "18px"} as CSSProperties}>
              <p style={{"margin": "0", "fontWeight": "700", "color": "#5B6767"} as CSSProperties}>
                Shipped
              </p>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px"} as CSSProperties}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "width": "28px"} as CSSProperties}>
              <span style={{"width": "28px", "height": "28px", "borderRadius": "50%", "border": "2px solid #8A9494", "boxSizing": "border-box"} as CSSProperties} />
            </div>
            <div style={{"paddingBottom": "18px"} as CSSProperties}>
              <p style={{"margin": "0", "fontWeight": "700", "color": "#5B6767"} as CSSProperties}>
                Delivered
              </p>
            </div>
          </div>
        </div>
        <div className="card" style={{"padding": "4px 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "12px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span className="p">
              Delivering to
            </span>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Home, Enugu
            </span>
          </div>
          <div className="row" style={{"padding": "12px 0"} as CSSProperties}>
            <span className="p">
              Total paid
            </span>
            <span style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
              ₦[total]
            </span>
          </div>
        </div>
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <a className="cta2" href="#" data-todo>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
          </svg>
          Get help on WhatsApp
        </a>
      </div>
    </AppScreen>
  );
}
