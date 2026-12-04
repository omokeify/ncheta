import type { Metadata } from "next";
import { one, type Query } from "@/lib/server/shop/pages";
import { people, peopleFilter } from "@/lib/server/shop/reports";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA08Customers";

export const metadata: Metadata = { title: "Waitlist and customers" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff("customers");
  const show = peopleFilter(await one(searchParams, "show"));
  const q = (await one(searchParams, "q")).slice(0, 100);
  return <Screen staff={staff} show={show} q={q} {...await people(show, q)} />;
}
