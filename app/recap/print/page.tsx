import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG07RecapPrint";

export const metadata: Metadata = { title: "Recap · print your year" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
