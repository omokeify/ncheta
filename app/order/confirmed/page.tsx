import type { Metadata } from "next";
import Screen from "@/screens/ScreenS220OrderConfirmed";

export const metadata: Metadata = { title: "Order confirmed" };

export default function Page() {
  return <Screen />;
}
