import { AppScreen } from "@/components/AppScreen";
import { removeAddress } from "@/app/actions/account";
import { EditAddressForm } from "@/components/shop/forms";
import { Header } from "@/components/shop/parts";
import type { Order } from "@/lib/shop";

// Design: S2-36 Edit address
export default function ScreenS236EditAddress({ order, saved }: { order: Order; saved: boolean }) {
  return (
    <AppScreen className="s-s2-36" background="#FFFFFF">
      <Header back={`/order/status?order=${order.id}`} title="Edit address" sub={`Order ${order.id}`} />
      <EditAddressForm order={order.id} value={order.address} />
      {saved ? (
        <form action={removeAddress} className="shop-pad">
          <input type="hidden" name="id" value={order.address.id} />
          <input type="hidden" name="order" value={order.id} />
          <button type="submit" className="text-button danger">Delete address from my account</button>
          <p className="p small">This order still goes to it.</p>
        </form>
      ) : null}
    </AppScreen>
  );
}
