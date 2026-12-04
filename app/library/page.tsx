import type { Metadata } from "next";
import Albums from "@/screens/ScreenS206LibraryAlbums";
import Empty from "@/screens/ScreenS204LibraryEmpty";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";
import { notifications } from "@/lib/server/shop/notify";

export const metadata: Metadata = { title: "Library" };

export default async function Page() {
  const user = await requireUser();
  const { photos, albums, used } = await library(user.id);
  if (!photos.length && !albums.length) return <Empty name={user.name} />;
  // The library still opens if notifications can’t be read.
  const unread = (await notifications(user.id).catch(() => [])).filter((n) => !n.read).length;
  return <Albums photos={photos} albums={albums} used={used} unread={unread} />;
}
