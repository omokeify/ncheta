import { AppScreen } from "@/components/AppScreen";
import { DeliveryForm } from "@/components/shop/forms";
import { Header, Steps } from "@/components/shop/parts";
import type { Address, Zone } from "@/lib/shop";

// Design: S2-18 Delivery
export default function ScreenS218Delivery({ bookId, saved, zones, selected }: { bookId: string; saved: Address[]; zones: Zone[]; selected?: string }) {
  return (
    <AppScreen className="s-s2-18" background="#FFFFFF">
      <Header back={`/order?book=${encodeURIComponent(bookId)}`} title="Delivery" sub="2 of 3 · Address" />
      <Steps at={2} />
      <DeliveryForm saved={saved} zones={zones} selected={selected} />
    </AppScreen>
  );
}
