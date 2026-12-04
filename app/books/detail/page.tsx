import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { dayOf } from "@/lib/library";
import { getBook } from "@/lib/server/books";
import { requireUser } from "@/lib/server/data";
import { ordersFor, printedByBook } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";
import { coverOf, photosOf } from "@/lib/server/shop/view";
import Screen, { type DetailProps } from "@/screens/ScreenS225BookDetail";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Book" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const id = await one(searchParams, "book");
  const saved = id ? await getBook(user.id, id) : null;
  if (!saved) notFound();

  const order = (await ordersFor(user.id)).find((o) => o.bookId === id && o.status !== "pending_payment" && o.status !== "cancelled");
  const record = order ? await printedByBook(user.id, id) : null;
  const version = record?.versions.find((v) => v.version === order!.version);
  let printed: DetailProps["printed"] = null;
  if (record && version) {
    const list = await headers();
    const site = process.env.NCHETA_SITE_URL?.replace(/\/$/, "") ?? `${list.get("x-forwarded-proto") ?? "http"}://${list.get("host")}`;
    printed = {
      code: record.code, version: version.version, orderedOn: dayOf(order!.createdAt), open: record.open,
      url: `${site}/book?code=${record.code}`, changed: version.savedAt !== saved.updatedAt,
    };
  }
  // Once ordered, show what was printed rather than later edits.
  const shown = version ?? saved;
  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <Screen id={id} cover={await coverOf(user.id, shown.title, shown.book)} book={shown.book} photos={await photosOf(user.id, shown.book)} printed={printed} />
    </>
  );
}
