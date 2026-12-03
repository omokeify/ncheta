import type { Metadata } from "next";
import Screen from "@/screens/ScreenA01Login";

export const metadata: Metadata = { title: "Staff log in" };

export default function Page() {
  return <Screen />;
}
