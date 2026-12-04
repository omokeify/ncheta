// How fast photos may arrive through a public link. Vercel's free plan has room for only one
// firewall rate limit, which the waitlist uses, so uploads are limited here.
import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { UserError, supabaseConfig } from "./config";
import { store } from "./shop/store";

const HOUR = 3600_000;
// Generous on purpose: guests on one venue's Wi-Fi all arrive from the same address.
const PER_ADDRESS = 600;
const PER_LINK = 1000;

const BUSY = "Lots of photos are arriving just now. Wait a while, then tap Try again.";

/** Many guests can write the same record at once. The store refuses all but one, so wait and go again. */
export async function patiently<T>(work: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (!(error instanceof UserError && error.status === 409) || attempt === 6) throw error;
      await new Promise((done) => setTimeout(done, Math.random() * 150 * attempt));
    }
  }
}

type Count = { since: number; used: number };

async function take(id: string, limit: number) {
  const now = Date.now();
  const allowed = await patiently(() =>
    store().update<Count>("codes", id, (current) => {
      if (!current || now - current.since >= HOUR) return { since: now, used: 1 };
      return current.used < limit ? { ...current, used: current.used + 1 } : null;
    }),
  );
  if (!allowed) throw new UserError(BUSY, 429);
}

/** Counted by a scrambled form of the address, so the address itself is never stored. */
export async function takeAddressTurn() {
  const list = await headers();
  // Vercel sets these itself, so a visitor can't choose them.
  const address = list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const scrambled = createHmac("sha256", supabaseConfig?.serviceKey ?? "local").update(address).digest("base64url").slice(0, 32);
  await take(`drop-address:${scrambled}`, PER_ADDRESS);
}

export const takeLinkTurn = (code: string) => take(`drop-link:${code}`, PER_LINK);
