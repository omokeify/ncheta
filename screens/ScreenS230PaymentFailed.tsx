import { AppScreen } from "@/components/AppScreen";
import { RetryForm } from "@/components/shop/forms";
import { Header, WhatsAppHelp } from "@/components/shop/parts";
import type { Order } from "@/lib/shop";

// Design: S2-30 Payment failed
export default function ScreenS230PaymentFailed({ order }: { order: Order }) {
  return (
    <AppScreen className="s-s2-30" background="#FFFFFF">
      <Header back={`/order/status?order=${order.id}`} title="Payment" sub={`Order ${order.id}`} />
      <div className="shop-body">
        <span className="failed-mark" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4l9 16H3zM12 10v4.5M12 17.5v.01" /></svg>
        </span>
        <h1 className="h1">Your payment didn’t go through</h1>
        <p className="p">Your book is saved and nothing has been lost. Try again, or choose another way to pay.</p>
        <p className="p">If your bank shows a debit, don’t pay twice. Send us order {order.id} and we’ll check it with Paystack.</p>
        {order.failure ? <p className="mono">Reason from bank: {order.failure}</p> : null}
        <RetryForm order={order.id} current={order.method} />
        <WhatsAppHelp about={`Hello Ncheta, my payment for order ${order.id} failed`} />
      </div>
    </AppScreen>
  );
}
