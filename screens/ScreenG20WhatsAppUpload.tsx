import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";

// Design: G-20 Upload by WhatsApp
export default function ScreenG20WhatsAppUpload() {
  return (
    <AppScreen className="s-g-20" background="#F2F4EF">
      <header style={{"padding": "16px", "display": "flex", "gap": "12px", "alignItems": "center", "background": "#243838", "color": "#FFFFFF"} as CSSProperties}>
        <span style={{"width": "40px", "height": "40px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <Logo tone="forest" mark style={{"width": "24px", "height": "24px"}} />
        </span>
        <div>
          <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
            Ncheta
          </p>
          <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
            Business account · chat illustration
          </p>
        </div>
      </header>
      <div style={{"flex": "1", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "10px", "background": "#F2F4EF"} as CSSProperties}>
        <div className="ag2" style={{"alignSelf": "flex-end", "maxWidth": "70%", "display": "grid", "gap": "4px", "padding": "6px", "borderRadius": "12px", "background": "#E5FDCB"} as CSSProperties}>
          <div style={{"aspectRatio": "1", "background": "#FFD3BC"} as CSSProperties} />
          <div style={{"aspectRatio": "1", "background": "#B2A1FF"} as CSSProperties} />
          <div style={{"aspectRatio": "1", "background": "#243838"} as CSSProperties} />
          <div style={{"aspectRatio": "1", "background": "#FF7833", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
            +14
          </div>
        </div>
        <div style={{"alignSelf": "flex-start", "maxWidth": "80%", "padding": "12px 14px", "borderRadius": "12px", "background": "#FFFFFF", "fontSize": "15px", "lineHeight": "22px"} as CSSProperties}>
          Got them! 18 photos saved to your Ncheta library. Which album should they go in?
        </div>
        <div style={{"alignSelf": "flex-start", "display": "flex", "flexDirection": "column", "gap": "6px", "maxWidth": "80%"} as CSSProperties}>
          <span className="chip" style={{"background": "#FFFFFF"} as CSSProperties}>
            {"Ada & Emeka — Wedding"}
          </span>
          <span className="chip" style={{"background": "#FFFFFF"} as CSSProperties}>
            New album
          </span>
          <span className="chip" style={{"background": "#FFFFFF"} as CSSProperties}>
            Leave in library
          </span>
        </div>
        <div style={{"alignSelf": "flex-end", "maxWidth": "70%", "padding": "10px 14px", "borderRadius": "12px", "background": "#E5FDCB", "fontSize": "15px"} as CSSProperties}>
          Wedding
        </div>
        <div style={{"alignSelf": "flex-start", "maxWidth": "80%", "padding": "12px 14px", "borderRadius": "12px", "background": "#FFFFFF", "fontSize": "15px", "lineHeight": "22px"} as CSSProperties}>
          {"Done ✓ The wedding album now has 232 photos. "}
          <Link href="/library" style={{"fontWeight": "700"} as CSSProperties}>
            Open it
          </Link>
        </div>
      </div>
      <p className="mono" style={{"margin": "0", "padding": "12px 16px 28px", "color": "#5B6767", "textAlign": "center"} as CSSProperties}>
        Forward photos to [Ncheta WhatsApp number] · linked by phone
      </p>
    </AppScreen>
  );
}
