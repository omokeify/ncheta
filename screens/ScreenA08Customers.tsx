import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";
import { StatusChip } from "@/components/ds";

// Design: A-08 Waitlist & customers
export default function ScreenA08Customers() {
  return (
    <div className="s-a-08 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Waitlist & customers" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              {"Waitlist & customers"}
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn2" href="#" data-todo>
                Export CSV
              </a>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
            <input className="inp" aria-label={"Search people"} placeholder={"Search name, phone or email"} style={{"width": "320px"} as CSSProperties} />
            <span className="chip on">
              Everyone
            </span>
            <span className="chip">
              Waitlist
            </span>
            <span className="chip">
              Customers
            </span>
            <span className="chip">
              Marketing consent
            </span>
          </div>
          <div className="wrapbox">
            <table className="tbl">
              <tbody>
                <tr>
                  <th>
                    Name
                  </th>
                  <th>
                    Phone
                  </th>
                  <th>
                    Source
                  </th>
                  <th>
                    Marketing OK
                  </th>
                  <th>
                    Type
                  </th>
                  <th>
                    Joined
                  </th>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Adaeze Okafor
                  </td>
                  <td className="mono">
                    0803 123 4567
                  </td>
                  <td>
                    <span className="mono" style={{"padding": "2px 8px", "borderRadius": "999px", "background": "#F2F4EF"} as CSSProperties}>
                      ig
                    </span>
                  </td>
                  <td>
                    Yes
                  </td>
                  <td>
                    <StatusChip tone={"lime"}>
                      Customer
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    12 Jan
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Tunde Bello
                  </td>
                  <td className="mono">
                    0812 555 0199
                  </td>
                  <td>
                    <span className="mono" style={{"padding": "2px 8px", "borderRadius": "999px", "background": "#F2F4EF"} as CSSProperties}>
                      planner-ada
                    </span>
                  </td>
                  <td>
                    No
                  </td>
                  <td>
                    <StatusChip tone={"neutral"}>
                      Waitlist
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    12 Jan
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Ngozi Eze
                  </td>
                  <td className="mono">
                    0703 222 8811
                  </td>
                  <td>
                    <span className="mono" style={{"padding": "2px 8px", "borderRadius": "999px", "background": "#F2F4EF"} as CSSProperties}>
                      direct
                    </span>
                  </td>
                  <td>
                    Yes
                  </td>
                  <td>
                    <StatusChip tone={"lime"}>
                      Customer
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    12 Jan
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Kemi Ade
                  </td>
                  <td className="mono">
                    0905 888 1200
                  </td>
                  <td>
                    <span className="mono" style={{"padding": "2px 8px", "borderRadius": "999px", "background": "#F2F4EF"} as CSSProperties}>
                      whatsapp
                    </span>
                  </td>
                  <td>
                    No
                  </td>
                  <td>
                    <StatusChip tone={"neutral"}>
                      Waitlist
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    12 Jan
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
