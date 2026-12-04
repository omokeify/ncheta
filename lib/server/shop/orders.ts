// Orders and the books they were placed from. Every customer-facing function acts only for the given owner.
import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import type { Book } from "@/components/studio/model";
import type { User } from "@/lib/library";
import {
  MAX_COPIES, MAX_PAGES, OFFERED_SIZES, SIZES, COVERS, STATUS, bandOf, canCancel, canChangeAddress, codeFrom, nextStatus, priceKey, zoneFor,
  type Address, type CoverId, type Method, type Order, type SizeId, type Status,
} from "@/lib/shop";
import { getBook } from "../books";
import { UserError } from "../config";
import { orderUpdate } from "../mail/templates";
import { discountFor } from "./discounts";
import { notify } from "./notify";
import { prices, zones } from "./settings";
import { store } from "./store";
import { alertTeam } from "./team";

/* ---------- Printed books: one code per book, one locked copy per version ---------- */

export type Version = { version: number; title: string; pages: number; savedAt: string; lockedAt: string; book: Book };
export type Printed = { code: string; bookId: string; ownerId: string; open: boolean; versions: Version[] };

export const printedBooks = (ownerId: string) => store().list<Printed>("books", ownerId);
export const printedByCode = (code: string) => store().get<Printed>("books", code);

export async function printedByBook(ownerId: string, bookId: string) {
  return (await printedBooks(ownerId)).find((p) => p.bookId === bookId) ?? null;
}

/** Keep a copy of the book exactly as it is now. Later edits don't change what was ordered. */
async function lock(ownerId: string, bookId: string): Promise<{ printed: Printed; version: Version }> {
  const saved = await getBook(ownerId, bookId);
  if (!saved) throw new UserError("That book no longer exists.", 404);
  const copy = (version: number): Version =>
    ({ version, title: saved.title, pages: saved.pages, savedAt: saved.updatedAt, lockedAt: new Date().toISOString(), book: saved.book });

  let printed = await printedByBook(ownerId, bookId);
  if (!printed) {
    for (let attempt = 0; attempt < 5 && !printed; attempt++) {
      const code = codeFrom(randomBytes(8));
      const created: Printed = { code, bookId, ownerId, open: false, versions: [copy(1)] };
      printed = await store().update<Printed>("books", code, (existing) => (existing ? null : created), ownerId);
    }
    if (!printed) throw new UserError("Please try again.", 409);
  }
  const latest = printed.versions[printed.versions.length - 1];
  if (latest.savedAt === saved.updatedAt) return { printed, version: latest };
  const next = await store().update<Printed>("books", printed.code, (p) => p && { ...p, versions: [...p.versions, copy(p.versions.length + 1)] });
  return { printed: next!, version: next!.versions[next!.versions.length - 1] };
}

/** Whether anyone holding the code can see the pages, not just the cover. */
export async function setOpen(ownerId: string, code: string, open: boolean) {
  const changed = await store().update<Printed>("books", code, (p) => (p && p.ownerId === ownerId ? { ...p, open } : null));
  if (!changed) throw new UserError("Book not found.", 404);
}

/** Every library photo used in a locked copy. */
export function photoIdsIn(book: Book) {
  const ids = new Set<string>();
  for (const spread of book.spreads) {
    for (const page of spread.pages) {
      for (const id of page.photos) if (id) ids.add(id);
      for (const item of page.items ?? []) if (item.photo) ids.add(item.photo);
    }
  }
  return [...ids];
}

/** Photos that must not be deleted because a paid-for book still needs them. */
export async function orderedPhotoIds(ownerId: string) {
  const [orders, printed] = await Promise.all([ordersFor(ownerId), printedBooks(ownerId)]);
  const ids = new Set<string>();
  for (const order of orders) {
    if (order.status === "pending_payment" || order.status === "cancelled") continue;
    const version = printed.find((p) => p.code === order.bookCode)?.versions.find((v) => v.version === order.version);
    if (version) photoIdsIn(version.book).forEach((id) => ids.add(id));
  }
  return ids;
}

/* ---------- Addresses ---------- */

export const addresses = (ownerId: string) => store().list<Address>("addresses", ownerId);

export async function address(ownerId: string, id: string) {
  return (await addresses(ownerId)).find((a) => a.id === id) ?? null;
}

export async function saveAddress(ownerId: string, value: Address) {
  const saved = await store().update<Address>("addresses", value.id, () => value, ownerId);
  return saved!;
}

/* ---------- Placing an order ---------- */

/** `version` reprints a locked copy; without it the book is ordered as it is now. */
export type Choice = { bookId: string; version?: number; size: SizeId; cover: CoverId; copies: number };

