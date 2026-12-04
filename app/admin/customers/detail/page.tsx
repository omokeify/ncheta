import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Shell } from "@/components/admin/Shell";
import { StatusChip } from "@/components/ds";
import { KINDS } from "@/lib/messages";
import { STATUS, can, naira, when } from "@/lib/shop";
import { broadcasts } from "@/lib/server/shop/messages";
import { notesFor } from "@/lib/server/shop/notes";
import { allOrders } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";
import { people } from "@/lib/server/shop/reports";
import { requireStaff } from "@/lib/server/shop/staff";

export const metadata: Metadata = { title: "Customer" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff();
  const seesOrders = can(staff.role, "orders.view");
  const seesPeople = can(staff.role, "customers");
  if (!seesOrders && !seesPeople) redirect("/admin?denied=1");

  const email = (await one(searchParams, "email")).trim().toLowerCase();
  const person = (await people("everyone", "")).rows.find((p) => p.email.toLowerCase() === email);
  const orders = (await allOrders()).filter((o) => o.email.toLowerCase() === email);
  // Someone who may not see orders learns nothing about people known only from one.
  if (!email || (!person && !(seesOrders && orders.length))) notFound();

  const notes = seesOrders
    ? (await Promise.all(orders.map(async (o) => (await notesFor(o.id)).map((n) => ({ ...n, order: o.id }))))).flat().sort((a, b) => b.at.localeCompare(a.at))
    : [];
  // Only messages sent to them alone; those to a whole group are listed under Messages.
  const sent = (await broadcasts()).filter((b) => b.audience === "one" && b.to === email);
  const paid = orders.filter((o) => o.status !== "pending_payment" && o.status !== "cancelled");

  return (
    <Shell screen="s-a-08" active={seesPeople ? "Waitlist & customers" : "Orders"} staff={staff} title={person?.name || orders[0]?.address.name || email}
      actions={seesPeople ? <Link className="btn2" href={`/admin/messages?to=${encodeURIComponent(email)}`}>Send a message</Link> : null}>
      <div className="kpi adm-card">
        <p className="p"><b>Email:</b> <a href={`mailto:${email}`}>{email}</a></p>
        <p className="p"><b>Phone:</b> {person?.phone || orders[0]?.address.phone || "—"}</p>
        <p className="p"><b>Type:</b> {person?.type ?? "Customer"} · <b>Agreed to marketing:</b> {person?.consent ? "Yes" : "No"}{person ? ` · since ${when(person.at)}` : ""}</p>
        {seesOrders ? <p className="p"><b>Paid orders:</b> {paid.length} · <b>Spent:</b> {naira(paid.reduce((sum, o) => sum + o.total, 0))}</p> : null}
      </div>
      {seesOrders ? (
        <>
          <h2 className="h2">Orders</h2>
          {orders.length ? (
            <div className="wrapbox">
              <table className="tbl">
                <tbody>
                  <tr><th>Order</th><th>Book</th><th>Status</th><th>Total</th><th>Placed</th></tr>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td><Link href={`/admin/orders/detail?order=${o.id}`} className="mono-figure strong">{o.id}</Link></td>
                      <td>{o.title} · ×{o.copies}</td>
                      <td><StatusChip tone={STATUS[o.status].tone}>{STATUS[o.status].label}</StatusChip>{o.refundDue ? <> <StatusChip tone="bad">Refund due</StatusChip></> : null}</td>
                      <td>{naira(o.total)}</td>
                      <td className="mono" style={{ color: "#5B6767" }}>{when(o.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="p">No orders.</p>}
          {notes.length ? (
            <div className="kpi adm-card">
              <h2 className="h2">Internal notes</h2>
              {notes.map((n) => <p key={n.order + n.at} className="p">{when(n.at)} · {n.by} · <Link href={`/admin/orders/detail?order=${n.order}`}>{n.order}</Link>: {n.text}</p>)}
            </div>
          ) : null}
        </>
      ) : null}
      {sent.length ? (
        <div className="kpi adm-card">
          <h2 className="h2">Messages to them</h2>
          {sent.map((b) => <p key={b.id} className="p">{when(b.at)} · {b.by} · {KINDS[b.kind]} · <b>{b.title}</b></p>)}
        </div>
      ) : null}
    </Shell>
  );
}
