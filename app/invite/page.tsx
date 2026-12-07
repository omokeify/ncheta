import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG31Referral";

export const metadata: Metadata = { title: "Invite friends" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
