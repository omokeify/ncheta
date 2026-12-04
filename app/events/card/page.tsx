import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/server/data";
import { myEvent } from "@/lib/server/events";
import { one, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenG11EventCard";

export const metadata: Metadata = { title: "Event table card" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const event = await myEvent((await requireUser()).id, await one(searchParams, "e"));
  if (!event) redirect("/events");
  return <Screen code={event.code} name={event.name} date={event.date} city={event.city} />;
}
