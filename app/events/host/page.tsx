import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/server/data";
import { eventPhotos, myEvent } from "@/lib/server/events";
import { one, type Query } from "@/lib/server/shop/pages";
import Screen from "@/screens/ScreenG14EventHost";

export const metadata: Metadata = { title: "Your event" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const event = await myEvent((await requireUser()).id, await one(searchParams, "e"));
  if (!event) redirect("/events");
  const guests = new Set(event.uploads.filter((u) => u.done).map((u) => u.by)).size;
  return <Screen event={event} guests={guests} photos={await eventPhotos(event)} />;
}
