import type { Metadata } from "next";
import { myOrder, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenS221OrderStatus";

export const metadata: Metadata = { title: "Order status" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const order = await myOrder(searchParams);
  return <Screen order={order} />;
}
