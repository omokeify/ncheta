import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG24OnThisDay";

export const metadata: Metadata = { title: "On this day & occasions" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
