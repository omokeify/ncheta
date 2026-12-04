import { Shell } from "@/components/admin/Shell";
import { when, type Staff } from "@/lib/shop";

export type Person = { name: string; email: string; phone: string; consent: boolean; at: string; source: string };

function People({ title, rows, empty, list }: { title: string; rows: Person[]; empty: string; list: "waitlist" | "customers" }) {
  return (
    <div className="kpi">
      <div className="row">
        <h2 className="h2">{title} · {rows.length}</h2>
        <a className="btn2" href={`/admin/customers/export?list=${list}`} download>Export CSV</a>
      </div>
      {rows.length ? (
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Marketing</th>{list === "waitlist" ? <th>Source</th> : null}<th>{list === "waitlist" ? "Joined" : "Last order"}</th></tr>
              {rows.slice(0, 200).map((p, i) => (
                <tr key={i}>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                  <td>{p.consent ? "Agreed" : "No"}</td>
                  {list === "waitlist" ? <td>{p.source}</td> : null}
                  <td className="mono" style={{ color: "#5B6767" }}>{when(p.at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="p">{empty}</p>}
      {rows.length > 200 ? <p className="p">Showing the newest 200. The export has them all.</p> : null}
    </div>
  );
}

// Design: A-08 Waitlist & customers
export default function ScreenA08Customers({ staff, waitlist, customers }: { staff: Staff; waitlist: Person[] | null; customers: Person[] }) {
  return (
    <Shell screen="s-a-08" active="Waitlist & customers" staff={staff} title="Waitlist & customers">
      <p className="p">Only send marketing to people who agreed to it.</p>
      {waitlist ? <People title="Waitlist" rows={waitlist} empty="No sign-ups yet." list="waitlist" /> : <p className="form-error">The waitlist couldn’t be read just now.</p>}
      <People title="Customers who have ordered" rows={customers} empty="No orders yet." list="customers" />
    </Shell>
  );
}
