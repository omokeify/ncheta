import type { Metadata } from "next";
import { addDiscount, switchDiscount } from "@/app/actions/console";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { naira } from "@/lib/shop";
import { discounts, usesOf } from "@/lib/server/shop/discounts";
import { allOrders } from "@/lib/server/shop/orders";
import { requireStaff } from "@/lib/server/shop/staff";

export const metadata: Metadata = { title: "Discount codes" };

export default async function Page() {
  const staff = await requireStaff("pricing");
  const [codes, orders] = await Promise.all([discounts(), allOrders()]);
  return (
    <Shell screen="s-a-08" active="Discount codes" staff={staff} title="Discount codes">
      <p className="p">A code takes money off the books, not off delivery. Customers type it on the review and pay page.</p>
      <div className="kpi adm-card">
        <h2 className="h2">New code</h2>
        <AdminForm action={addDiscount} className="adm-form wide" clear>
          <div className="adm-row">
            <label className="adm-field">Code<input className="inp" name="code" placeholder="LAUNCH10" maxLength={20} required /></label>
            <label className="adm-field">Takes off<select className="inp" name="kind"><option value="percent">A percentage</option><option value="amount">An amount in naira</option></select></label>
            <label className="adm-field">How much<input className="inp" name="value" inputMode="numeric" placeholder="10" required /></label>
          </div>
          <div className="adm-row">
            <label className="adm-field">Last day (optional)<input className="inp" name="until" type="date" /></label>
            <label className="adm-field">Total uses (optional)<input className="inp" name="maxUses" inputMode="numeric" placeholder="No limit" /></label>
          </div>
          <label><input type="checkbox" name="once" defaultChecked /> Each person can use it once</label>
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Create code</button>
        </AdminForm>
      </div>
      {codes.length ? (
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>Code</th><th>Takes off</th><th>Last day</th><th>Used</th><th>Given away</th><th /></tr>
              {codes.map((c) => {
                const used = usesOf(c.code, orders).filter((o) => o.status !== "pending_payment");
                return (
                  <tr key={c.code}>
                    <td className="mono-figure strong">{c.code}</td>
                    <td>{c.kind === "percent" ? `${c.value}%` : naira(c.value)}{c.oncePerPerson ? " · once each" : ""}</td>
                    <td>{c.until || "—"}</td>
                    <td>{used.length}{c.maxUses ? ` of ${c.maxUses}` : ""}</td>
                    <td>{naira(used.reduce((sum, o) => sum + (o.discount ?? 0), 0))}</td>
                    <td>
                      <AdminForm action={switchDiscount}>
                        <input type="hidden" name="code" value={c.code} />
                        <input type="hidden" name="on" value={c.on ? "no" : "yes"} />
                        <button type="submit" className="btn2">{c.on ? "Turn off" : "Turn on"}</button>
                      </AdminForm>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p className="p">No codes yet.</p>}
    </Shell>
  );
}
