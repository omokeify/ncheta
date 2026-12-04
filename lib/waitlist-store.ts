// Where waitlist sign-ups are kept. Server only: these are people's personal details.
// They live in the shop's document store: the database, or .data/shop.json in development.
import "server-only";
import { get, list } from "@vercel/blob";
import { store } from "@/lib/server/shop/store";

export type Signup = {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  source: string;
  joinedAt: string;
};

/**
 * One sign-up per email. Returns false when that email is already on the list; the first entry is kept,
 * so nobody can change another person's details or consent by typing their email.
 */
export async function saveSignup(signup: Signup): Promise<boolean> {
  return !!(await store().update<Signup>("waitlist", signup.email, (current) => (current ? null : signup)));
}

/** Sign-ups taken when they were saved as files in a Vercel Blob store, if one is still connected. */
async function blobSignups(): Promise<Signup[]> {
  const out: Signup[] = [];
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) return out;
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "waitlist/", cursor });
    // A few at a time, so a long list doesn't open thousands of requests at once.
    for (let i = 0; i < page.blobs.length; i += 20) {
      const files = await Promise.all(page.blobs.slice(i, i + 20).map((b) => get(b.pathname, { access: "private" })));
      for (const file of files) if (file?.stream) out.push(await new Response(file.stream).json());
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out;
}

/** Every sign-up, newest first, one per email. For staff only. */
export async function listSignups(): Promise<Signup[]> {
  const all = [...(await store().list<Signup>("waitlist")), ...(await blobSignups())];
  // Oldest first into the map, so each email keeps its first sign-up.
  all.sort((a, b) => a.joinedAt.localeCompare(b.joinedAt));
  const byEmail = new Map<string, Signup>();
  for (const s of all) if (!byEmail.has(s.email)) byEmail.set(s.email, s);
  return [...byEmail.values()].reverse();
}
