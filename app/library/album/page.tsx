import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Screen from "@/screens/ScreenS207LibraryDate";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";

export const metadata: Metadata = { title: "Album" };

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const user = await requireUser();
  const { photos, albums } = await library(user.id);
  const { id } = await searchParams;
  const album = albums.find((a) => a.id === id);
  if (!album) redirect("/library");
  return <Screen key={album.id} album={album} albums={albums} photos={photos.filter((p) => album.photoIds.includes(p.id))} />;
}
