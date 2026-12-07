import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG05RecapMusic";

export const metadata: Metadata = { title: "Recap · music" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
