import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Screen from "@/screens/ScreenS201SignIn";
import { accountsReady } from "@/lib/server/config";
import { currentUser } from "@/lib/server/data";

export const metadata: Metadata = { title: "Sign up / log in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ problem?: string }> }) {
  if (await currentUser()) redirect("/library");
  const problem = !accountsReady
    ? "Log in isn’t set up on this site yet."
    : (await searchParams).problem === "google"
      ? "Google log in isn’t available right now. Use your phone number or email."
      : undefined;
  return <Screen problem={problem} />;
}
