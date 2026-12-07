import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG26EldersVoice";

export const metadata: Metadata = { title: "Elders’ voices" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