export async function source(ownerId: string, choice: Pick<Choice, "bookId" | "version">) {
  if (choice.version === undefined) return getBook(ownerId, choice.bookId);
  const printed = await printedByBook(ownerId, choice.bookId);
  return printed?.versions.find((v) => v.version === choice.version) ?? null;
}

export async function quote(ownerId: string, choice: Choice, addressId?: string, code?: string) {
  const book = await source(ownerId, choice);
  if (!book) throw new UserError("That book no longer exists.", 404);
  if (!(choice.size in SIZES) || !(choice.cover in COVERS)) throw new UserError("Choose a size and a cover.");
  if (!Number.isInteger(choice.copies) || choice.copies < 1 || choice.copies > MAX_COPIES) throw new UserError(`Order between 1 and ${MAX_COPIES} copies.`);
  if (!OFFERED_SIZES.includes(choice.size)) throw new UserError("Square books aren’t available yet.", 409);
  if (book.pages > MAX_PAGES) throw new UserError(`Books can have up to ${MAX_PAGES} pages. This one has ${book.pages}.`);
  const unitPrice = (await prices())[priceKey(choice.size, choice.cover, bandOf(book.pages))];
  if (!unitPrice) throw new UserError("That size and cover can’t be ordered yet.", 409);
  const to = addressId ? await address(ownerId, addressId) : null;
  const zone = to ? zoneFor(await zones(), to.state) : null;
  const delivery = zone?.price ?? null;
  if (to && delivery === null) throw new UserError(`We can’t deliver to ${to.state} yet.`, 409);
  const subtotal = unitPrice * choice.copies;
  const discount = code ? await discountFor(code, ownerId, subtotal, delivery ?? 0) : null;
  return { book, unitPrice, subtotal, address: to, zone, delivery, discount, total: subtotal - (discount?.off ?? 0) + (delivery ?? 0) };
}

export async function createOrder(user: User, choice: Choice, addressId: string, method: Method, email: string, code?: string) {
  const q = await quote(user.id, choice, addressId, code);
  if (!q.address || !q.zone || q.delivery === null) throw new UserError("Choose where to send your books.");
  if (!photoIdsIn(q.book.book).length) throw new UserError("Add at least one photo to the book before ordering it.");
  const { printed, version } = choice.version === undefined
    ? await lock(user.id, choice.bookId)
    : await printedByBook(user.id, choice.bookId).then((p) => ({ printed: p!, version: p!.versions.find((v) => v.version === choice.version)! }));

  const now = new Date().toISOString();
  for (let attempt = 0; attempt < 8; attempt++) {
    const id = `NC-${randomInt(10000, 1000000)}`;
    const order: Order = {
      id, ownerId: user.id, bookId: choice.bookId, bookCode: printed.code, version: version.version, title: version.title,
      size: choice.size, cover: choice.cover, pages: version.pages, copies: choice.copies,
      address: q.address, zone: q.zone.name, unitPrice: q.unitPrice, delivery: q.delivery, total: q.total,
      method, email, status: "pending_payment", events: [{ status: "pending_payment", at: now }], createdAt: now, paymentRef: "",
      ...(q.discount?.off ? { discount: q.discount.off, discountCode: q.discount.code } : {}),
    };
    const saved = await store().update<Order>("orders", id, (existing) => (existing ? null : order), user.id);
    if (!saved) continue;
    await store().update("customers", user.id, () =>
      ({ id: user.id, name: user.name || q.address!.name, email, phone: user.phone ?? q.address!.phone, marketingConsent: user.marketingConsent, lastOrderAt: now }), user.id);
    return saved;
  }
  throw new UserError("Please try again.", 409);
}

/* ---------- Reading and changing orders ---------- */

const newest = (a: Order, b: Order) => b.createdAt.localeCompare(a.createdAt);

export const ordersFor = async (ownerId: string) => (await store().list<Order>("orders", ownerId)).sort(newest);
export const allOrders = async () => (await store().list<Order>("orders")).sort(newest);
export const anyOrder = (id: string) => store().get<Order>("orders", id);

export async function orderFor(ownerId: string, id: string) {
  const order = await anyOrder(id);
  return order?.ownerId === ownerId ? order : null;
}

async function change(id: string, apply: (order: Order) => Order | null) {
  return store().update<Order>("orders", id, (o) => (o ? apply(o) : null));
}

const move = (order: Order, status: Status): Order => ({ ...order, status, events: [...order.events, { status, at: new Date().toISOString() }] });

const link = (id: string) => `/order/status?order=${id}`;

/** The designed email for where the order now stands, with the delivery time its zone promises. */
const orderMail = (order: Order) => async () => orderUpdate(order, (await zones()).find((z) => z.name === order.zone)?.days);

