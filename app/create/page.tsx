import type { Metadata } from "next";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import Screen from "@/screens/ScreenS209Template";

export const metadata: Metadata = { title: "Choose a template" };

export default function Page() {
  return (
    <>
      <PhoneStyles />
      <Screen />
    </>
  );
}
