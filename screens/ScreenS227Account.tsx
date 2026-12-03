import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StorageMeter } from "@/components/ds";

// Design: S2-27 Account
export default function ScreenS227Account() {
  return (
    <AppScreen className="s-s2-27" background="#FFFFFF" nav="Account">
      <header style={{"padding": "16px 16px 8px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
        <span style={{"width": "56px", "height": "56px", "borderRadius": "50%", "background": "#B2A1FF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "22px", "fontWeight": "700"} as CSSProperties}>
          A
        </span>
        <div>
          <h1 className="h1" style={{"fontSize": "26px"} as CSSProperties}>
            Adaeze
          </h1>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            +234 803 123 4567
          </p>
        </div>
      </header>
      <div style={{"padding": "8px 16px 0", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <StorageMeter used={1.8} total={5} />
        <div className="card" style={{"padding": "0 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Orders
            </span>
            <Link href="/orders" style={{"fontWeight": "700"} as CSSProperties}>
              3
            </Link>
          </div>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Log-in methods
            </span>
            <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
              Phone · Google
            </span>
          </div>
          <div className="row" style={{"padding": "14px 0"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Addresses
            </span>
            <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
              1 saved
            </span>
          </div>
        </div>
        <div className="card" style={{"padding": "0 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              WhatsApp updates
            </span>
            <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"WhatsApp updates"} />
          </div>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              Email updates
            </span>
            <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Email updates"} />
          </div>
          <div className="row" style={{"padding": "14px 0"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              {"Tips & offers"}
            </span>
            <span className="toggle" role={"switch"} aria-checked={"false"} aria-label={"Marketing"} />
          </div>
        </div>
        <div className="card" style={{"padding": "0 16px"} as CSSProperties}>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              <Link href="/delivery">
                Delivery information
              </Link>
            </span>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M9 6l6 6-6 6"} />
            </svg>
          </div>
          <div className="row" style={{"padding": "14px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              <Link href="/returns">
                {"Returns & reprints"}
              </Link>
            </span>
            <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M9 6l6 6-6 6"} />
            </svg>
          </div>
          <div className="row" style={{"padding": "14px 0"} as CSSProperties}>
            <span style={{"fontWeight": "600"} as CSSProperties}>
              <a href="#" data-todo style={{"color": "#C0281C"} as CSSProperties}>
                Delete account
              </a>
            </span>
          </div>
        </div>
      </div>
    </AppScreen>
  );
}
