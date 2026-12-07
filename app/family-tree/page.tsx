import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG28FamilyTree";

export const metadata: Metadata = { title: "Family tree page" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
