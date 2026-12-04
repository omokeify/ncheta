import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { canChangeAddress } from "@/lib/shop";
import { myOrder, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenS236EditAddress";

export const metadata: Metadata = { title: "Edit address" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const order = await myOrder(searchParams);
  if (!canChangeAddress(order.status)) redirect(`/order/status?order=${order.id}`);
  return <Screen order={order} />;
}
