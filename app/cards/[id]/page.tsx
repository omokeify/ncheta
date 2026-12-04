import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Builder } from "@/components/cards/Builder";
import { cardLibrary, missingCopies, myCard } from "@/lib/server/cards";
import { requireUser } from "@/lib/server/data";
import "@/components/cards/cards.css";

export const metadata: Metadata = { title: "Memory Card" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const card = await myCard(user.id, (await params).id);
  if (!card) notFound();
  const library = await cardLibrary(user.id);
  return <Builder card={card} library={library} missing={await missingCopies(card, library)} />;
}
