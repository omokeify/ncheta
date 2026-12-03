import type { CSSProperties } from "react";
import { AdminNav } from "@/components/AdminNav";
import { StatusChip } from "@/components/ds";

// Design: A-09 Staff & roles
export default function ScreenA09Staff() {
  return (
    <div className="s-a-09 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"display": "flex", "flexWrap": "wrap", "width": "100%", "minHeight": "900px"} as CSSProperties}>
        <AdminNav active="Staff & roles" />
        <main className="main">
          <div className="row" style={{"flexWrap": "wrap"} as CSSProperties}>
            <h1 className="h1" style={{"fontSize": "32px"} as CSSProperties}>
              {"Staff & roles"}
            </h1>
            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"} as CSSProperties}>
              <a className="btn" href="#" data-todo>
                Invite staff
              </a>
            </div>
          </div>
          <div className="wrapbox">
            <table className="tbl">
              <tbody>
                <tr>
                  <th>
                    Name
                  </th>
                  <th>
                    Email
                  </th>
                  <th>
                    Role
                  </th>
                  <th>
                    Status
                  </th>
                  <th />
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Ifeoma N.
                  </td>
                  <td>
                    ifeoma@ncheta.com
                  </td>
                  <td>
                    <select className="inp" aria-label={"Role for Ifeoma N."}>
                      <option selected>
                        Owner
                      </option>
                      <option>
                        Operations
                      </option>
                      <option>
                        Support
                      </option>
                      <option>
                        Marketing
                      </option>
                    </select>
                  </td>
                  <td>
                    <StatusChip tone={"good"}>
                      Active
                    </StatusChip>
                  </td>
                  <td>
                    <a href="#" data-todo style={{"color": "#C0281C", "fontWeight": "700"} as CSSProperties}>
                      Deactivate
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Chika O.
                  </td>
                  <td>
                    chika@ncheta.com
                  </td>
                  <td>
                    <select className="inp" aria-label={"Role for Chika O."}>
                      <option>
                        Owner
                      </option>
                      <option selected>
                        Operations
                      </option>
                      <option>
                        Support
                      </option>
                      <option>
                        Marketing
                      </option>
                    </select>
                  </td>
                  <td>
                    <StatusChip tone={"good"}>
                      Active
                    </StatusChip>
                  </td>
                  <td>
                    <a href="#" data-todo style={{"color": "#C0281C", "fontWeight": "700"} as CSSProperties}>
                      Deactivate
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Bayo A.
                  </td>
                  <td>
                    bayo@ncheta.com
                  </td>
                  <td>
                    <select className="inp" aria-label={"Role for Bayo A."}>
                      <option>
                        Owner
                      </option>
                      <option>
                        Operations
                      </option>
                      <option selected>
                        Support
                      </option>
                      <option>
                        Marketing
                      </option>
                    </select>
                  </td>
                  <td>
                    <StatusChip tone={"good"}>
                      Active
                    </StatusChip>
                  </td>
                  <td>
                    <a href="#" data-todo style={{"color": "#C0281C", "fontWeight": "700"} as CSSProperties}>
                      Deactivate
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700"} as CSSProperties}>
                    Amaka U.
                  </td>
                  <td>
                    amaka@ncheta.com
                  </td>
                  <td>
                    <select className="inp" aria-label={"Role for Amaka U."}>
                      <option>
                        Owner
                      </option>
                      <option>
                        Operations
                      </option>
                      <option>
                        Support
                      </option>
                      <option selected>
                        Marketing
                      </option>
                    </select>
                  </td>
                  <td>
                    <StatusChip tone={"neutral"}>
                      Invited
                    </StatusChip>
                  </td>
                  <td>
                    <a href="#" data-todo style={{"color": "#C0281C", "fontWeight": "700"} as CSSProperties}>
                      Deactivate
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="kpi">
            <h2 className="h2">
              What each role can do
            </h2>
            <p className="p" style={{"fontSize": "14px"} as CSSProperties}>
              <b>
                Owner:
              </b>
              {" everything, including staff and payouts. "}
              <b>
                Operations:
              </b>
              {" orders, print status, prices, zones, templates. "}
              <b>
                Support:
              </b>
              {" view orders, help customers. "}
              <b>
                Marketing:
              </b>
              {" waitlist reports and exports."}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
