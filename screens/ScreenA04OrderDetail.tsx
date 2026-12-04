import Link from "next/link";
import type { ReactNode } from "react";
import { advanceOrder, markRefunded, messageCustomer, noteOrder } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { BookPages } from "@/components/shop/book";
import { StatusChip } from "@/components/ds";
import type { Book, Photo } from "@/components/studio/model";
import { COVERS, METHODS, SIZES, STATUS, addressText, can, naira, nextStatus, when, type Order, type Staff } from "@/lib/shop";

export type OrderDetail = {
  staff: Staff;
  order: Order;
  locked: { book: Book; photos: Photo[]; files: { id: string; name: string }[]; lockedAt: string } | null;
  /** Written by the team, for the team. Newest first. */
  notes: { at: string; by: string; text: string }[];
};

const Line = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="row"><span className="p">{label}</span><b>{children}</b></div>
);

// Design: A-04 Order detail
export default function ScreenA04OrderDetail({ staff, order, locked, notes }: OrderDetail) {
  const next = nextStatus(order.status);
  const update = can(staff.role, "orders.update");
  return (
    <Shell screen="s-a-04" active="Orders" staff={staff} title={`Order ${order.id}`} actions={<Link className="btn2" href="/admin/orders">All orders</Link>}>
      <div className="adm-row">
        <StatusChip tone={STATUS[order.status].tone} dot>{STATUS[order.status].label}</StatusChip>
        {order.refundDue ? <StatusChip tone="bad">Refund due</StatusChip> : null}
      </div>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <div className="kpi" style={{ flex: "1 1 360px" }}>
          <h2 className="h2">Book</h2>
          <Line label="Title">{order.title} · {order.copies} {order.copies === 1 ? "copy" : "copies"}</Line>
          <Line label="Format">{SIZES[order.size]} · {COVERS[order.cover]} · {order.pages} pages</Line>
          <Line label="Design version">v{order.version}{locked ? ` · locked ${when(locked.lockedAt)}` : ""}</Line>
          <Line label="Book ID">{order.bookCode}</Line>
          <h2 className="h2">Print files</h2>
          {update && locked ? (
            <p className="p">
              <a href={`/admin/orders/print?order=${order.id}&part=cover`} target="_blank">cover.pdf</a>
              {" · "}
              <a href={`/admin/orders/print?order=${order.id}&part=pages`} target="_blank">pages.pdf</a>
              {" — each opens ready to save. Sizes await the printer’s confirmation, and colour is RGB."}
            </p>
          ) : <p className="p">Only people who fulfil orders can open the print files.</p>}
          {update && locked?.files.length ? (
            <>
              <p className="p">Original photos in this order:</p>
              <ul className="adm-photos">
                {locked.files.map((f) => <li key={f.id}><a href={`/admin/orders/photo?order=${order.id}&id=${encodeURIComponent(f.id)}`} download>{f.name}</a></li>)}
              </ul>
            </>
          ) : null}
        </div>
        <div className="kpi" style={{ flex: "1 1 360px" }}>
          <h2 className="h2">Customer</h2>
          <Line label="Name">{order.address.name}</Line>
          <Line label="Email">{order.email}</Line>
          <Line label="Deliver to">{addressText(order.address)}</Line>
          <Line label="Zone">{order.zone}</Line>
          <Line label="Total">{naira(order.total)} · {METHODS[order.method]}</Line>
          <Line label="Payment reference">{order.status === "pending_payment" ? "Not paid" : order.paymentRef || "—"}</Line>
          <h2 className="h2">History</h2>
          {order.events.map((e) => <Line key={e.status + e.at} label={STATUS[e.status].label}>{when(e.at)}</Line>)}
        </div>
      </div>
      {update ? (
        <div className="kpi">
          {next ? (
            <AdminForm action={advanceOrder} confirmText={`Mark ${order.id} as “${STATUS[next].label}”? The customer will be told.`}>
              <input type="hidden" name="order" value={order.id} />
              <input type="hidden" name="to" value={next} />
              <button type="submit" className="btn">Mark as {STATUS[next].label.toLowerCase()}</button>
            </AdminForm>
          ) : null}
          {order.refundDue ? (
            <AdminForm action={markRefunded} confirmText="Have you sent the money back in Paystack?">
              <input type="hidden" name="order" value={order.id} />
              <button type="submit" className="btn2">Refund sent</button>
            </AdminForm>
          ) : null}
          <AdminForm action={messageCustomer} className="adm-form wide" clear>
            <input type="hidden" name="order" value={order.id} />
            <input className="inp" name="message" aria-label="Message to the customer" placeholder="Message to the customer" maxLength={300} />
            <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Notify customer</button>
          </AdminForm>
        </div>
      ) : null}
      <div className="kpi">
        <h2 className="h2">Internal notes</h2>
        <p className="p" style={{ fontSize: 13 }}>Only the team can read these.</p>
        {notes.map((n) => <Line key={n.at} label={`${when(n.at)} · ${n.by}`}>{n.text}</Line>)}
        <AdminForm action={noteOrder} className="adm-form wide" clear>
          <input type="hidden" name="order" value={order.id} />
          <input className="inp" name="note" aria-label="Internal note" placeholder="Add a note" maxLength={500} />
          <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Add note</button>
        </AdminForm>
      </div>
      {locked ? (
        <div className="kpi">
          <h2 className="h2">Locked design</h2>
          <BookPages book={locked.book} photos={locked.photos} layout="strip" code={order.bookCode} />
        </div>
      ) : null}
    </Shell>
  );
}
