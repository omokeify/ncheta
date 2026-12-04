import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppScreen } from "@/components/AppScreen";
import { SavedAddressForm } from "@/components/library/account-forms";
import { Header } from "@/components/shop/parts";
import { requireUser } from "@/lib/server/data";
import { address } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";

export const metadata: Metadata = { title: "Address" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const id = await one(searchParams, "id");
  const value = id ? await address(user.id, id) : null;
  if (id && !value) notFound();
  return (
    <AppScreen className="s-account" background="#FFFFFF">
      <Header back="/account/addresses" title={value ? "Edit address" : "Add an address"} />
      <SavedAddressForm value={value ?? undefined} />
    </AppScreen>
  );
}
