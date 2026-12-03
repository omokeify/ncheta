import type { Metadata } from "next";
import Screen from "@/screens/ScreenA02Dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function Page() {
  return <Screen />;
}
