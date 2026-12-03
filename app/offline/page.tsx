import type { Metadata } from "next";
import Screen from "@/screens/ScreenS232Offline";

export const metadata: Metadata = { title: "Offline" };

export default function Page() {
  return <Screen />;
}
