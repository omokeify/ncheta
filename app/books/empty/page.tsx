import type { Metadata } from "next";
import { requireUser } from "@/lib/server/data";
import Screen from "@/screens/ScreenS234MyBooksEmpty";

export const metadata: Metadata = { title: "My books" };

export default async function Page() {
  await requireUser();
  return <Screen />;
}
