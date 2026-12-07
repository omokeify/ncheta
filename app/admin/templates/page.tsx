import type { Metadata } from "next";
import { hiddenTemplates } from "@/lib/server/shop/settings";
import { listTeamTemplates } from "@/lib/server/shop/templates";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA07Templates";

export const metadata: Metadata = { title: "Templates" };

export default async function Page() {
  const staff = await requireStaff("pricing");
  return <Screen staff={staff} off={await hiddenTemplates()} made={await listTeamTemplates()} />;
}
