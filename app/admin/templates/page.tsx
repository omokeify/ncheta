import type { Metadata } from "next";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA07Templates";

export const metadata: Metadata = { title: "Templates" };

export default async function Page() {
  return <Screen staff={await requireStaff("pricing")} />;
}
