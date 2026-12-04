// The site announcement and messages from the team. Callers must check the staff member's role first.
import "server-only";
import { randomUUID } from "node:crypto";
import type { Announcement, Audience, Broadcast, Kind } from "@/lib/messages";
import type { Notification } from "@/lib/shop";
import { UserError } from "../config";
import { sendEmails } from "../email";
import type { Email } from "../mail/layout";
import { optedOut, unsubscribePath } from "./optouts";
import { prefs } from "./prefs";
import { customers, waitlist } from "./reports";
import { store } from "./store";

/* ---------- The banner across the site ---------- */

export const announcement = () => store().get<Announcement>("settings", "announcement");

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });

/** What visitors should see now, if anything. */
export async function liveAnnouncement() {
  const a = await announcement();
  return a?.on && (!a.until || today() <= a.until) ? a : null;
}

export async function publishAnnouncement(next: Omit<Announcement, "id" | "on">) {
  if (next.until && next.until < today()) throw new UserError("That end date has passed.");
  // A new id, so people who closed the last one see this one.
  await store().update<Announcement>("settings", "announcement", () => ({ ...next, id: randomUUID(), on: true }));
}

export async function takeDownAnnouncement() {
  await store().update<Announcement>("settings", "announcement", (a) => a && { ...a, on: false });
}

/* ---------- Messages ---------- */

export type Recipient = { email: string; ownerId: string | null };

/** Who a message would go to. One entry per email address. */
export async function recipients(audience: Audience, kind: Kind, to = ""): Promise<Recipient[]> {
  const [buyers, signups, off] = await Promise.all([customers(), waitlist(), optedOut()]);
  if (signups === null && audience !== "customers") throw new UserError("The waitlist couldn’t be read just now. Please try again.", 503);

  const all = new Map<string, Recipient & { consent: boolean; customer: boolean; joined: boolean }>();
  for (const s of signups ?? []) {
    const email = s.email.toLowerCase();
    all.set(email, { email, ownerId: null, consent: s.marketingConsent, customer: false, joined: true });
  }
  for (const c of buyers) {
    if (!c.email) continue;
    const email = c.email.toLowerCase();
    // Their latest word on marketing is the one given with their account.
    all.set(email, { email, ownerId: c.id, consent: c.marketingConsent, customer: true, joined: all.has(email) });
  }

  const one = to.trim().toLowerCase();
  // Someone who isn't on either list has never agreed to news, but can be sent a service notice.
  if (audience === "one" && !all.has(one)) all.set(one, { email: one, ownerId: null, consent: false, customer: false, joined: false });

  return [...all.values()]
    .filter((p) => (audience === "one" ? p.email === one : audience === "customers" ? p.customer : audience === "waitlist" ? p.joined : true))
    .filter((p) => kind === "service" || (p.consent && !off.has(p.email)))
    .map(({ email, ownerId }) => ({ email, ownerId }));
}

export async function broadcasts(): Promise<Broadcast[]> {
  return (await store().list<Broadcast>("broadcasts")).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 50);
}

export type Draft = Pick<Broadcast, "title" | "text" | "href" | "audience" | "to" | "kind" | "inApp" | "email" | "by" | "sendAt">;

export async function startBroadcast(draft: Draft, people: number) {
  const recent = Date.now() - 2 * 60_000;
  const again = (await broadcasts()).some((b) => Date.parse(b.at) > recent && b.title === draft.title && b.text === draft.text && b.audience === draft.audience && b.to === draft.to);
  if (again) throw new UserError("That message was sent a moment ago.");
  const now = new Date().toISOString();
  const broadcast: Broadcast = { ...draft, id: randomUUID(), at: now, people, ...(draft.sendAt ? {} : { startedAt: now }) };
  await store().update<Broadcast>("broadcasts", broadcast.id, () => broadcast);
  return broadcast;
}

