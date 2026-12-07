import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listTeamTemplates } from "@/lib/server/shop/templates";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenA07TemplateEdit";

export const metadata: Metadata = { title: "Template" };

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const staff = await requireStaff("pricing");
  const { id } = await searchParams;
  const found = id ? (await listTeamTemplates()).find((t) => t.id === id) : undefined;
  if (id && !found) notFound();
  return <Screen staff={staff} id={found?.id} template={found?.template} />;
}
