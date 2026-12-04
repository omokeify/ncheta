import type { Metadata } from "next";
import { supabaseConfig } from "@/lib/server/config";
import { history, prices } from "@/lib/server/shop/settings";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA05Pricing";

export const metadata: Metadata = { title: "Pricing" };

export default async function Page() {
  const staff = await requireStaff("pricing");
  const changes = await history();
  return <Screen staff={staff} prices={await prices()} changes={changes} sample={!supabaseConfig && !changes.some((c) => c.what.startsWith("Prices"))} />;
}
