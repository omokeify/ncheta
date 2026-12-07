import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG03RecapStats";

export const metadata: Metadata = { title: "Recap · numbers" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
