// What the console's lists and dashboard are made from. Callers must check the staff member's role first.
import "server-only";
import { listSignups } from "@/lib/waitlist-store";
import { STATUS, parseBookCode, type Order } from "@/lib/shop";
import { allOrders } from "./orders";
import { store } from "./store";

export async function findOrders(status: string, q: string): Promise<Order[]> {
  const code = parseBookCode(q);
  const needle = q.trim().toUpperCase();
  return (await allOrders()).filter(
    (o) => (!status || o.status === status) && (!needle || o.id.includes(needle) || o.bookCode === code),
  );
}

const STUCK_MS = 2 * 24 * 3600 * 1000;
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { timeZone: "Africa/Lagos" });

export async function orderSummary() {
  const orders = await allOrders();
  const since = (o: Order) => Date.now() - Date.parse(o.events[o.events.length - 1].at);
  const stuck = orders.filter((o) => (o.status === "paid" || o.status === "sent_to_print" || o.status === "printing") && since(o) > STUCK_MS);
  return {
    today: orders.filter((o) => day(o.createdAt) === day(new Date().toISOString())).length,
    toPrint: orders.filter((o) => o.status === "paid").length,
    unpaid: orders.filter((o) => o.status === "pending_payment").length,
    stuck: stuck.length,
    attention: [
      ...orders.filter((o) => o.refundDue).map((o) => ({ id: o.id, issue: "Refund due" })),
      ...stuck.map((o) => ({ id: o.id, issue: `In “${STATUS[o.status].label}” for ${Math.floor(since(o) / 86400000)} days` })),
    ].slice(0, 20),
  };
}

/** Null if the list couldn't be read, so one broken store doesn't take the console down. */
export async function waitlist() {
  try {
    return await listSignups();
  } catch (error) {
    console.error("[ncheta]", error);
    return null;
  }
}

export type Customer = { id: string; name: string; email: string; phone: string; marketingConsent: boolean; lastOrderAt: string };

export const customers = async () => (await store().list<Customer>("customers")).sort((a, b) => b.lastOrderAt.localeCompare(a.lastOrderAt));
