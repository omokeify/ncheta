import type { Metadata } from "next";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import { requireUser } from "@/lib/server/data";
import { prices } from "@/lib/server/shop/settings";
import Screen from "@/screens/ScreenS211SizeCover";

export const metadata: Metadata = { title: "Size & cover" };

export default async function Page() {
  await requireUser();
  return (
    <>
      <PhoneStyles />
      {/* A book can still be made if prices can't be read. */}
      <Screen prices={await prices().catch(() => ({}))} />
    </>
  );
}
