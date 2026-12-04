import type { Metadata } from "next";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenS211SizeCover";

export const metadata: Metadata = { title: "Size & cover" };

export default async function Page() {
  await requireUser();
  return (
    <>
      <PhoneStyles />
      <Screen />
    </>
  );
}
