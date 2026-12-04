import Link from "next/link";
import { setPrinter } from "@/app/actions/console";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { StatusChip } from "@/components/ds";
import { STATUS, when, type Order, type Staff, type Status } from "@/lib/shop";

const FILTERS: [Status | "", string][] = [
  ["", "All"], ["paid", "Paid"], ["sent_to_print", "Sent to print"], ["printing", "Printing"], ["shipped", "Shipped"],
  ["delivered", "Delivered"], ["pending_payment", "Not paid"], ["cancelled", "Cancelled"],
];

const href = (path: string, status: string, q: string, from: string, to: string) => {
  const query = new URLSearchParams(Object.entries({ status, q, from, to }).filter(([, v]) => v)).toString();
  return query ? `${path}?${query}` : path;
};

// Design: A-03 Orders
type Props = { staff: Staff; orders: Order[]; total: number; status: string; q: string; from: string; to: string; printer: { name: string; email: string } | null };

export default function ScreenA03Orders({ staff, orders, total, status, q, from, to, printer }: Props) {
  return (
    <Shell screen="s-a-03" active="Orders" staff={staff} title="Orders"
      actions={<a className="btn2" href={href("/admin/orders/export", status, q, from, to)} download>Export CSV</a>}>
      <div className="adm-row">
        <form className="adm-row" role="search" action="/admin/orders">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <input className="inp" name="q" defaultValue={q} aria-label="Search orders" placeholder="Order, book ID, name, email, phone or tracking" style={{ width: "340px", maxWidth: "100%" }} />
          <label className="adm-date">From<input className="inp" type="date" name="from" defaultValue={from} /></label>
          <label className="adm-date">To<input className="inp" type="date" name="to" defaultValue={to} /></label>
          <button type="submit" className="btn2">Search</button>
        </form>
        {FILTERS.map(([key, label]) => (
          <Link key={label} href={href("/admin/orders", key, q, from, to)} className={status === key ? "chip on" : "chip"} aria-current={status === key ? "true" : undefined}>{label}</Link>
        ))}
      </div>
      <div className="wrapbox">
        <table className="tbl">
          <tbody>
            <tr><th>Order</th><th>Customer</th><th>Book</th><th>Zone</th><th>Status</th><th>Placed</th></tr>
            {orders.map((o) => (
              <tr key={o.id}>
                <td><Link href={`/admin/orders/detail?order=${o.id}`} className="mono-figure strong">{o.id}</Link></td>
                <td>{o.address.name}</td>
                <td>{o.title} · ×{o.copies}</td>
                <td>{o.zone}</td>
                <td>
                  <StatusChip tone={STATUS[o.status].tone}>{STATUS[o.status].label}</StatusChip>
                  {o.refundDue ? <> <StatusChip tone="bad">Refund due</StatusChip></> : null}
                </td>
                <td className="mono" style={{ color: "#5B6767" }}>{when(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="p">
        {total === 0 ? "No orders match." : total > orders.length ? `Showing the newest ${orders.length} of ${total}. The export has them all.` : `${total} ${total === 1 ? "order" : "orders"}.`}
      </p>
      {printer ? (
        <details className="kpi adm-more">
          <summary>Printer: {printer.email || "not set"}</summary>
          <AdminForm action={setPrinter} className="adm-form wide">
            <div className="adm-row">
              <label className="adm-field">Printer’s name<input className="inp" name="name" defaultValue={printer.name} maxLength={60} /></label>
              <label className="adm-field">Printer’s email<input className="inp" name="email" type="email" defaultValue={printer.email} required /></label>
            </div>
            <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Save printer</button>
          </AdminForm>
        </details>
      ) : null}
    </Shell>
  );
}
