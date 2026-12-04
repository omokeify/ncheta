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

export async function startBroadcast(draft: Omit<Broadcast, "id" | "at" | "result" | "people">, people: number) {
  const recent = Date.now() - 2 * 60_000;
  const again = (await broadcasts()).some((b) => Date.parse(b.at) > recent && b.title === draft.title && b.text === draft.text && b.audience === draft.audience && b.to === draft.to);
  if (again) throw new UserError("That message was sent a moment ago.");
  const broadcast: Broadcast = { ...draft, id: randomUUID(), at: new Date().toISOString(), people };
  await store().update<Broadcast>("broadcasts", broadcast.id, () => broadcast);
  return broadcast;
}

function mail(b: Broadcast, to: string): Email {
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
      if (broadcast.email && (!person.ownerId || (await prefs(person.ownerId)).email)) mails.push({ to: person.email, email: mail(broadcast, person.email) });
    } catch (error) {
      console.error("[ncheta]", error);
      result.failed++;
    }
  }
  result.emailed = await sendEmails(mails);
  result.failed += mails.length - result.emailed;
  await store().update<Broadcast>("broadcasts", broadcast.id, (b) => b && { ...b, result });
}
