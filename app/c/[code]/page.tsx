import type { Metadata } from "next";
import Link from "next/link";
import { Viewer } from "@/components/cards/Viewer";
import { cardMedia } from "@/lib/cards";
import { cardByCode, slides } from "@/lib/server/cards";
import "@/components/cards/cards.css";

// A card is private to the people sent its link.
export const metadata: Metadata = { title: "A Memory Card", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const card = await cardByCode((await params).code);
  if (!card?.on) {
    return (
      <main className="card-gone">
        <h1>This card isn’t available</h1>
        <p>The link may have been turned off, or part of it is missing. Ask the person who sent it.</p>
        <Link className="ctal" href="/">
          About Ncheta
        </Link>
      </main>
    );
  }
  return (
    <Viewer
      template={card.template}
      to={card.to}
      from={card.from}
      message={card.message}
      slides={await slides(card)}
      voice={card.voice ? cardMedia(card.code, card.voice.key) : null}
    />
  );
}
