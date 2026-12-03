import type { Metadata } from "next";
import Screen from "@/screens/ScreenS221OrderStatus";

export const metadata: Metadata = { title: "Order status" };

export default function Page() {
  return <Screen />;
}
