import { AppScreen } from "@/components/AppScreen";
import { EditAddressForm } from "@/components/shop/forms";
import { Header } from "@/components/shop/parts";
import type { Order } from "@/lib/shop";

// Design: S2-36 Edit address
export default function ScreenS236EditAddress({ order }: { order: Order }) {
  return (
    <AppScreen className="s-s2-36" background="#FFFFFF">
      <Header back={`/order/status?order=${order.id}`} title="Edit address" sub={`Order ${order.id}`} />
      <EditAddressForm order={order.id} value={order.address} />
    </AppScreen>
  );
}
