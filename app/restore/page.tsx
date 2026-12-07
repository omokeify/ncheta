import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG27Restore";

export const metadata: Metadata = { title: "Restore old photo" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
