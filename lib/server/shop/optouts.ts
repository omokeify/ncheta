// People who asked to stop getting news and offers. This wins over any consent recorded earlier.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { supabaseConfig } from "../config";
import { store } from "./store";

type OptOut = { email: string; off: boolean };

const secret = () => supabaseConfig?.serviceKey ?? "ncheta-local-only";
const sign = (email: string) => createHmac("sha256", secret()).update(`unsubscribe:${email}`).digest("base64url").slice(0, 32);

/** The link in the footer of a news email. Only someone holding that email can use it. */
export const unsubscribePath = (email: string) => `/unsubscribe?${new URLSearchParams({ e: email.toLowerCase(), t: sign(email.toLowerCase()) })}`;

export function validUnsubscribe(email: string, token: string) {
  const expected = Buffer.from(sign(email.toLowerCase()));
  const given = Buffer.from(token);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function setOptOut(email: string, off: boolean) {
  const key = email.trim().toLowerCase();
  await store().update<OptOut>("optouts", key, () => ({ email: key, off }));
}

export async function optedOut(): Promise<Set<string>> {
  return new Set((await store().list<OptOut>("optouts")).filter((o) => o.off).map((o) => o.email));
}
