import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG30LanguageData";

export const metadata: Metadata = { title: "Language & data saver" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
