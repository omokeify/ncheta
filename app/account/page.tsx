import type { Metadata } from "next";
import Screen from "@/screens/ScreenS227Account";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";
import { notifications } from "@/lib/server/shop/notify";
import { addresses, ordersFor } from "@/lib/server/shop/orders";
import { prefs } from "@/lib/server/shop/prefs";
import { whatsappReady } from "@/lib/server/whatsapp";

export const metadata: Metadata = { title: "Account" };

export default async function Page() {
  const user = await requireUser();
  const [{ used }, orders, saved, notes, wants] = await Promise.all([
    library(user.id), ordersFor(user.id), addresses(user.id), notifications(user.id), prefs(user.id),
  ]);
  return (
    <Screen
      user={user}
      used={used}
      orders={orders.length}
      addresses={saved.length}
      unread={notes.filter((n) => !n.read).length}
      email={wants.email}
      whatsapp={whatsappReady ? { on: wants.whatsapp, phone: user.phone ?? wants.whatsappPhone } : null}
    />
  );
}
