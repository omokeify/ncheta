import type { Metadata } from "next";
import Screen from "@/screens/ScreenG24OnThisDay";

export const metadata: Metadata = { title: "On this day & occasions" };

export default function Page() {
  return <Screen />;
}
