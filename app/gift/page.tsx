import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG25GiftBook";

export const metadata: Metadata = { title: "Send as a gift" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
