import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Screen from "@/screens/ScreenS202Code";
import { data } from "@/lib/server/data";
import { pendingSignIn } from "@/lib/server/pending";

export const metadata: Metadata = { title: "Enter code" };

export default async function Page() {
  const pending = await pendingSignIn();
  if (!pending) redirect("/signin");
  // devCode is only ever set in local mode, where nothing is really sent.
  const devCode = await data().peekCode(pending.target);
  return <Screen to={pending.target.value} channel={pending.channel} devCode={devCode} />;
}
