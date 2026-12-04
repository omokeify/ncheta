import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG10CreateEvent";

export const metadata: Metadata = { title: "New event" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
