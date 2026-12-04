import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { myOrder, one, type Query } from "@/lib/server/shop/pages";
import { confirmPayment, testPayments } from "@/lib/server/shop/paystack";
import { zones } from "@/lib/server/shop/settings";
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
  return <Screen order={order} days={zone?.days ?? ""} receipt={!testPayments} />;
}
