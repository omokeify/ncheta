import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { myOrder, one, type Query } from "@/lib/server/shop/pages";
import { confirmPayment, testPayments } from "@/lib/server/shop/paystack";
import { zones } from "@/lib/server/shop/settings";
import { currentUser } from "@/lib/server/data";
import { prefs } from "@/lib/server/shop/prefs";
import { whatsappReady } from "@/lib/server/whatsapp";
import Screen from "@/screens/ScreenS220OrderConfirmed";

export const metadata: Metadata = { title: "Order confirmed" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  let order = await myOrder(searchParams);
  const reference = await one(searchParams, "reference");
  // Never trust the address bar: ask Paystack, and only for this order's own payment.
  if (order.status === "pending_payment" && reference.startsWith(`${order.id}.`)) {
    await confirmPayment(reference).catch((error) => console.error("[ncheta]", error));
    order = await myOrder(searchParams);
  }
  if (order.status === "pending_payment") redirect(`/order/failed?order=${order.id}`);
  if (order.status !== "paid") redirect(`/order/status?order=${order.id}`);
  const zone = (await zones()).find((z) => z.name === order.zone);
  const [user, wants] = [await currentUser(), await prefs(order.ownerId)];
  const whatsapp = whatsappReady ? { on: wants.whatsapp, phone: user?.phone ?? wants.whatsappPhone } : null;
  return <Screen order={order} days={zone?.days ?? ""} receipt={!testPayments} whatsapp={whatsapp} />;
}
