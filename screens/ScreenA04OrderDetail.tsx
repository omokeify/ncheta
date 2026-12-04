import Link from "next/link";
import type { ReactNode } from "react";
import { advanceOrder, markRefunded, messageCustomer, noteOrder } from "@/app/actions/admin";
import { cancelByStaff, fixAddress, refundNow, saveShipping, sendToPrinter, undoStatus } from "@/app/actions/console";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { BookPages } from "@/components/shop/book";
import { StatusChip } from "@/components/ds";
import type { Book, Photo } from "@/components/studio/model";
import { COVERS, METHODS, SIZES, STATES, STATUS, STEPS, addressText, can, naira, nextStatus, when, type Order, type Staff } from "@/lib/shop";

export type OrderDetail = {
  staff: Staff;
  order: Order;
  locked: { book: Book; photos: Photo[]; files: { id: string; name: string }[]; lockedAt: string } | null;
  /** Written by the team, for the team. Newest first. */
  notes: { at: string; by: string; text: string }[];
  /** Whether the console can send refunds itself. */
  canRefund: boolean;
  printerEmail: string;
};

const Line = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="row"><span className="p">{label}</span><b>{children}</b></div>
);

// Design: A-04 Order detail
export default function ScreenA04OrderDetail({ staff, order, locked, notes, canRefund, printerEmail }: OrderDetail) {
  const live = order.status !== "delivered" && order.status !== "cancelled";
  const printable = order.status !== "pending_payment" && order.status !== "cancelled";
  const undoable = STEPS.indexOf(order.status) > 0;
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
          <Line label="Email"><Link href={`/admin/customers/detail?email=${encodeURIComponent(order.email)}`}>{order.email}</Link></Line>
          <Line label="Deliver to">{addressText(order.address)}</Line>
          <Line label="Zone">{order.zone}</Line>
          {order.discount ? <Line label="Discount">{order.discountCode} · −{naira(order.discount)}</Line> : null}
          <Line label="Total">{naira(order.total)} · {METHODS[order.method]}</Line>
          {order.courier || order.tracking ? <Line label="Courier">{[order.courier, order.tracking].filter(Boolean).join(" · ")}</Line> : null}
          {order.refundedAt ? <Line label="Refunded">{when(order.refundedAt)}</Line> : null}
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
          {printable ? (
            <AdminForm action={saveShipping} className="adm-form wide">
              <input type="hidden" name="order" value={order.id} />
              <div className="adm-row">
                <label className="adm-field">Courier<input className="inp" name="courier" defaultValue={order.courier ?? ""} maxLength={60} /></label>
                <label className="adm-field">Tracking number<input className="inp" name="tracking" defaultValue={order.tracking ?? ""} maxLength={60} /></label>
              </div>
              <p className="p">Save these before marking the order shipped, so they go in the customer’s message.</p>
              <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Save courier details</button>
            </AdminForm>
          ) : null}
          {order.refundDue && canRefund ? (
            <AdminForm action={refundNow} confirmText={`Send ${naira(order.total)} back through Paystack? This can’t be undone.`}>
              <input type="hidden" name="order" value={order.id} />
              <button type="submit" className="btn">Refund {naira(order.total)} through Paystack</button>
            </AdminForm>
          ) : null}
          {order.refundDue ? (
            <AdminForm action={markRefunded} confirmText="Have you sent the money back in Paystack?">
              <input type="hidden" name="order" value={order.id} />
              <button type="submit" className="btn2">I refunded it myself</button>
            </AdminForm>
          ) : null}
          <AdminForm action={messageCustomer} className="adm-form wide" clear>
            <input type="hidden" name="order" value={order.id} />
            <input className="inp" name="message" aria-label="Message to the customer" placeholder="Message to the customer" maxLength={300} />
            <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Notify customer</button>
          </AdminForm>
        </div>
      ) : null}
      {update && printable ? (
        <div className="kpi">
          <h2 className="h2">Printer</h2>
          {order.printSends?.map((s) => <Line key={s.at} label={`${when(s.at)} · ${s.by}`}>{s.how}{s.reason ? ` · ${s.reason}` : ""}</Line>)}
          <p className="p">{printerEmail ? `The job sheet goes to ${printerEmail}. It has no print files: send those yourself.` : "No printer email saved yet. Add it at the bottom of the Orders page, or record the send by hand."}</p>
          <AdminForm action={sendToPrinter} className="adm-form wide" clear>
            <input type="hidden" name="order" value={order.id} />
            {order.printSends?.length ? <input className="inp" name="reason" aria-label="Why it is being sent again" placeholder="Why it’s being sent again" maxLength={200} /> : null}
            <div className="adm-row">
              {printerEmail ? <button type="submit" className="btn2" name="how" value="email">{order.printSends?.length ? "Email job sheet again" : "Email job sheet"}</button> : null}
              <button type="submit" className="btn2" name="how" value="hand">Record as sent by hand</button>
            </div>
          </AdminForm>
        </div>
      ) : null}
      {update && (live || undoable) ? (
        <details className="kpi adm-more">
          <summary>Fix a mistake: status, address or cancel</summary>
          {undoable ? (
            <AdminForm action={undoStatus} confirmText="Move this order back one step? The customer won’t be told.">
              <input type="hidden" name="order" value={order.id} />
              <button type="submit" className="btn2">Undo “{STATUS[order.status].label}”</button>
            </AdminForm>
          ) : null}
          {live ? (
            <>
              <AdminForm action={fixAddress} className="adm-form wide">
                <input type="hidden" name="order" value={order.id} />
                <div className="adm-row">
                  <label className="adm-field">Name<input className="inp" name="name" defaultValue={order.address.name} required /></label>
                  <label className="adm-field">Phone<input className="inp" name="phone" defaultValue={order.address.phone} required /></label>
                </div>
                <div className="adm-row">
                  <label className="adm-field">Street<input className="inp" name="line" defaultValue={order.address.line} required /></label>
                  <label className="adm-field">City<input className="inp" name="city" defaultValue={order.address.city} required /></label>
                  <label className="adm-field">State<select className="inp" name="state" defaultValue={order.address.state}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
                </div>
                <label><input type="checkbox" name="keepFee" /> Keep the fee already charged, even if delivery there costs a different amount</label>
                <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Save address</button>
              </AdminForm>
              <AdminForm action={cancelByStaff} className="adm-form wide" confirmText={`Cancel ${order.id}? The customer will be told, and this can’t be undone.`}>
                <input type="hidden" name="order" value={order.id} />
                <input className="inp" name="reason" aria-label="Why the order is being cancelled" placeholder="Why is it cancelled? The customer sees this." maxLength={200} required />
                <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Cancel order</button>
              </AdminForm>
            </>
          ) : null}
        </details>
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
