import Link from "next/link";
import type { CSSProperties } from "react";
import { AppScreen } from "@/components/AppScreen";

// Design: S25-07 Invite to album
export default function ScreenS2507InviteAlbum() {
  return (
    <AppScreen className="s-s25-07" background="#FFFFFF">
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
        <Link className="back" href="/library" aria-label={"Back"}>
          <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M15 5l-7 7 7 7"} />
          </svg>
        </Link>
        <div style={{"flex": "1", "minWidth": "0"} as CSSProperties}>
          <p style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Invite family
          </p>
          <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
            {"Ada & Emeka — Wedding"}
          </p>
        </div>
      </header>
      <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
        <h2 className="h2">
          People with the link can
        </h2>
        <div className="card" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              View photos
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              No account needed
            </p>
          </div>
        </div>
        <div className="card sel" style={{"padding": "12px 16px", "display": "flex", "gap": "14px", "alignItems": "center"} as CSSProperties}>
          <span className="radio on" />
          <div>
            <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
              View and add photos
            </p>
            <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
              Quick sign-up with a phone code
            </p>
          </div>
        </div>
        <Link className="cta" href="/albums/guest">
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#B2FA63"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M4 20l1.5-4A8 8 0 1 1 8 18.5z"} />
          </svg>
          Send invite on WhatsApp
        </Link>
        <a className="cta2" href="#" data-todo>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.75"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"} />
          </svg>
          Copy invite link
        </a>
        <h2 className="h2" style={{"marginTop": "8px"} as CSSProperties}>
          In this album
        </h2>
        <div className="row" style={{"padding": "6px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#FF7833", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              M
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Mama Nkechi
              </p>
              <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
                Can add photos
              </p>
            </div>
          </div>
          <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700", "color": "#C0281C"} as CSSProperties}>
            Remove
          </a>
        </div>
        <div className="row" style={{"padding": "6px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2A1FF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              U
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Uncle Emeka
              </p>
              <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
                Can view
              </p>
            </div>
          </div>
          <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700", "color": "#C0281C"} as CSSProperties}>
            Remove
          </a>
        </div>
        <div className="row" style={{"padding": "6px 0"} as CSSProperties}>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"} as CSSProperties}>
            <span style={{"width": "36px", "height": "36px", "borderRadius": "50%", "background": "#B2FA63", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"} as CSSProperties}>
              C
            </span>
            <div>
              <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                Chidi
              </p>
              <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
                Can add photos
              </p>
            </div>
          </div>
          <a href="#" data-todo style={{"fontSize": "14px", "fontWeight": "700", "color": "#C0281C"} as CSSProperties}>
            Remove
          </a>
        </div>
      </div>
    </AppScreen>
  );
}
