// Closing an account. Order records stay, because money changed hands; everything else goes.
import "server-only";
import { UserError } from "./config";
import { deleteAllCards } from "./cards";
import { data } from "./data";
import { deletePhotos } from "./library";
import { leaveAll } from "./shares";
import { removeEvents } from "./events";
import { addresses, cancelOrder, ordersFor, printedBooks } from "./shop/orders";
import { store } from "./shop/store";

/** Why the account can't be closed yet, or null. */
export async function cannotClose(ownerId: string): Promise<string | null> {
  const orders = await ordersFor(ownerId);
  if (orders.some((o) => o.status === "paid" || o.status === "sent_to_print" || o.status === "printing" || o.status === "shipped")) {
    return "You have a book on its way. Delete your account after it arrives, or cancel the order first.";
  }
  if (orders.some((o) => o.refundDue)) return "We still owe you a refund. Delete your account once it has been sent.";
  return null;
}

/** Each step can be run again, so a failure part-way is fixed by trying once more. */
export async function closeAccount(ownerId: string) {
  const reason = await cannotClose(ownerId);
  if (reason) throw new UserError(reason, 409);
  for (const order of await ordersFor(ownerId)) {
    if (order.status === "pending_payment") await cancelOrder(ownerId, order.id);
  }
  await deleteAllCards(ownerId);
  await leaveAll(ownerId);
  await removeEvents(ownerId);
  for (const h of await store().list<{ code: string }>("handoffs", ownerId)) await store().remove("handoffs", h.code);
  await deletePhotos(ownerId, (await data().photoRecords(ownerId)).map((p) => p.id));
  for (const album of await data().albums(ownerId)) await data().deleteAlbum(ownerId, album.id);
  for (const book of await data().bookRecords(ownerId)) await data().removeBook(ownerId, book.id);
  const db = store();
  for (const printed of await printedBooks(ownerId)) await db.remove("books", printed.code);
  for (const a of await addresses(ownerId)) await db.remove("addresses", a.id);
  for (const n of await db.list<{ id: string }>("notifications", ownerId)) await db.remove("notifications", n.id);
  await db.remove("prefs", ownerId);
  await db.remove("customers", ownerId);
  await data().deleteUser(ownerId);
}
