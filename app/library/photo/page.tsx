import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Screen from "@/screens/ScreenS208Viewer";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";

export const metadata: Metadata = { title: "Photo" };

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; album?: string }> }) {
  const user = await requireUser();
  const { photos, albums } = await library(user.id);
  const { id, album: albumId } = await searchParams;
  const album = albums.find((a) => a.id === albumId);
  const list = album ? photos.filter((p) => album.photoIds.includes(p.id)) : photos;
  const index = list.findIndex((p) => p.id === id);
  if (index < 0) redirect("/library/date");

  const href = (i: number) => (list[i] ? `/library/photo?id=${list[i].id}${album ? `&album=${album.id}` : ""}` : null);
  return (
    <Screen
      key={list[index].id}
      photo={list[index]}
      albums={albums}
      closeHref={album ? `/library/album?id=${album.id}` : "/library/date"}
      previousHref={href(index - 1)}
      nextHref={href(index + 1)}
    />
  );
}
