import type { Metadata } from "next";
import Screen from "@/screens/ScreenS230PaymentFailed";

export const metadata: Metadata = { title: "Payment failed" };

export default function Page() {
  return <Screen />;
}
