import type { Metadata } from "next";
import Screen from "@/screens/ScreenA04OrderDetail";

export const metadata: Metadata = { title: "Order detail" };

export default function Page() {
  return <Screen />;
}
