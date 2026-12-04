import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import { notifications } from "@/lib/server/shop/notify";
import Screen from "@/screens/ScreenS231Inbox";

export const metadata: Metadata = { title: "Notifications" };

export default async function Page() {
  const user = await requireUser();
  return <Screen notes={await notifications(user.id)} />;
}
