// Discount codes. A code takes money off the books, never off delivery.
import "server-only";
import type { Discount, Order } from "@/lib/shop";
import { UserError } from "../config";
import { store } from "./store";

/** Paystack won't take less than this. */
const LEAST = 100;
const HELD_MS = 24 * 3600 * 1000;

export const cleanCode = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);

export const discounts = async () => (await store().list<Discount>("discounts")).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

/** Orders that count against a code: paid ones, and any still being paid for today. */
export const usesOf = (code: string, orders: Order[]) =>
  orders.filter((o) => o.discountCode === code && o.status !== "cancelled" && (o.status !== "pending_payment" || Date.now() - Date.parse(o.createdAt) < HELD_MS));

/** What the code takes off this order. Throws, with the reason, if it can't be used. */
export async function discountFor(raw: string, ownerId: string, subtotal: number, delivery: number) {
  const code = cleanCode(raw);
  const found = code ? await store().get<Discount>("discounts", code) : null;
  if (!found?.on) throw new UserError("That code isn’t valid.", 409);
  if (found.until && new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" }) > found.until) throw new UserError("That code has expired.", 409);
  const uses = usesOf(code, await store().list<Order>("orders"));
  if (found.maxUses && uses.length >= found.maxUses) throw new UserError("That code has been used up.", 409);
  if (found.oncePerPerson && uses.some((o) => o.ownerId === ownerId && o.status !== "pending_payment")) throw new UserError("You’ve already used that code.", 409);
  const off = found.kind === "percent" ? Math.round((subtotal * found.value) / 100) : found.value;
  return { code, off: Math.max(0, Math.min(off, subtotal, subtotal + delivery - LEAST)) };
}

export async function saveDiscount(next: Omit<Discount, "createdAt" | "on">) {
  const saved = await store().update<Discount>("discounts", next.code, (old) => (old ? null : { ...next, on: true, createdAt: new Date().toISOString() }));
  if (!saved) throw new UserError("A code with that name already exists.");
}

export async function setDiscountOn(code: string, on: boolean) {
  const saved = await store().update<Discount>("discounts", cleanCode(code), (d) => d && { ...d, on });
  if (!saved) throw new UserError("That code doesn’t exist.", 404);
}
