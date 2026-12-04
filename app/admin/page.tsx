import type { Metadata } from "next";
import { can } from "@/lib/shop";
import { one, type Query } from "@/lib/server/shop/pages";
import { orderSummary, waitlist } from "@/lib/server/shop/reports";
import { sales } from "@/lib/server/shop/sales";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA02Dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff();
  const signups = can(staff.role, "customers") ? await waitlist() : null;
  const sources = new Map<string, number>();
  for (const s of signups ?? []) sources.set(s.source || "Direct", (sources.get(s.source || "Direct") ?? 0) + 1);
  return (
    <Screen
      staff={staff}
      denied={!!(await one(searchParams, "denied"))}
      orders={can(staff.role, "orders.view") ? await orderSummary() : null}
      sales={can(staff.role, "pricing") ? await sales() : null}
      waitlist={signups ? { total: signups.length, sources: [...sources].sort((a, b) => b[1] - a[1]).slice(0, 8) } : null}
    />
  );
}
