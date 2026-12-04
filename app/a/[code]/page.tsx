import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Screen, { type GuestView } from "@/screens/ScreenS2508GuestAlbum";
import { currentUser } from "@/lib/server/data";
import { canAdd, join, shared } from "@/lib/server/shares";

// The link is the key to the album, so keep it out of search results and other sites' logs.
export const metadata: Metadata = { title: "Shared album", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const user = await currentUser();
  const found = await shared((await params).code);
  if (!found) notFound();
  const { share, name, photos, adding } = found;
  if (user) await join(user, share);
  const visitor: GuestView["visitor"] =
    user?.id === share.ownerId ? "owner"
    : !user ? (share.mode === "add" ? "signed-out" : "viewer")
    : canAdd(share, user.id) ? "adder" : "viewer";
  return <Screen code={share.code} name={name} owner={share.ownerName} photos={photos} adding={adding} visitor={visitor} albumId={share.albumId} />;
}
