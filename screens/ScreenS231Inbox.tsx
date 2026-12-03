import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";
import { StatusChip } from "@/components/ds";

// Design: S2-31 Notifications
export default function ScreenS231Inbox() {
  return (
    <AppScreen className="s-s2-31" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Notifications
          </p>
        </div>
        <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700"} as CSSProperties}>
          Mark all read
        </a>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column"} as CSSProperties}>
        <Link href="/order/status" style={{"display": "flex", "gap": "12px", "padding": "14px 0", "borderBottom": "1px solid #D9DDD6", "textDecoration": "none", "alignItems": "flex-start"} as CSSProperties}>
          <span style={{"width": "10px", "height": "10px", "marginTop": "6px", "borderRadius": "50%", "background": "#FF7833", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div className="row">
              <StatusChip tone={"sun"}>
                Printing
              </StatusChip>
              <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                2h ago
              </span>
            </div>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#000", "fontWeight": "700"} as CSSProperties}>
              {"Your book “Ada & Emeka” is being printed."}
            </p>
          </div>
        </Link>
        <Link href="/albums/invite" style={{"display": "flex", "gap": "12px", "padding": "14px 0", "borderBottom": "1px solid #D9DDD6", "textDecoration": "none", "alignItems": "flex-start"} as CSSProperties}>
          <span style={{"width": "10px", "height": "10px", "marginTop": "6px", "borderRadius": "50%", "background": "#FF7833", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div className="row">
              <StatusChip tone={"lavender"}>
                Album
              </StatusChip>
              <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                Yesterday
              </span>
            </div>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#000", "fontWeight": "700"} as CSSProperties}>
              Mama Nkechi added 12 photos to the wedding album.
            </p>
          </div>
        </Link>
        <Link href="/recap" style={{"display": "flex", "gap": "12px", "padding": "14px 0", "borderBottom": "1px solid #D9DDD6", "textDecoration": "none", "alignItems": "flex-start"} as CSSProperties}>
          <span style={{"width": "10px", "height": "10px", "marginTop": "6px", "borderRadius": "50%", "background": "transparent", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div className="row">
              <StatusChip tone={"lime"}>
                Recap
              </StatusChip>
              <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                1 Mar
              </span>
            </div>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#000"} as CSSProperties}>
              Your February recap is ready to watch.
            </p>
          </div>
        </Link>
        <Link href="/orders" style={{"display": "flex", "gap": "12px", "padding": "14px 0", "borderBottom": "1px solid #D9DDD6", "textDecoration": "none", "alignItems": "flex-start"} as CSSProperties}>
          <span style={{"width": "10px", "height": "10px", "marginTop": "6px", "borderRadius": "50%", "background": "transparent", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div className="row">
              <StatusChip tone={"good"}>
                Delivered
              </StatusChip>
              <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                20 Feb
              </span>
            </div>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#000"} as CSSProperties}>
              “Graduation 2026” was delivered to Lagos.
            </p>
          </div>
        </Link>
        <Link href="/account" style={{"display": "flex", "gap": "12px", "padding": "14px 0", "borderBottom": "1px solid #D9DDD6", "textDecoration": "none", "alignItems": "flex-start"} as CSSProperties}>
          <span style={{"width": "10px", "height": "10px", "marginTop": "6px", "borderRadius": "50%", "background": "transparent", "flex": "none"} as CSSProperties} />
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"} as CSSProperties}>
            <div className="row">
              <StatusChip tone={"neutral"}>
                Storage
              </StatusChip>
              <span className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                18 Feb
              </span>
            </div>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#000"} as CSSProperties}>
              You’ve used 80% of your free storage.
            </p>
          </div>
        </Link>
      </div>
      <p className="mono" style={{"padding": "16px", "margin": "0", "color": "#5B6767"} as CSSProperties}>
        The same updates also go to WhatsApp and email
      </p>
    </AppScreen>
  );
}
