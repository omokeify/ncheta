import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG23AutoClean";

export const metadata: Metadata = { title: "Auto-clean" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
