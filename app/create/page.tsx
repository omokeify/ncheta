import type { Metadata } from "next";
import { connection } from "next/server";
import { TemplatesOff } from "@/components/studio/templates-off";
import { hiddenTemplates } from "@/lib/server/shop/settings";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import Screen from "@/screens/ScreenS209Template";

export const metadata: Metadata = { title: "Choose a template" };

export default async function Page() {
  // The team switches templates on and off in the console, so read them on each visit.
  await connection();
  return (
    <>
      <PhoneStyles />
      <TemplatesOff off={await hiddenTemplates().catch(() => [])}>
        <Screen />
      </TemplatesOff>
    </>
  );
}
