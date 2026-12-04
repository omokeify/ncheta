import type { Metadata } from "next";
import { one, type Query } from "@/lib/server/shop/pages";
import { can } from "@/lib/shop";
import { printer } from "@/lib/server/shop/printer";
import { findOrders } from "@/lib/server/shop/reports";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA03Orders";

export const metadata: Metadata = { title: "Orders" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff("orders.view");
  const [status, q] = [await one(searchParams, "status"), await one(searchParams, "q")];
  const [from, to] = [await one(searchParams, "from"), await one(searchParams, "to")];
  const found = await findOrders(status, q, from, to);
  return <Screen staff={staff} orders={found.slice(0, 300)} total={found.length} status={status} q={q} from={from} to={to} printer={can(staff.role, "pricing") ? (await printer()) ?? { name: "", email: "" } : null} />;
}
