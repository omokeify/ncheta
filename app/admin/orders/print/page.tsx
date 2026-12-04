import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { PrintSheets, type PrintProblem } from "@/components/print/PrintSheets";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import type { Photo } from "@/components/studio/model";
import { findPhoto } from "@/lib/server/library";
import { anyOrder, photoIdsIn, printedByCode } from "@/lib/server/shop/orders";
import { one, type Query } from "@/lib/server/shop/pages";
import { hasPrintKey } from "@/lib/server/shop/print-access";
import { requireStaff } from "@/lib/server/shop/staff";
import "@/components/studio/studio.css";
import "@/components/print/print.css";

export const metadata: Metadata = { title: "Print file" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  if (!(await hasPrintKey())) await requireStaff("orders.update");
  const order = await anyOrder(await one(searchParams, "order"));
  const version = order && (await printedByCode(order.bookCode))?.versions.find((v) => v.version === order.version);
  if (!order || !version) notFound();
  const part = (await one(searchParams, "part")) === "cover" ? "cover" : "pages";

  const problems: PrintProblem[] = [];
  if (order.status === "pending_payment" || order.status === "cancelled") problems.push({ text: "This order has not been paid, or was cancelled.", blocks: true });
  if (order.size !== "medium") problems.push({ text: "This order is for a square book, and pages are only drawn 28 × 21 cm.", blocks: true });

  const photos: Photo[] = [];
  for (const id of photoIdsIn(version.book)) {
    const record = await findPhoto(order.ownerId, id);
    if (!record?.ready) {
      problems.push({ text: "A photo in this book is missing from the library.", blocks: true });
      continue;
    }
    const drawable = record.contentType === "image/jpeg" || record.contentType === "image/png";
    if (!drawable) problems.push({ text: `${record.fileName} is HEIC, which can’t be printed from here. Only its small copy is shown.`, blocks: true });
    if (!drawable && !record.hasThumb) continue;
    photos.push({ id, name: record.fileName, src: `/admin/orders/photo?order=${order.id}&id=${encodeURIComponent(id)}${drawable ? "" : "&size=thumb"}` });
  }

  // The address printed in the QR code stays on the book for ever, so it must be the real one.
  const list = await headers();
  const site = process.env.NCHETA_SITE_URL?.replace(/\/$/, "") ?? `${list.get("x-forwarded-proto") ?? "http"}://${list.get("host")}`;
  if (!process.env.NCHETA_SITE_URL) problems.push({ text: `NCHETA_SITE_URL is not set, so the QR codes would open ${site}.`, blocks: true });

  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <PrintSheets
        part={part}
        book={version.book}
        photos={photos}
        binding={order.cover}
        code={order.bookCode}
        url={`${site}/book?code=${order.bookCode}`}
        problems={problems}
        heading={`${part}.pdf · order ${order.id} · ${order.title}`}
      />
    </>
  );
}
