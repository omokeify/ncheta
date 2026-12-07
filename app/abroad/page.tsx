import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG29Diaspora";

export const metadata: Metadata = { title: "Order from abroad" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
