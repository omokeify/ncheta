import type { Metadata } from "next";
import { TemplatesOff } from "@/components/studio/templates-off";
import { requireUser } from "@/lib/server/data";
import { hiddenTemplates } from "@/lib/server/shop/settings";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import Screen from "@/screens/ScreenS209Template";

export const metadata: Metadata = { title: "Choose a template" };

export default async function Page() {
  // Also keeps this page read on each visit, as the team switches templates on and off.
  await requireUser();
  return (
    <>
      <PhoneStyles />
      <TemplatesOff off={await hiddenTemplates().catch(() => [])}>
        <Screen />
      </TemplatesOff>
    </>
  );
}
