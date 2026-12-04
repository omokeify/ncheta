// What the console's lists and dashboard are made from. Callers must check the staff member's role first.
import "server-only";
import { listSignups } from "@/lib/waitlist-store";
import { STATUS, parseBookCode, type Order } from "@/lib/shop";
import { optedOut } from "./optouts";
import { allOrders } from "./orders";
import { store } from "./store";

/** `from` and `to` are yyyy-mm-dd, Lagos time, and may be empty. */
export async function findOrders(status: string, q: string, from = "", to = ""): Promise<Order[]> {
  const code = parseBookCode(q);
  const needle = q.trim().toLowerCase();
  const digits = /^[+\d\s()-]+$/.test(needle) ? needle.replace(/\D/g, "").replace(/^(234|0)/, "") : "";
  const placed = (o: Order) => new Date(o.createdAt).toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
  const matches = (o: Order) =>
    !needle ||
    o.bookCode === code ||
    [o.id, o.email, o.address.name, o.title, o.tracking ?? ""].some((v) => v.toLowerCase().includes(needle)) ||
    (digits.length >= 5 && o.address.phone.replace(/\D/g, "").includes(digits));
  return (await allOrders()).filter(
    (o) => (!status || o.status === status) && (!from || placed(o) >= from) && (!to || placed(o) <= to) && matches(o),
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

/* ---------- Everyone: the waitlist and the people who have ordered, as one list ---------- */

export type Person = { name: string; email: string; phone: string; consent: boolean; source: string; type: "Customer" | "Waitlist"; at: string };

export const PEOPLE_FILTERS = { everyone: "Everyone", waitlist: "Waitlist", customers: "Customers", consent: "Marketing consent" } as const;
export type PeopleFilter = keyof typeof PEOPLE_FILTERS;
export const peopleFilter = (raw: string): PeopleFilter => (Object.hasOwn(PEOPLE_FILTERS, raw) ? (raw as PeopleFilter) : "everyone");

/** One row per email: someone who joined the waitlist and then ordered counts as a customer. */
export async function people(show: PeopleFilter, q: string) {
  const [signups, buyers, off] = await Promise.all([waitlist(), customers(), optedOut()]);
  const byEmail = new Map<string, Person & { joined: boolean }>();
  for (const s of signups ?? []) {
    byEmail.set(s.email.toLowerCase(), { name: s.name, email: s.email, phone: s.phone, consent: s.marketingConsent, source: s.source || "Direct", type: "Waitlist", at: s.joinedAt, joined: true });
  }
  for (const c of buyers) {
    const was = byEmail.get(c.email.toLowerCase());
    // Their latest word on marketing is the one given with their account.
    byEmail.set(c.email.toLowerCase(), { name: c.name, email: c.email, phone: c.phone, consent: c.marketingConsent, source: was?.source ?? "—", type: "Customer", at: was?.at ?? c.lastOrderAt, joined: !!was });
  }
  const needle = q.trim().toLowerCase();
  const digits = needle.replace(/\D/g, "").replace(/^0/, "");
  const rows = [...byEmail.values()]
    .map((p) => ({ ...p, consent: p.consent && !off.has(p.email.toLowerCase()) }))
    .filter((p) => (show === "waitlist" ? p.joined : show === "customers" ? p.type === "Customer" : show === "consent" ? p.consent : true))
    .filter((p) => !needle || p.name.toLowerCase().includes(needle) || p.email.toLowerCase().includes(needle) || (digits.length >= 3 && p.phone.includes(digits)))
    .sort((a, b) => b.at.localeCompare(a.at));
  return { rows, waitlistFailed: signups === null };
}