/** Only call once the payment provider has confirmed the money. Safe to call twice. */
export async function markPaid(id: string, reference: string) {
  let first = false;
  let owed = false;
  const order = await change(id, (o) => {
    first = false;
    owed = false;
    if (o.status === "pending_payment") {
      first = true;
      return { ...move(o, "paid"), paymentRef: reference };
    }
    // Money for an order cancelled before it was paid: record that it came, and that it must go back.
    if (o.status === "cancelled" && !o.events.some((e) => e.status === "paid")) {
      owed = true;
      return { ...o, events: [...o.events, { status: "paid", at: new Date().toISOString() }], paymentRef: reference, refundDue: true };
    }
    // Paid a second time: someone must be refunded.
    if (o.paymentRef !== reference) {
      owed = !o.refundDue;
      return { ...o, refundDue: true };
    }
    return null;
  });
  if (first && order) {
    await notify(order.ownerId, "Payment received", `Order ${order.id}: ${order.title} is paid. We’ll send it to print.`, link(order.id), order.email, orderMail(order));
    await alertTeam("paid", order);
  }
  if (owed && order) await alertTeam("refund", order);
}

export async function rememberReference(id: string, reference: string) {
  await change(id, (o) => (o.status === "pending_payment" ? { ...o, paymentRef: reference, failure: "" } : null));
}

export async function rememberFailure(id: string, failure: string) {
  await change(id, (o) => (o.status === "pending_payment" ? { ...o, failure: failure.slice(0, 120) } : null));
}

export async function setPaymentMethod(ownerId: string, id: string, method: Method) {
  await change(id, (o) => (o.ownerId === ownerId && o.status === "pending_payment" ? { ...o, method } : null));
}

export async function cancelOrder(ownerId: string, id: string) {
  const order = await change(id, (o) => {
    if (o.ownerId !== ownerId || !canCancel(o.status)) return null;
    return { ...move(o, "cancelled"), refundDue: o.status !== "pending_payment" || o.refundDue };
  });
  if (!order) throw new UserError("This order can’t be cancelled any more.", 409);
  await notify(ownerId, "Order cancelled", `Order ${order.id} was cancelled.${order.refundDue ? " We’ll refund your payment." : ""}`, link(order.id), order.email, orderMail(order));
  if (order.refundDue) await alertTeam("refund", order);
  return order;
}

export async function changeAddress(ownerId: string, id: string, value: Address) {
  const zone = zoneFor(await zones(), value.state);
  const current = await orderFor(ownerId, id);
  if (!current || !canChangeAddress(current.status)) throw new UserError("The address can’t be changed any more.", 409);
  // The delivery fee was already charged, so the new address has to cost the same.
  if (!zone || zone.price !== current.delivery) {
    throw new UserError("That address has a different delivery price. Message us on WhatsApp and we’ll sort it out.", 409);
  }
  const saved = await change(id, (o) => (o.ownerId === ownerId && canChangeAddress(o.status) ? { ...o, address: value, zone: zone.name } : null));
  if (!saved) throw new UserError("The address can’t be changed any more.", 409);
}

const NEWS: Partial<Record<Status, string>> = {
  sent_to_print: "has been sent to our printer",
  printing: "is being printed",
  shipped: "is on its way",
  delivered: "has been delivered",
};

/** Move a paid order one step forward. For staff. */
export async function advance(id: string, to: Status) {
  const order = await change(id, (o) => (nextStatus(o.status) === to ? move(o, to) : null));
  if (!order) throw new UserError(`This order can’t be moved to “${STATUS[to]?.label ?? to}”.`, 409);
  const courier = to === "shipped" && (order.courier || order.tracking) ? ` ${[order.courier, order.tracking].filter(Boolean).join(", tracking ")}.` : "";
  await notify(order.ownerId, STATUS[to].label, `Order ${order.id}: ${order.title} ${NEWS[to]}.${courier}`, link(order.id), order.email, orderMail(order));
}

/** Marks a refund as in progress, so two people can't both send the money. */
export async function claimRefund(id: string) {
  return change(id, (o) => (o.refundDue && !o.refunding ? { ...o, refunding: true } : null));
}

export async function finishRefund(id: string, sent: boolean) {
  await change(id, (o) => ({ ...o, refunding: false, ...(sent ? { refundDue: false, refundedAt: new Date().toISOString() } : {}) }));
}

/** For staff, once the money has been sent back by hand. */
export async function clearRefund(id: string) {
  await change(id, (o) => (o.refundDue && !o.refunding ? { ...o, refundDue: false, refundedAt: new Date().toISOString() } : null));
}
