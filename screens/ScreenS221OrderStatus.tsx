import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { RetryForm } from "@/components/shop/forms";
import { Header, OrderChip, WhatsAppHelp } from "@/components/shop/parts";
import { STATUS, STEPS, canCancel, canChangeAddress, naira, when, type Order } from "@/lib/shop";

function Timeline({ order }: { order: Order }) {
  const at = order.status === "delivered" ? STEPS.length : STEPS.indexOf(order.status);
  return (
    <ol className="timeline">
      {STEPS.map((step, i) => {
        const state = i < at ? "done" : i === at ? "now" : "todo";
        const time = order.events.find((e) => e.status === step)?.at;
        return (
          <li key={step} className={state} aria-current={state === "now" ? "step" : undefined}>
            <i aria-hidden="true" />
            <div>
              <b>{STATUS[step].label}</b>
              {state === "now" && step === "printing" ? <span className="mono">In progress at our printing partner</span> : null}
              {time && !(state === "now" && step === "printing") ? <span className="mono">{when(time)}</span> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// Design: S2-21 Order status
export default function ScreenS221OrderStatus({ order }: { order: Order }) {
  const unpaid = order.status === "pending_payment";
  const cancelled = order.status === "cancelled";
  return (
    <AppScreen className="s-s2-21" background="#FFFFFF">
      <Header back="/orders" title={`Order ${order.id}`} sub={`${order.title} · ${order.copies} ${order.copies === 1 ? "copy" : "copies"}`} />
      <div className="shop-body">
        <OrderChip status={order.status} dot />
        {unpaid ? (
          <>
            <p className="p">We haven’t received a payment for this order. If your bank shows a debit, don’t pay again; this page updates when the money is confirmed.</p>
            <RetryForm order={order.id} current={order.method} />
          </>
        ) : null}
        {cancelled ? <p className="p">This order was cancelled.{order.refundDue ? " Your payment will be refunded." : " Nothing was charged."}</p> : null}
        {!unpaid && !cancelled ? <Timeline order={order} /> : null}
        <div className="card shop-list">
          <div className="row"><span className="p">Delivering to</span><b>{order.address.label}, {order.address.state}</b></div>
          <div className="row"><span className="p">{unpaid || cancelled ? "Total" : "Total paid"}</span><span className="money">{naira(order.total)}</span></div>
          {order.courier ? <div className="row"><span className="p">Courier</span><b>{order.courier}</b></div> : null}
          {order.tracking ? <div className="row"><span className="p">Tracking number</span><span className="mono-figure">{order.tracking}</span></div> : null}
          <div className="row"><span className="p">Book ID</span><span className="mono-figure">{order.bookCode}</span></div>
        </div>
        {canChangeAddress(order.status) ? <Link className="text-button" href={`/order/address?order=${order.id}`}>Change address</Link> : null}
        {canCancel(order.status) ? <Link className="text-button danger" href={`/order/cancel?order=${order.id}`}>Cancel order</Link> : null}
        <WhatsAppHelp about={`Hello Ncheta, about order ${order.id}`} />
      </div>
    </AppScreen>
  );
}
