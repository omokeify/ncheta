import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";
import type { Staff } from "@/lib/shop";

// Design: A-07 Templates
export default function ScreenA07Templates({ staff }: { staff: Staff }) {
  return (
    <div className="s-a-07 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Templates" staff={staff} />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Templates
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn" href="#" data-todo>
                Upload template
              </a>
            </div>
          </div>
          <p className="dev-note">Sample screen. Templates are still part of the app itself, so uploading and publishing here don’t work yet.</p>
          <div className="seg" style={{"width": "320px"} as CSSProperties}>
            <span className="on">
              Books
            </span>
            <span>
              Memory Cards
            </span>
          </div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "16px"} as CSSProperties}>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#FF7833", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#FFFFFF"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Wedding classic
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Book
                  </p>
                </div>
                <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Published"} />
              </div>
            </div>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#B2A1FF", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#FFFFFF"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Naming ceremony
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Book
                  </p>
                </div>
                <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Published"} />
              </div>
            </div>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#B2FA63", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#FFFFFF"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Graduation
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Book
                  </p>
                </div>
                <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Published"} />
              </div>
            </div>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#243838", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#B2FA63"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Mama at 70
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Book
                  </p>
                </div>
                <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Published"} />
              </div>
            </div>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#FF7833", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#FFFFFF"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Birthday
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Memory Card
                  </p>
                </div>
                <span className="toggle on" role={"switch"} aria-checked={"true"} aria-label={"Published"} />
              </div>
            </div>
            <div className="kpi" style={{"gap": "12px"} as CSSProperties}>
              <div style={{"aspectRatio": "4/3", "borderRadius": "8px", "background": "#B2A1FF", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box"} as CSSProperties}>
                <span className="arch" style={{"width": "40px", "height": "54px", "background": "#FFFFFF"} as CSSProperties} />
              </div>
              <div className="row">
                <div>
                  <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                    Thank you
                  </p>
                  <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                    Memory Card
                  </p>
                </div>
                <span className="toggle" role={"switch"} aria-checked={"false"} aria-label={"Published"} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
