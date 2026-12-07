import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG22ChipInPay";

export const metadata: Metadata = { title: "Pay my share" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
