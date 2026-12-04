import type { Metadata } from "next";
import { supabaseConfig } from "@/lib/server/config";
import { history, zones } from "@/lib/server/shop/settings";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA06Zones";

export const metadata: Metadata = { title: "Delivery zones" };

export default async function Page() {
  const staff = await requireStaff("pricing");
  const changed = (await history()).some((c) => c.what.startsWith("Delivery"));
  return <Screen staff={staff} zones={await zones()} sample={!supabaseConfig && !changed} />;
}
