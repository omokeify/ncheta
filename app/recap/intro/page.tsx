import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG02RecapIntro";

export const metadata: Metadata = { title: "Recap · intro" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
