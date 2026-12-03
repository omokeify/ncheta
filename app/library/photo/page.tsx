import type { Metadata } from "next";
import Screen from "@/screens/ScreenS208Viewer";

export const metadata: Metadata = { title: "Photo viewer" };

export default function Page() {
  return <Screen />;
}
