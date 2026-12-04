import type { Metadata } from "next";
import { requireStaff, staffList } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA09Staff";

export const metadata: Metadata = { title: "Staff and roles" };

export default async function Page() {
  const staff = await requireStaff("staff");
  const team = await staffList();
  // The first owner comes from the setting, so may not be saved in the list.
  return <Screen staff={staff} team={team.some((s) => s.email === staff.email) ? team : [{ ...staff, joined: true }, ...team]} />;
}
