import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { can } from "@/lib/shop";
import { findPhoto } from "@/lib/server/library";
import { notesFor } from "@/lib/server/shop/notes";
import { anyOrder, photoIdsIn, printedByCode } from "@/lib/server/shop/orders";
import { canRefund } from "@/lib/server/shop/paystack";
import { printer } from "@/lib/server/shop/printer";
import { one, type Query } from "@/lib/server/shop/pages";
import { requireStaff } from "@/lib/server/shop/staff";
import { publicPhotosOf } from "@/lib/server/shop/view";
import Screen, { type OrderDetail } from "@/screens/ScreenA04OrderDetail";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Order" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff("orders.view");
  const order = await anyOrder(await one(searchParams, "order"));
  if (!order) notFound();

  const version = (await printedByCode(order.bookCode))?.versions.find((v) => v.version === order.version);
  let locked: OrderDetail["locked"] = null;
  // Only people who fulfil orders get to see a customer's photos.
  if (version && can(staff.role, "orders.update")) {
    const url = (id: string) => `/admin/orders/photo?order=${order.id}&size=thumb&id=${encodeURIComponent(id)}`;
    const records = await Promise.all(photoIdsIn(version.book).map((id) => findPhoto(order.ownerId, id)));
    locked = {
      book: version.book,
      lockedAt: version.lockedAt,
      photos: await publicPhotosOf(order.ownerId, version.book, url),
      files: records.flatMap((p) => (p?.ready ? [{ id: p.id, name: p.fileName }] : [])),
    };
  }
  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <Screen staff={staff} order={order} locked={locked} notes={await notesFor(order.id)} canRefund={canRefund} printerEmail={(await printer())?.email ?? ""} />
    </>
  );
}
