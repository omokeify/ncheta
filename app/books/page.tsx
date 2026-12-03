import type { Metadata } from "next";
import Screen from "@/screens/ScreenS224MyBooks";

export const metadata: Metadata = { title: "My books" };

export default function Page() {
  return <Screen />;
}
