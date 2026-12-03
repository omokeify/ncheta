import type { Metadata } from "next";
import Screen from "@/screens/ScreenA03Orders";

export const metadata: Metadata = { title: "Orders" };

export default function Page() {
  return <Screen />;
}
