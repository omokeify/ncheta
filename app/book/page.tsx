import type { Metadata } from "next";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { one, type Query } from "@/lib/server/shop/pages";
import { bookByCode } from "@/lib/server/shop/public";
import { coverOf, photosOf, publicPhotosOf } from "@/lib/server/shop/view";
import Screen, { type PublicBook } from "@/screens/ScreenS223PublicBook";
import "@/components/studio/studio.css";

// A person's book should never turn up in a search engine.
export const metadata: Metadata = { title: "A Ncheta book", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const found = await bookByCode(await one(searchParams, "code"));
  let view: PublicBook | null = null;
  if (found) {
    const { record, version, owner, inside } = found;
    const urlFor = (id: string) => `/book/photo?code=${record.code}&id=${encodeURIComponent(id)}`;
    view = {
      code: record.code,
      title: version.title,
      pages: version.pages,
      cover: await coverOf(record.ownerId, version.title, version.book, owner ? undefined : urlFor),
      inside: inside
        ? { book: version.book, photos: owner ? await photosOf(record.ownerId, version.book) : await publicPhotosOf(record.ownerId, version.book, urlFor) }
        : null,
      ownerHref: owner ? `/books/detail?book=${encodeURIComponent(record.bookId)}` : null,
    };
  }
  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <Screen found={view} />
    </>
  );
}
