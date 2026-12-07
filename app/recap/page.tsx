import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG01RecapReady";

export const metadata: Metadata = { title: "Recap ready" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
