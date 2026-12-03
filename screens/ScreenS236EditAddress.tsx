import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { TextField } from "@/components/ds";

// Design: S2-36 Edit address
export default function ScreenS236EditAddress() {
  return (
    <AppScreen className="s-s2-36" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/order/delivery" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Edit address
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <TextField label={"Recipient’s full name"} value={"Adaeze Okafor"} />
        <TextField label={"Phone for the rider"} prefix={"+234"} value={"803 123 4567"} />
        <TextField label={"Street address"} value={"12 Ogui Road"} />
        <div style={{"display": "flex", "gap": "12px"} as CSSProperties}>
          <div style={{"flex": "1"} as CSSProperties}>
            <TextField label={"City"} value={"Enugu"} />
          </div>
          <label style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "15px", "fontWeight": "600"} as CSSProperties}>
            State
            <select style={{"height": "52px", "border": "1.5px solid #8A9494", "borderRadius": "8px", "padding": "0 12px", "font": "inherit", "background": "#FFFFFF"} as CSSProperties}>
              <option>
                Enugu
              </option>
              <option>
                Lagos
              </option>
              <option>
                Anambra
              </option>
            </select>
          </label>
        </div>
        <TextField label={"Landmark (optional)"} placeholder={"Opposite the filling station"} />
      </div>
      <div style={{"marginTop": "auto", "padding": "16px 16px 28px", "borderTop": "1px solid #D9DDD6", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#FFFFFF"} as CSSProperties}>
        <Link className="cta" href="/order/delivery">
          Save address
        </Link>
        <a href="#" data-todo style={{"textAlign": "center", "fontWeight": "700", "color": "#C0281C", "padding": "4px"} as CSSProperties}>
          Delete address
        </a>
      </div>
    </AppScreen>
  );
}
