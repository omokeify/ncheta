import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Screen from "@/screens/ScreenS2507InviteAlbum";
import { requireUser } from "@/lib/server/data";
import { canAdd, shareFor } from "@/lib/server/shares";
import { one, type Query } from "@/lib/server/shop/pages";

export const metadata: Metadata = { title: "Invite family" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const found = await shareFor(user, await one(searchParams, "album"));
  if (!found) redirect("/library");
  const { share, album } = found;
  const members = share.members.map((m) => ({ id: m.id, name: m.name, adds: canAdd(share, m.id) }));
  return <Screen code={share.code} mode={share.mode} albumId={album.id} album={album.name} members={members} />;
}