export function broadcastMail(b: Draft, to: string): Email {
  const news = b.kind === "news";
  return {
    subject: b.title,
    preheader: b.text.slice(0, 90),
    eyebrow: news ? "News from Ncheta" : "From the Ncheta team",
    title: b.title,
    blocks: [
      { type: "text", text: b.text },
      ...(b.href ? [{ type: "button" as const, label: "Open in Ncheta", path: b.href }] : []),
    ],
    why: news
      ? "You’re getting this because you agreed to tips and offers from Ncheta."
      : "You’re getting this because you use Ncheta or joined our waitlist.",
    links: news ? [["Stop these emails", unsubscribePath(to)]] : undefined,
  };
}

/** Delivers a saved message and records how it went. */
export async function deliver(broadcast: Broadcast, people: Recipient[]) {
  const result = { notified: 0, emailed: 0, failed: 0 };
  const mails: { to: string; email: Email }[] = [];
  for (const person of people) {
    try {
      if (broadcast.inApp && person.ownerId) {
        const note: Notification = { id: randomUUID(), title: broadcast.title, text: broadcast.text, href: broadcast.href || "/notifications", at: new Date().toISOString(), read: false };
        await store().update("notifications", note.id, () => note, person.ownerId);
        result.notified++;
      }
      // People who turned email off in their account are left alone.
      if (broadcast.email && (!person.ownerId || (await prefs(person.ownerId)).email)) mails.push({ to: person.email, email: broadcastMail(broadcast, person.email) });
    } catch (error) {
      console.error("[ncheta]", error);
      result.failed++;
    }
  }
  const { sent, failed } = await sendEmails(mails);
  result.emailed = sent;
  result.failed += failed.length;
  await store().update<Broadcast>("broadcasts", broadcast.id, (b) => b && { ...b, result, failedTo: failed });
}

/** Sends whatever was scheduled for now or earlier. Safe to call from anywhere, any number of times. */
export async function sendDue() {
  const now = new Date().toISOString();
  const due = (await store().list<Broadcast>("broadcasts")).filter((b) => b.sendAt && b.sendAt <= now && !b.startedAt && !b.cancelled);
  for (const waiting of due) {
    // Only one caller wins this.
    const mine = await store().update<Broadcast>("broadcasts", waiting.id, (b) => (b && !b.startedAt && !b.cancelled ? { ...b, startedAt: now } : null));
    if (!mine) continue;
    // Worked out now, so anyone who has since stopped news is left out.
    const people = await recipients(mine.audience, mine.kind, mine.to).catch(async (error) => {
      console.error("[ncheta] scheduled message not sent:", error);
      // Nothing has gone yet, so give it back to be tried again.
      await store().update<Broadcast>("broadcasts", mine.id, (b) => b && { ...b, startedAt: undefined });
      return null;
    });
    if (!people) continue;
    await store().update<Broadcast>("broadcasts", mine.id, (b) => b && { ...b, people: people.length });
    // Not given back if this fails part way: sending twice would be worse.
    await deliver(mine, people);
  }
}

export async function cancelScheduled(id: string) {
  const done = await store().update<Broadcast>("broadcasts", id, (b) => (b?.sendAt && !b.startedAt && !b.cancelled ? { ...b, cancelled: true } : null));
  if (!done) throw new UserError("That message has already gone.", 409);
  return done;
}

/** Tries the emails that didn't go. The list is taken first, so two people can't send them twice. */
export async function retryFailed(id: string) {
  let addresses: string[] = [];
  const taken = await store().update<Broadcast>("broadcasts", id, (b) => {
    if (!b?.failedTo?.length) return null;
    addresses = b.failedTo;
    return { ...b, failedTo: [] };
  });
  if (!taken) throw new UserError("There is nothing to try again.", 409);
  const off = taken.kind === "news" ? await optedOut() : new Set<string>();
  const mails = addresses.filter((to) => !off.has(to)).map((to) => ({ to, email: broadcastMail(taken, to) }));
  const { sent, failed } = await sendEmails(mails);
  await store().update<Broadcast>("broadcasts", id, (b) =>
    b && { ...b, failedTo: failed, result: b.result && { ...b.result, emailed: b.result.emailed + sent, failed: failed.length } });
  return { sent, failed: failed.length };
}
