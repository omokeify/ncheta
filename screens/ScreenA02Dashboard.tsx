import Link from "next/link";
import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";

// Design: A-02 Dashboard
export default function ScreenA02Dashboard() {
  return (
    <div className="s-a-02 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Dashboard" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Today
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <span className="mono" style={{"color": "#3D4A4A", "alignSelf": "center"} as CSSProperties}>
                Sample data
              </span>
            </div>
          </div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(5, minmax(0, 1fr))", "gap": "12px"} as CSSProperties}>
            <div className="kpi" style={{"background": "#FFFFFF"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                Orders today
              </p>
              <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
                12
              </p>
            </div>
            <div className="kpi" style={{"background": "#FFD3BC"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                Waiting to send to print
              </p>
              <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
                4
              </p>
            </div>
            <div className="kpi" style={{"background": "#FBDAD6"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                Failed payments
              </p>
              <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
                2
              </p>
            </div>
            <div className="kpi" style={{"background": "#FFE6D4"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                Stuck over 2 days
              </p>
              <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
                1
              </p>
            </div>
            <div className="kpi" style={{"background": "#E5FDCB"} as CSSProperties}>
              <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                Waitlist total
              </p>
              <p style={{"margin": "0", "fontSize": "40px", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.04em"} as CSSProperties}>
                1,284
              </p>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px", "flexWrap": "wrap"} as CSSProperties}>
            <div className="kpi" style={{"flex": "1 1 420px"} as CSSProperties}>
              <h2 className="h2">
                Needs attention
              </h2>
              <table className="tbl">
                <tbody>
                  <tr>
                    <th>
                      Order
                    </th>
                    <th>
                      Issue
                    </th>
                    <th />
                  </tr>
                  <tr>
                    <td style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
                      NC-4790
                    </td>
                    <td>
                      In “Printing” for 3 days
                    </td>
                    <td>
                      <Link href="/admin/orders/detail" style={{"fontWeight": "700"} as CSSProperties}>
                        Open
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
                      NC-4822
                    </td>
                    <td>
                      Payment failed twice
                    </td>
                    <td>
                      <Link href="/admin/orders/detail" style={{"fontWeight": "700"} as CSSProperties}>
                        Open
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="kpi" style={{"flex": "1 1 420px"} as CSSProperties}>
              <h2 className="h2">
                Waitlist by source
              </h2>
              <p className="p" style={{"fontSize": "13px"} as CSSProperties}>
                Sign-ups show interest only. They are not orders.
              </p>
              <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
                <span style={{"width": "140px", "fontSize": "14px"} as CSSProperties}>
                  Instagram
                </span>
                <span style={{"height": "14px", "width": "100%", "maxWidth": "360px", "background": "#243838", "borderRadius": "3px"} as CSSProperties} />
                <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "13px"} as CSSProperties}>
                  520
                </span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
                <span style={{"width": "140px", "fontSize": "14px"} as CSSProperties}>
                  planner-ada
                </span>
                <span style={{"height": "14px", "width": "59%", "maxWidth": "360px", "background": "#243838", "borderRadius": "3px"} as CSSProperties} />
                <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "13px"} as CSSProperties}>
                  310
                </span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
                <span style={{"width": "140px", "fontSize": "14px"} as CSSProperties}>
                  Direct
                </span>
                <span style={{"height": "14px", "width": "48%", "maxWidth": "360px", "background": "#243838", "borderRadius": "3px"} as CSSProperties} />
                <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "13px"} as CSSProperties}>
                  254
                </span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "12px"} as CSSProperties}>
                <span style={{"width": "140px", "fontSize": "14px"} as CSSProperties}>
                  WhatsApp share
                </span>
                <span style={{"height": "14px", "width": "38%", "maxWidth": "360px", "background": "#243838", "borderRadius": "3px"} as CSSProperties} />
                <span style={{"fontFamily": "Space Mono, monospace", "fontSize": "13px"} as CSSProperties}>
                  200
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
