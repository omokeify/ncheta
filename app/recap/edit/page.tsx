import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG06RecapEdit";

export const metadata: Metadata = { title: "Recap · edit" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
