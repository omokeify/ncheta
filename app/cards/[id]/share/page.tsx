import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { AppScreen } from "@/components/AppScreen";
import { ShareCard } from "@/components/cards/ShareCard";
import { Header } from "@/components/shop/parts";
import { templateOf } from "@/lib/cards";
import { myCard, slides } from "@/lib/server/cards";
import { requireUser } from "@/lib/server/data";
import "@/components/cards/cards.css";

export const metadata: Metadata = { title: "Share card" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const card = await myCard(user.id, (await params).id);
  if (!card) notFound();
  const list = await headers();
  const site = process.env.NCHETA_SITE_URL?.replace(/\/$/, "") ?? `${list.get("x-forwarded-proto") ?? "http"}://${list.get("host")}`;
  const items = await slides(card);
  return (
    <AppScreen className="cards-page" background="#FFFFFF">
      <Header back={`/cards/${card.code}`} title="Share card" />
      <ShareCard
        code={card.code}
        url={`${site}/c/${card.code}`}
        title={card.title}
        colour={templateOf(card.template).colour}
        on={card.on}
        empty={!items.length && !card.message.trim() && !card.voice}
        video={items.some((s) => s.kind === "video")}
      />
    </AppScreen>
  );
}
