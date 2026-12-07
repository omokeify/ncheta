import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenG20WhatsAppUpload";

export const metadata: Metadata = { title: "Upload by WhatsApp" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
