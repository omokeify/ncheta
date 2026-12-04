import type { Metadata } from "next";
import { dayOf } from "@/lib/library";
import { getBook, listBooks } from "@/lib/server/books";
import { requireUser } from "@/lib/server/data";
import { ordersFor } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";
import { coverOf } from "@/lib/server/shop/view";
import Screen, { type ShelfBook } from "@/screens/ScreenS224MyBooks";

export const metadata: Metadata = { title: "My books" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const [summaries, orders, tab] = [await listBooks(user.id), await ordersFor(user.id), await one(searchParams, "tab")];
  const books: ShelfBook[] = [];
  for (const summary of summaries) {
    const saved = await getBook(user.id, summary.id);
    if (!saved) continue;
    // Orders are newest first, so this is the latest one that was actually paid for.
    const order = orders.find((o) => o.bookId === summary.id && o.status !== "pending_payment" && o.status !== "cancelled");
    books.push({ id: summary.id, pages: summary.pages, edited: dayOf(summary.updatedAt), status: order?.status ?? null, cover: await coverOf(user.id, saved.title, saved.book) });
  }
  return <Screen books={books} tab={tab} />;
}
