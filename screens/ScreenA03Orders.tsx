import Link from "next/link";
import { Shell } from "@/components/admin/Shell";
import { StatusChip } from "@/components/ds";
import { STATUS, when, type Order, type Staff, type Status } from "@/lib/shop";

const FILTERS: [Status | "", string][] = [
  ["", "All"], ["paid", "Paid"], ["sent_to_print", "Sent to print"], ["printing", "Printing"], ["shipped", "Shipped"],
  ["delivered", "Delivered"], ["pending_payment", "Not paid"], ["cancelled", "Cancelled"],
];

const href = (path: string, status: string, q: string) => {
  const query = new URLSearchParams({ ...(status ? { status } : {}), ...(q ? { q } : {}) }).toString();
  return query ? `${path}?${query}` : path;
};

// Design: A-03 Orders
export default function ScreenA03Orders({ staff, orders, status, q }: { staff: Staff; orders: Order[]; status: string; q: string }) {
  return (
    <Shell screen="s-a-03" active="Orders" staff={staff} title="Orders"
      actions={<a className="btn2" href={href("/admin/orders/export", status, q)} download>Export CSV</a>}>
      <div className="adm-row">
        <form className="adm-row" role="search" action="/admin/orders">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <input className="inp" name="q" defaultValue={q} aria-label="Search orders" placeholder="Search by order number or book ID" style={{ width: "340px", maxWidth: "100%" }} />
          <button type="submit" className="btn2">Search</button>
        </form>
        {FILTERS.map(([key, label]) => (
          <Link key={label} href={href("/admin/orders", key, q)} className={status === key ? "chip on" : "chip"} aria-current={status === key ? "true" : undefined}>{label}</Link>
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
      {orders.length ? null : <p className="p">No orders match.</p>}
    </Shell>
  );
}
