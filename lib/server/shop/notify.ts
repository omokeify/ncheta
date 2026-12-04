// In-app notifications, copied by email and WhatsApp to people who want that.
import "server-only";
import { randomUUID } from "node:crypto";
import type { Notification } from "@/lib/shop";
import { sendEmail } from "../email";
import type { Email } from "../mail/layout";
import { message } from "../mail/templates";
import { sendWhatsApp } from "../whatsapp";
import { prefs } from "./prefs";
import { store } from "./store";

/** `mail` builds the designed email for this event; without it the title and text go in a plain shell. */
export async function notify(ownerId: string, title: string, text: string, href: string, email?: string | null, mail?: () => Email | Promise<Email>) {
  const note: Notification = { id: randomUUID(), title, text, href, at: new Date().toISOString(), read: false };
  await store().update("notifications", note.id, () => note, ownerId);
  // The note is saved; a copy that can't be sent must not fail whatever caused it.
  await copyOut(ownerId, note, email, mail).catch((error) => console.error("[ncheta]", error));
}

/**
 * One notification that is rewritten as things happen, such as photos arriving in an album.
 * `write` is given the running total.
 */
export async function tally(ownerId: string, id: string, add: number, write: (total: number) => { title: string; text: string }, href: string) {
  await store().update<Notification & { total: number }>("notifications", id, (current) => {
    const total = (current?.total ?? 0) + add;
    return { id, ...write(total), total, href, at: new Date().toISOString(), read: false };
  }, ownerId);
}

async function copyOut(ownerId: string, note: Notification, email?: string | null, mail?: () => Email | Promise<Email>) {
  const wants = await prefs(ownerId);
  const site = process.env.NCHETA_SITE_URL?.replace(/\/$/, "");
  const link = site ? ` ${site}${note.href}` : "";
  if (wants.email && email) await sendEmail(email, mail ? await mail() : message(note.title, note.text, note.href));
  if (wants.whatsapp && wants.whatsappPhone) await sendWhatsApp(wants.whatsappPhone, `${note.text}${link}`);
}

export async function notifications(ownerId: string) {
  return (await store().list<Notification>("notifications", ownerId)).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 100);
}

export async function markAllRead(ownerId: string) {
  for (const note of await notifications(ownerId)) {
    if (!note.read) await store().update<Notification>("notifications", note.id, (n) => n && { ...n, read: true });
  }
}
