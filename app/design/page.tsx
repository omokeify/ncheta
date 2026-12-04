import type { Metadata } from "next";
import { DesktopRedirect } from "@/components/DesktopRedirect";
import Screen from "@/screens/ScreenS212Designer";

export const metadata: Metadata = { title: "Designer" };

export default function Page() {
  return (
    <>
      <DesktopRedirect to="/studio" />
      <Screen />
    </>
  );
}
