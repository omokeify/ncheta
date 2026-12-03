import type { Metadata } from "next";
import Screen from "@/screens/ScreenS203Welcome";

export const metadata: Metadata = { title: "Welcome" };

export default function Page() {
  return <Screen />;
}
