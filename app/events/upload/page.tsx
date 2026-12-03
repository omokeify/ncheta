import type { Metadata } from "next";
import Screen from "@/screens/ScreenG12GuestUpload";

export const metadata: Metadata = { title: "Guest upload (no app)" };

export default function Page() {
  return <Screen />;
}
