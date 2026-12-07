import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG21ChipIn";

export const metadata: Metadata = { title: "Family chip-in" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
