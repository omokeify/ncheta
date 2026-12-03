import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";
import { StatusChip } from "@/components/ds";

// Design: A-04 Order detail
export default function ScreenA04OrderDetail() {
  return (
    <div className="s-a-04 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Orders" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Order NC-4821
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn2" href="#" data-todo>
                Notify customer
              </a>
              <a className="btn" href="#" data-todo>
                Mark as shipped
              </a>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "16px", "flexWrap": "wrap"} as CSSProperties}>
            <div className="kpi" style={{"flex": "2 1 480px", "gap": "14px"} as CSSProperties}>
              <div className="row">
                <h2 className="h2">
                  {"Ada & Emeka · 2 copies"}
                </h2>
                <StatusChip tone={"sun"} dot={true}>
                  Printing
                </StatusChip>
              </div>
              <table className="tbl">
                <tbody>
                  <tr>
                    <th>
                      Item
                    </th>
                    <th>
                      Detail
                    </th>
                  </tr>
                  <tr>
                    <td>
                      Format
                    </td>
                    <td>
                      Medium landscape · Hardcover · 40 pages
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Design version
                    </td>
                    <td style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
                      v2 · locked 14 Feb 10:41
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Book ID
                    </td>
                    <td style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
                      NC-7K2M-Q9XD
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Print files
                    </td>
                    <td>
                      <a href="#" data-todo style={{"fontWeight": "700"} as CSSProperties}>
                        cover.pdf
                      </a>
                      {" · "}
                      <a href="#" data-todo style={{"fontWeight": "700"} as CSSProperties}>
                        pages.pdf
                      </a>
                      {" · "}
                      <a href="#" data-todo>
                        resend to printer
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Total paid
                    </td>
                    <td style={{"fontFamily": "Space Mono, monospace"} as CSSProperties}>
                      ₦[total]
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="kpi" style={{"flex": "1 1 300px", "gap": "14px"} as CSSProperties}>
              <h2 className="h2">
                Customer
              </h2>
              <p style={{"margin": "0"} as CSSProperties}>
                Adaeze Okafor
                <br />
                <span className="p" style={{"fontSize": "14px"} as CSSProperties}>
                  0803 123 4567 · adaeze@example.com
                  <br />
                  12 Ogui Road, Enugu
                </span>
              </p>
              <h2 className="h2">
                Timeline
              </h2>
              <div style={{"borderLeft": "2px solid #243838", "padding": "0 0 8px 12px"} as CSSProperties}>
                <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                  Paid
                </p>
                <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                  14 Feb 10:42 · Paystack ref PSK_[ref]
                </p>
              </div>
              <div style={{"borderLeft": "2px solid #243838", "padding": "0 0 8px 12px"} as CSSProperties}>
                <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                  Sent to print
                </p>
                <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                  14 Feb 11:05 · Enugu partner · by Chika
                </p>
              </div>
              <div style={{"borderLeft": "2px solid #243838", "padding": "0 0 8px 12px"} as CSSProperties}>
                <p style={{"margin": "0", "fontWeight": "700"} as CSSProperties}>
                  Printing
                </p>
                <p className="mono" style={{"margin": "2px 0 0", "color": "#5B6767"} as CSSProperties}>
                  Now
                </p>
              </div>
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontWeight": "600", "fontSize": "14px"} as CSSProperties}>
                Internal note
                <textarea className="inp" placeholder={"Visible to staff only"} style={{"height": "72px", "padding": "10px 12px", "resize": "none"} as CSSProperties} defaultValue={""} />
              </label>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
