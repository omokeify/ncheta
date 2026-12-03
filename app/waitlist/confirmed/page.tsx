import type { Metadata } from "next";
import Screen from "@/screens/ScreenConfirmedMobile";

export const metadata: Metadata = { title: "You're on the list — mobile" };

export default function Page() {
  return <Screen />;
}
