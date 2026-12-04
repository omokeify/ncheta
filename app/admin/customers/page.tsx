import type { Metadata } from "next";
import { customers, waitlist } from "@/lib/server/shop/reports";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA08Customers";

export const metadata: Metadata = { title: "Waitlist and customers" };

export default async function Page() {
  const staff = await requireStaff("customers");
  const signups = await waitlist();
  return (
    <Screen
      staff={staff}
      waitlist={signups?.map((s) => ({ name: s.name, email: s.email, phone: s.phone, consent: s.marketingConsent, at: s.joinedAt, source: s.source || "Direct" })) ?? null}
      customers={(await customers()).map((c) => ({ name: c.name, email: c.email, phone: c.phone, consent: c.marketingConsent, at: c.lastOrderAt, source: "" }))}
    />
  );
}
