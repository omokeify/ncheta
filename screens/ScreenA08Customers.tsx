import Link from "next/link";
import { Shell } from "@/components/admin/Shell";
import { PEOPLE_FILTERS, type PeopleFilter, type Person } from "@/lib/server/shop/reports";
import { when, type Staff } from "@/lib/shop";

const href = (path: string, show: string, q: string) => {
  const query = new URLSearchParams({ ...(show !== "everyone" ? { show } : {}), ...(q ? { q } : {}) }).toString();
  return query ? `${path}?${query}` : path;
};

type Props = { staff: Staff; show: PeopleFilter; q: string; rows: Person[]; waitlistFailed: boolean };

// Design: A-08 Waitlist & customers
export default function ScreenA08Customers({ staff, show, q, rows, waitlistFailed }: Props) {
  return (
    <Shell screen="s-a-08" active="Waitlist & customers" staff={staff} title="Waitlist & customers"
      actions={<a className="btn2" href={href("/admin/customers/export", show, q)} download>Export CSV</a>}>
      <p className="p">Only send marketing to people who agreed to it.</p>
      <div className="adm-row">
        <form className="adm-row" role="search" action="/admin/customers">
          {show !== "everyone" ? <input type="hidden" name="show" value={show} /> : null}
          <input className="inp" name="q" defaultValue={q} aria-label="Search people" placeholder="Search by name, email or phone" style={{ width: "340px", maxWidth: "100%" }} />
          <button type="submit" className="btn2">Search</button>
        </form>
        {(Object.keys(PEOPLE_FILTERS) as PeopleFilter[]).map((key) => (
          <Link key={key} href={href("/admin/customers", key, q)} className={show === key ? "chip on" : "chip"} aria-current={show === key ? "true" : undefined}>{PEOPLE_FILTERS[key]}</Link>
        ))}
      </div>
      {waitlistFailed ? <p className="form-error">The waitlist couldn’t be read just now, so only customers are listed.</p> : null}
      <div className="wrapbox">
        <table className="tbl">
          <tbody>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>Source</th><th>Marketing OK</th><th>Type</th><th>Joined</th></tr>
            {rows.slice(0, 200).map((p) => (
              <tr key={p.email}>
                <td><Link href={`/admin/customers/detail?email=${encodeURIComponent(p.email)}`} prefetch={false}>{p.name || p.email}</Link></td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>{p.source}</td>
                <td>{p.consent ? "Yes" : "No"}</td>
                <td>{p.type}</td>
                <td className="mono" style={{ color: "#5B6767" }}>{when(p.at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="p">
        {rows.length === 0 ? "Nobody matches." : rows.length > 200 ? `Showing the newest 200 of ${rows.length}. The export has them all.` : `${rows.length} ${rows.length === 1 ? "person" : "people"}.`}
      </p>
    </Shell>
  );
}
