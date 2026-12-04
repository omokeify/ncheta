import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Viewer } from "@/components/cards/Viewer";
import { cardMedia } from "@/lib/cards";
import { myCard, slides } from "@/lib/server/cards";
import { requireUser } from "@/lib/server/data";
import "@/components/cards/cards.css";

export const metadata: Metadata = { title: "Preview card" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const card = await myCard(user.id, (await params).id);
  if (!card) notFound();
  return (
    <Viewer
      template={card.template}
      to={card.to}
      from={card.from}
      message={card.message}
      slides={await slides(card)}
      voice={card.voice ? cardMedia(card.code, card.voice.key) : null}
      preview={card.code}
    />
  );
}
