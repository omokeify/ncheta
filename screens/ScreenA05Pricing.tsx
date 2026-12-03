import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";

// Design: A-05 Pricing
export default function ScreenA05Pricing() {
  return (
    <div className="s-a-05 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Pricing" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Pricing
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn" href="#" data-todo>
                Save prices
              </a>
            </div>
          </div>
          <p className="p">
            Book price by size, cover and page band. Delivery is set under Delivery zones. Prices go live for new orders only.
          </p>
          <div className="wrapbox">
            <table className="tbl">
              <tbody>
                <tr>
                  <th>
                    Size
                  </th>
                  <th>
                    Cover
                  </th>
                  <th>
                    20–40 pages
                  </th>
                  <th>
                    42–60 pages
                  </th>
                  <th>
                    62–80 pages
                  </th>
                </tr>
                <tr>
                  <td>
                    Small square 20×20
                  </td>
                  <td>
                    Softcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td>
                    Small square 20×20
                  </td>
                  <td>
                    Hardcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td>
                    Medium landscape 28×21
                  </td>
                  <td>
                    Softcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td>
                    Medium landscape 28×21
                  </td>
                  <td>
                    Hardcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td>
                    Large square 30×30
                  </td>
                  <td>
                    Softcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
                <tr>
                  <td>
                    Large square 30×30
                  </td>
                  <td>
                    Hardcover
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                  <td>
                    <input className="inp" aria-label={"Price"} defaultValue={"₦[price]"} style={{"width": "110px", "fontFamily": "Space Mono, monospace"} as CSSProperties} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="kpi">
            <h2 className="h2">
              Change history
            </h2>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              14 Feb 09:10 · Ifeoma N. · Hardcover prices updated
            </p>
            <p className="mono" style={{"margin": "0", "color": "#5B6767"} as CSSProperties}>
              02 Feb 16:44 · Chika O. · Large square added
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
