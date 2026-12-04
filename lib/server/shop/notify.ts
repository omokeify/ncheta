// In-app notifications. WhatsApp and email copies are not sent yet.
import "server-only";
import { randomUUID } from "node:crypto";
import type { Notification } from "@/lib/shop";
import { store } from "./store";

export async function notify(ownerId: string, title: string, text: string, href: string) {
  const note: Notification = { id: randomUUID(), title, text, href, at: new Date().toISOString(), read: false };
  await store().update("notifications", note.id, () => note, ownerId);
}

export async function notifications(ownerId: string) {
  return (await store().list<Notification>("notifications", ownerId)).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 100);
}

export async function markAllRead(ownerId: string) {
  for (const note of await notifications(ownerId)) {
    if (!note.read) await store().update<Notification>("notifications", note.id, (n) => n && { ...n, read: true });
  }
}
