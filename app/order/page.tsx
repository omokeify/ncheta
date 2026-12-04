import type { Metadata } from "next";
import { listBooks } from "@/lib/server/books";
import { requireUser } from "@/lib/server/data";
import { readCart } from "@/lib/server/shop/cart";
import { source } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";
import { prices } from "@/lib/server/shop/settings";
import { coverOf } from "@/lib/server/shop/view";
import Screen from "@/screens/ScreenS217OrderSetup";

export const metadata: Metadata = { title: "Order setup" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const [asked, askedVersion, cart, books] = [await one(searchParams, "book"), await one(searchParams, "version"), await readCart(), await listBooks(user.id)];
  const id = asked || cart?.bookId || (books.length === 1 ? books[0].id : "");
  const version = asked ? (askedVersion ? Number(askedVersion) : undefined) : cart?.version;
  const found = id ? await source(user.id, { bookId: id, version }) : null;
  const same = cart && cart.bookId === id;
  return (
    <Screen
      book={found ? { id, version, pages: found.pages, cover: await coverOf(user.id, found.title, found.book) } : null}
      choices={books}
      prices={await prices()}
      start={{ size: same ? cart.size : "medium", cover: same ? cart.cover : (found?.book.binding ?? "hard"), copies: same ? cart.copies : 1 }}
    />
  );
}
