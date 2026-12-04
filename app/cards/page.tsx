import type { Metadata } from "next";
import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { CardArt } from "@/components/cards/CardArt";
import { startCard } from "@/app/actions/cards";
import { TEMPLATES, cardMedia, templateOf, type Card } from "@/lib/cards";
import { myCards, slides } from "@/lib/server/cards";
import { currentUser } from "@/lib/server/data";
import "@/components/cards/cards.css";

export const metadata: Metadata = { title: "Memory Cards" };

async function face(card: Card) {
  const all = await slides(card);
  const photo = all.find((s) => s.kind === "image" || s.poster);
  return { card, count: all.length, src: photo ? (photo.poster ?? cardMedia(card.code, photo.id)) : null };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ problem?: string }> }) {
  const user = await currentUser();
  const mine = user ? await Promise.all((await myCards(user.id)).map(face)) : [];
  const { problem } = await searchParams;

  return (
    <AppScreen className="cards-page" background="#FFFFFF" nav="Cards">
      <header className="cards-head">
        <h1 className="h1">Memory Cards</h1>
        <p className="p">A card made of photos, short videos and your voice. Send it as a QR code or a link.</p>
        {problem ? (
          <p className="form-error" role="alert">
            {problem.slice(0, 200)}
          </p>
        ) : null}
      </header>

      {mine.length ? (
        <section className="cards-section">
          <h2 className="mono">Your cards</h2>
          <ul className="cards-grid ag2">
            {mine.map(({ card, count, src }) => (
              <li key={card.code}>
                <Link href={`/cards/${card.code}`}>
                  <CardArt template={templateOf(card.template)} src={src} />
                  <b>{card.title}</b>
                  <span className="mono">
                    {count === 1 ? "1 item" : `${count} items`}
                    {card.voice ? " · voice" : ""}
                    {card.on ? "" : " · link off"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="cards-section">
        <h2 className="mono">{mine.length ? "Start another" : "Choose a template"}</h2>
        <ul className="cards-grid ag2">
          {Object.entries(TEMPLATES).map(([id, template]) => {
            const inside = (
              <>
                <CardArt template={template} />
                <b>{template.name}</b>
                <span className="mono">{user ? "Use this card" : "Log in to use"}</span>
              </>
            );
            return (
              <li key={id}>
                {user ? (
                  <form action={startCard}>
                    <input type="hidden" name="template" value={id} />
                    <button type="submit">{inside}</button>
                  </form>
                ) : (
                  // A plain link: it sets a cookie, so it must not be fetched ahead of a click.
                  <a href="/auth/return?to=/cards">{inside}</a>
                )}
              </li>
            );
          })}
          <li className="cards-soon">
            <span className="cards-art">
              <span className="mono">More soon</span>
              <strong>Wedding, thank you, new month and more</strong>
            </span>
            <b>Coming soon</b>
          </li>
        </ul>
        <p className="p">
          Want to see one first? <Link href="/c/demo">Open a sample card</Link>.
        </p>
      </section>
    </AppScreen>
  );
}
