import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Header, OrderChip } from "@/components/shop/parts";
import { naira, type Order } from "@/lib/shop";

// Design: S2-26 Orders
export default function ScreenS226Orders({ orders }: { orders: Order[] }) {
  return (
    <AppScreen className="s-s2-26" background="#FFFFFF">
      <Header back="/account" title="Orders" />
      <div className="shop-body">
        {orders.map((o) => (
          <Link key={o.id} className="card order-item" href={`/order/status?order=${o.id}`}>
            <span className="row">
              <span className="mono-figure strong">{o.id}</span>
              <OrderChip status={o.status} />
            </span>
            <span className="row">
              <span className="p small">{o.title} · {o.copies} {o.copies === 1 ? "copy" : "copies"}</span>
              <span className="mono-figure">{naira(o.total)}</span>
            </span>
          </Link>
        ))}
        {orders.length ? null : <p className="p">You haven’t ordered anything yet.</p>}
      </div>
    </AppScreen>
  );
}
