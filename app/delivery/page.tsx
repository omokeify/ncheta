import type { Metadata } from "next";
import { connection } from "next/server";
import { zones } from "@/lib/server/shop/settings";
import Screen from "@/screens/ScreenS228DeliveryInfo";

export const metadata: Metadata = { title: "Delivery information" };

export default async function Page() {
  // Zones are edited in the admin console, so read them on each visit.
  await connection();
  return <Screen zones={await zones()} />;
}
