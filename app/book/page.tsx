import type { Metadata } from "next";
import Screen from "@/screens/ScreenS223PublicBook";

export const metadata: Metadata = { title: "Public book page" };

export default function Page() {
  return <Screen />;
}
