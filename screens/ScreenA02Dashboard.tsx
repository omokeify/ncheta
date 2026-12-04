import Link from "next/link";
import { Shell } from "@/components/admin/Shell";
import type { Sales } from "@/lib/server/shop/sales";
import { naira, type Staff } from "@/lib/shop";

export type Dashboard = {
  staff: Staff;
  denied: boolean;
  orders: { today: number; toPrint: number; unpaid: number; stuck: number; attention: { id: string; issue: string }[] } | null;
  waitlist: { total: number; sources: [string, number][] } | null;
  sales: Sales | null;
};

const Kpi = ({ label, value, colour, href }: { label: string; value: number; colour: string; href?: string }) => (
  <div className="kpi" style={{ background: colour }}>
    <p className="mono" style={{ margin: 0, color: "#3D4A4A" }}>{href ? <Link href={href}>{label}</Link> : label}</p>
    <p className="kpi-number">{value.toLocaleString("en-NG")}</p>
  </div>
);

const Bars = ({ title, rows, money }: { title: string; rows: [string, number][]; money?: boolean }) => {
  const most = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div className="kpi" style={{ flex: "1 1 320px" }}>
      <h2 className="h2">{title}</h2>
      {rows.length ? rows.map(([name, value]) => (
        <div className="bar" key={name}>
          <span>{name}</span>
          <i style={{ width: `${value ? Math.max(2, (value / most) * 45) : 0}%` }} />
          <span>{money ? naira(value) : value}</span>
        </div>
      )) : <p className="p">No paid orders yet.</p>}
    </div>
  );
};

// Design: A-02 Dashboard
export default function ScreenA02Dashboard({ staff, denied, orders, waitlist, sales }: Dashboard) {
  const most = waitlist?.sources[0]?.[1] ?? 1;
  return (
    <Shell screen="s-a-02" active="Dashboard" staff={staff} title="Today">
      {denied ? <p className="form-error">Your role doesn’t include that page.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "12px" }}>
        {orders ? (
          <>
            <Kpi label="Orders today" value={orders.today} colour="#FFFFFF" href="/admin/orders" />
            <Kpi label="Waiting to send to print" value={orders.toPrint} colour="#FFD3BC" href="/admin/orders?status=paid" />
            <Kpi label="Not paid" value={orders.unpaid} colour="#FBDAD6" href="/admin/orders?status=pending_payment" />
            <Kpi label="Stuck over 2 days" value={orders.stuck} colour="#FFE6D4" />
          </>
        ) : null}
        {waitlist ? <Kpi label="Waitlist total" value={waitlist.total} colour="#E5FDCB" href="/admin/customers" /> : null}
      </div>
      {sales ? (
        <>
          <h2 className="h2">Sales</h2>
          <p className="p" style={{ fontSize: "13px" }}>Paid orders, including delivery, less anything cancelled.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px" }}>
            {([["Today", sales.today], ["This month", sales.month], ["All time", sales.allTime], ["Refunds owed", sales.refundsOwed]] as const).map(([label, value]) => (
              <div className="kpi" key={label}>
                <p className="mono" style={{ margin: 0, color: "#3D4A4A" }}>{label}</p>
                <p className="kpi-number adm-money">{naira(value)}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <Bars title="Last 14 days" rows={sales.days} money />
            <Bars title="Last 6 months" rows={sales.months} money />
            <Bars title="Copies sold by format" rows={sales.formats} />
          </div>
        </>
      ) : null}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {orders ? (
          <div className="kpi" style={{ flex: "1 1 420px" }}>
            <h2 className="h2">Needs attention</h2>
            {orders.attention.length ? (
              <table className="tbl">
                <tbody>
                  <tr><th>Order</th><th>Issue</th><th /></tr>
                  {orders.attention.map((a) => (
                    <tr key={a.id + a.issue}>
                      <td className="mono-figure">{a.id}</td>
                      <td>{a.issue}</td>
                      <td><Link href={`/admin/orders/detail?order=${a.id}`} style={{ fontWeight: 700 }}>Open</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p className="p">Nothing is waiting on you.</p>}
          </div>
        ) : null}
        {waitlist ? (
          <div className="kpi" style={{ flex: "1 1 420px" }}>
            <h2 className="h2">Waitlist by source</h2>
            <p className="p" style={{ fontSize: "13px" }}>Sign-ups show interest only. They are not orders.</p>
            {waitlist.sources.map(([name, count]) => (
              <div className="bar" key={name}>
                <span>{name}</span>
                <i style={{ width: `${Math.max(2, (count / most) * 55)}%` }} />
                <span>{count}</span>
              </div>
            ))}
            {waitlist.total ? null : <p className="p">No sign-ups yet.</p>}
          </div>
        ) : null}
      </div>
    </Shell>
  );
}
