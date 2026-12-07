import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG04RecapMoments";

export const metadata: Metadata = { title: "Recap · top moment" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
