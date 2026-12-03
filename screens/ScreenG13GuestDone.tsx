import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-13 Guest done
export default function ScreenG13GuestDone() {
  return (
    <AppScreen className="s-g-13" background="#243838">
      <div style={{"flex": "1", "padding": "24px 16px", "display": "flex", "flexDirection": "column", "gap": "16px", "color": "#FFFFFF"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <div style={{"display": "flex", "gap": "10px", "alignItems": "flex-end", "marginTop": "24px"} as CSSProperties}>
          <div className="arch" style={{"width": "110px", "height": "150px", "background": "#B2FA63", "position": "relative"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "39px", "top": "46px", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
          </div>
          <div style={{"width": "64px", "height": "90px", "background": "#B2A1FF"} as CSSProperties} />
        </div>
        <h1 style={{"margin": "0", "fontSize": "40px", "lineHeight": "40px", "fontWeight": "700", "letterSpacing": "-0.035em", "color": "#B2FA63"} as CSSProperties}>
          Thank you, Chinedu. 6 photos added.
        </h1>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#C3CCC6"} as CSSProperties}>
          {"Ada & Emeka will see them in their album. You can come back with this link to add more tonight."}
        </p>
      </div>
      <div style={{"background": "#FFFFFF", "borderRadius": "20px 20px 0 0", "padding": "20px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <h2 className="h2">
          Have a big day coming?
        </h2>
        <p className="p">
          Make your own book with Ncheta.
        </p>
        <Link className="cta" href="/">
          See how Ncheta works
        </Link>
        <Link href="/events/upload" style={{"textAlign": "center", "fontWeight": "700", "padding": "6px"} as CSSProperties}>
          Add more photos
        </Link>
      </div>
    </AppScreen>
  );
}
