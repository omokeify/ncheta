import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { canCancel } from "@/lib/shop";
import { myOrder, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenS235CancelOrder";

export const metadata: Metadata = { title: "Cancel order" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const order = await myOrder(searchParams);
  if (!canCancel(order.status)) redirect(`/order/status?order=${order.id}`);
  return <Screen order={order} />;
}
