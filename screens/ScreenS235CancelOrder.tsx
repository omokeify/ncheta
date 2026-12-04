import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { CancelForm } from "@/components/shop/forms";
import { Header, OrderChip } from "@/components/shop/parts";
import { naira, type Order } from "@/lib/shop";

// Design: S2-35 Cancel order
export default function ScreenS235CancelOrder({ order }: { order: Order }) {
  const back = `/order/status?order=${order.id}`;
  return (
    <AppScreen className="s-s2-35" background="#FFFFFF">
      <Header back={back} title={`Order ${order.id}`} sub={`${order.title} · ${order.copies} ${order.copies === 1 ? "copy" : "copies"}`} />
      <div className="shop-body">
        <OrderChip status={order.status} dot />
        <h2 className="h2">Cancel this order?</h2>
        <p className="p">
          It hasn’t gone to print yet, so you can cancel.
          {order.status === "pending_payment" ? " Nothing has been charged." : ` We’ll refund your ${naira(order.total)} to the card or account you paid with.`} Your design stays saved.
        </p>
        <p className="p small">Once an order is sent to print it can’t be cancelled.</p>
        <CancelForm order={order.id} />
        <Link className="cta2" href={back}>Keep my order</Link>
      </div>
    </AppScreen>
  );
}
