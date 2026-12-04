// How a person wants to hear about their orders, besides the notifications in the app.
import "server-only";
import { store } from "./store";

export type Prefs = { email: boolean; whatsapp: boolean; whatsappPhone: string };

const DEFAULTS: Prefs = { email: true, whatsapp: false, whatsappPhone: "" };

export async function prefs(ownerId: string): Promise<Prefs> {
  return { ...DEFAULTS, ...(await store().get<Prefs>("prefs", ownerId)) };
}

export async function setPrefs(ownerId: string, patch: Partial<Prefs>) {
  await store().update<Prefs>("prefs", ownerId, (current) => ({ ...DEFAULTS, ...current, ...patch }), ownerId);
}
