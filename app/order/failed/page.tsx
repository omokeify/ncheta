import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { myOrder, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenS230PaymentFailed";

export const metadata: Metadata = { title: "Payment failed" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const order = await myOrder(searchParams);
  if (order.status !== "pending_payment") redirect(`/order/status?order=${order.id}`);
  return <Screen order={order} />;
}
