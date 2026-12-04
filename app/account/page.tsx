import type { Metadata } from "next";
import Screen from "@/screens/ScreenS227Account";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";

export const metadata: Metadata = { title: "Account" };

export default async function Page() {
  const user = await requireUser();
  const { used } = await library(user.id);
  return <Screen user={user} used={used} />;
}
