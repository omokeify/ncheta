import type { Metadata } from "next";
import Screen from "@/screens/ScreenS203Welcome";
import { requireUser } from "@/lib/server/data";

export const metadata: Metadata = { title: "Welcome" };

export default async function Page() {
  const user = await requireUser();
  return <Screen name={user.name} marketing={user.marketingConsent} />;
}
