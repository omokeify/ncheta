import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import { ordersFor } from "@/lib/server/shop/orders";
import Screen from "@/screens/ScreenS226Orders";

export const metadata: Metadata = { title: "Orders" };

export default async function Page() {
  const user = await requireUser();
  return <Screen orders={await ordersFor(user.id)} />;
}
