import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Screen from "@/screens/ScreenS109NotFound";

export const metadata: Metadata = { title: "Page not found" };

export default function Page() {
  // For checking the design while building; not part of the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return <Screen />;
}
