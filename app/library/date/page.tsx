import type { Metadata } from "next";
import Screen from "@/screens/ScreenS207LibraryDate";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";

export const metadata: Metadata = { title: "Library — by date" };

export default async function Page() {
  const user = await requireUser();
  const { photos, albums } = await library(user.id);
  return <Screen photos={photos} albums={albums} />;
}
