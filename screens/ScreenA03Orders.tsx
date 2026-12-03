import Link from "next/link";
import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";
import { StatusChip } from "@/components/ds";

// Design: A-03 Orders
export default function ScreenA03Orders() {
  return (
    <div className="s-a-03 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Orders" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              Orders
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn2" href="#" data-todo>
                Export CSV
              </a>
            </div>
          </div>
          <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
            <input className="inp" aria-label={"Search orders"} placeholder={"Search by order number or book ID"} style={{"width": "340px"} as CSSProperties} />
            <span className="chip on">
              All
            </span>
            <span className="chip">
              Paid
            </span>
            <span className="chip">
              Printing
            </span>
            <span className="chip">
              Shipped
            </span>
            <span className="chip">
              Delivered
            </span>
            <span className="chip">
              Failed
            </span>
          </div>
          <div className="wrapbox">
            <table className="tbl">
              <tbody>
                <tr>
                  <th>
                    Order
                  </th>
                  <th>
                    Customer
                  </th>
                  <th>
                    Book
                  </th>
                  <th>
                    Zone
                  </th>
                  <th>
                    Status
                  </th>
                  <th>
                    Placed
                  </th>
                </tr>
                <tr>
                  <td>
                    <Link href="/admin/orders/detail" style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
                      NC-4821
                    </Link>
                  </td>
                  <td>
                    Adaeze Okafor
                  </td>
                  <td>
                    {"Ada & Emeka · ×2"}
                  </td>
                  <td>
                    Enugu
                  </td>
                  <td>
                    <StatusChip tone={"sun"}>
                      Printing
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    14 Feb
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link href="/admin/orders/detail" style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
                      NC-4820
                    </Link>
                  </td>
                  <td>
                    Tunde Bello
                  </td>
                  <td>
                    Class of 2026 · ×1
                  </td>
                  <td>
                    Lagos
                  </td>
                  <td>
                    <StatusChip tone={"neutral"}>
                      Paid
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    14 Feb
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link href="/admin/orders/detail" style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
                      NC-4819
                    </Link>
                  </td>
                  <td>
                    Ngozi Eze
                  </td>
                  <td>
                    Mama at 70 · ×3
                  </td>
                  <td>
                    Rest of SE
                  </td>
                  <td>
                    <StatusChip tone={"lavender"}>
                      Shipped
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    14 Feb
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link href="/admin/orders/detail" style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
                      NC-4818
                    </Link>
                  </td>
                  <td>
                    Kemi Ade
                  </td>
                  <td>
                    Our family · ×1
                  </td>
                  <td>
                    Lagos
                  </td>
                  <td>
                    <StatusChip tone={"good"}>
                      Delivered
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    14 Feb
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link href="/admin/orders/detail" style={{"fontFamily": "Space Mono, monospace", "fontWeight": "700"} as CSSProperties}>
                      NC-4817
                    </Link>
                  </td>
                  <td>
                    Obi Nwosu
                  </td>
                  <td>
                    Welcome, Ifeanyi · ×2
                  </td>
                  <td>
                    Enugu
                  </td>
                  <td>
                    <StatusChip tone={"bad"}>
                      Payment failed
                    </StatusChip>
                  </td>
                  <td className="mono" style={{"color": "#5B6767"} as CSSProperties}>
                    14 Feb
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
