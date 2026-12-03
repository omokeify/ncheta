import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";

// Design: A-06 Delivery zones
export default function ScreenA06Zones() {
  return (
    <div className="s-a-06 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Delivery zones" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Delivery zones
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn2" href="#" data-todo>
                Add zone
              </a>
              <a className="btn" href="#" data-todo>
                Save
              </a>
            </div>
          </div>
          <div className="wrapbox">
            <table className="tbl">
              <tbody>
                <tr>
                  <th>
                    Zone
                  </th>
                  <th>
                    States
                  </th>
                  <th>
                    Price
                  </th>
                  <th>
                    Delivery time
                  </th>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Enugu
                  </td>
                  <td>
                    Enugu
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery days"} defaultValue={"[x–y] days"} style={{"width": "110px"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Lagos
                  </td>
                  <td>
                    Lagos
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery days"} defaultValue={"[x–y] days"} style={{"width": "110px"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Rest of the southeast
                  </td>
                  <td>
                    Anambra, Abia, Ebonyi, Imo
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery days"} defaultValue={"[x–y] days"} style={{"width": "110px"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Rest of Nigeria
                  </td>
                  <td>
                    All other states
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Delivery days"} defaultValue={"[x–y] days"} style={{"width": "110px"} as CSSProperties} />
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
