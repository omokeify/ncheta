import type { Metadata } from "next";
import { one, type Query } from "@/lib/server/shop/pages";
import { findOrders } from "@/lib/server/shop/reports";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA03Orders";

export const metadata: Metadata = { title: "Orders" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff("orders.view");
  const [status, q] = [await one(searchParams, "status"), await one(searchParams, "q")];
  return <Screen staff={staff} orders={(await findOrders(status, q)).slice(0, 300)} status={status} q={q} />;
}
