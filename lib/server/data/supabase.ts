// Supabase: log in with the person's own session (row-level security applies to reads);
// writes go through the service key, always limited to the signed-in owner.
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createHash, randomInt } from "node:crypto";
import { createClient, type User as AuthUser } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { User } from "@/lib/library";
import { UserError, supabaseConfig } from "../config";
import { emailReady, sendEmail } from "../email";
import { store } from "../shop/store";
import type { BookRecord, Data, PhotoRecord } from "./types";

export async function sessionClient() {
  const store = await cookies();
  return createServerClient(supabaseConfig!.url, supabaseConfig!.anonKey, {
    // The browser never talks to Supabase itself, so scripts don't need to read these.
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Components can't set cookies; proxy.ts refreshes the session instead.
        }
      },
    },
  });
}

const admin = () => createClient(supabaseConfig!.url, supabaseConfig!.serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

function check<T>({ data, error }: { data: T; error: { message: string } | null }): T {
  if (error) throw new Error(`Supabase: ${error.message}`);
  return data;
}

type PhotoRow = {
  id: string; kind: "image" | "video"; content_type: string; bytes: number; file_name: string;
  fingerprint: string; taken_at: string; has_thumb: boolean; ready: boolean; created_at: string;
};

const toRecord = (r: PhotoRow): PhotoRecord => ({
  id: r.id, kind: r.kind, contentType: r.content_type, bytes: Number(r.bytes), fileName: r.file_name,
  fingerprint: r.fingerprint, takenAt: r.taken_at, hasThumb: r.has_thumb, ready: r.ready, createdAt: r.created_at,
});

type BookRow = { id: string; title: string; pages: number; updated_at: string };

const BOOK_COLUMNS = "id, title, pages, updated_at";
const toBook = (r: BookRow): BookRecord => ({ id: r.id, title: r.title, pages: r.pages, updatedAt: r.updated_at });

async function profileFor(auth: AuthUser): Promise<User> {
  const db = await sessionClient();
  const row = check(await db.from("profiles").select("name, marketing_consent").eq("id", auth.id).maybeSingle());
  return {
    id: auth.id,
    phone: auth.phone ? `+${auth.phone.replace(/^\+/, "")}` : null,
    email: auth.email || null,
    name: row?.name ?? "",
    marketingConsent: row?.marketing_consent ?? false,
  };
}

async function ownedAlbum(ownerId: string, albumId: string) {
  const row = check(await admin().from("albums").select("id").eq("id", albumId).eq("owner_id", ownerId).maybeSingle());
  if (!row) throw new UserError("That album no longer exists.", 404);
}

// PostgREST returns at most 1,000 rows at a time.
async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>) {
  const rows: T[] = [];
  for (let from = 0; ; from += 1000) {
    const batch = check(await page(from, from + 999)) ?? [];
    rows.push(...batch);
    if (batch.length < 1000) return rows;
  }
}

// Long lists of ids go in the web address, so send them in batches.
const batches = (ids: string[]) => Array.from({ length: Math.ceil(ids.length / 100) }, (_, i) => ids.slice(i * 100, i * 100 + 100));

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

const WAIT = "Please wait a moment before asking for another code.";
const NOT_SENT = "We couldn’t send the code. Please try again.";

/** Sending our own codes skips Supabase's limit, so we keep one: 30 seconds apart, 5 an hour. */
async function allowSend(key: string) {
  const now = Date.now();
  const allowed = await store().update<{ sent: number[] }>("codes", key, (current) => {
    const sent = (current?.sent ?? []).filter((at) => now - at < 3600_000);
    if (sent.length >= 5 || now - (sent[sent.length - 1] ?? 0) < 30_000) return null;
    return { sent: [...sent, now] };
  });
  if (!allowed) throw new UserError(WAIT, 429);
}

/** Emails the code ourselves: Supabase's own mailer allows very few messages an hour. */
async function emailCode(email: string) {
  await allowSend(email);
  const { data, error } = await admin().auth.admin.generateLink({ type: "magiclink", email });
  if (error) {
    console.error("[ncheta] could not make a code:", error.message);
    throw new UserError(NOT_SENT, 502);
  }
  const text = `Your Ncheta log-in code is ${data.properties.email_otp}

If you didn’t ask for it, you can ignore this email.`;
  if (!(await sendEmail(email, "Your Ncheta log-in code", text))) throw new UserError(NOT_SENT, 502);
}

/* Adding an email to an account. Supabase can't make this code for someone who has no email yet, so we do. */

type LinkCode = { email: string; hash: string; expires: number; tries: number };

const hashCode = (userId: string, code: string) => createHash("sha256").update(`${userId}:${code}`).digest("hex");

// Only for adding: replacing an address this way would skip any check with the old one.
async function refuseSecondEmail(userId: string) {
  const { data, error } = await admin().auth.admin.getUserById(userId);
  if (error) throw new Error(`Supabase: ${error.message}`);
  if (data.user.email) throw new UserError("This account already has an email.", 409);
}

async function emailLinkCode(userId: string, email: string) {
  await refuseSecondEmail(userId);
  // Counted for the person as well as the address, so one account can't mail lots of strangers.
  await allowSend(`user:${userId}`);
  await allowSend(email);
  const code = String(randomInt(1_000_000)).padStart(6, "0");
  await store().update<LinkCode>("codes", `link:${userId}`, () => ({ email, hash: hashCode(userId, code), expires: Date.now() + 600_000, tries: 0 }), userId);
  const text = `Your code to add this email to your Ncheta account is ${code}

It works for 10 minutes. If you didn’t ask for it, you can ignore this email.`;
  if (!(await sendEmail(email, "Add this email to your Ncheta account", text))) throw new UserError(NOT_SENT, 502);
}

async function confirmEmailLink(userId: string, email: string, code: string) {
  let right = false;
  await store().update<LinkCode>("codes", `link:${userId}`, (current) => {
    right = false;
    if (!current || current.email !== email || current.expires < Date.now() || current.tries >= 5) return null;
    right = current.hash === hashCode(userId, code);
    // A right code is used up; a wrong one counts against the five tries.
    return right ? { ...current, expires: 0 } : { ...current, tries: current.tries + 1 };
  });
  if (!right) return false;
  await refuseSecondEmail(userId);
  const { error } = await admin().auth.admin.updateUserById(userId, { email, email_confirm: true });
  if (error) {
    console.error("[ncheta] could not add the email:", error.message);
    // Supabase doesn’t say why. Naming the usual reason is safe: they have shown the address is theirs.
    throw new UserError("We couldn’t add that email. It may already belong to another account.", 409);
  }
  return true;
}

export const supabaseData: Data = {
  async sendCode(target, channel) {
    if (target.kind === "email" && emailReady) return emailCode(target.value);
    const db = await sessionClient();
    const { error } = await db.auth.signInWithOtp(
      target.kind === "email" ? { email: target.value } : { phone: target.value, options: { channel: channel === "sms" ? "sms" : "whatsapp" } },
    );
    if (error) {
      console.error("[ncheta] could not send code:", error.message);
      throw new UserError(error.status === 429 ? WAIT : NOT_SENT, error.status === 429 ? 429 : 502);
    }
  },

  async peekCode() {
    return null;
  },

  async verifyCode(target, code) {
    const db = await sessionClient();
    const { data, error } = await db.auth.verifyOtp(
      target.kind === "email" ? { email: target.value, token: code, type: "email" } : { phone: target.value, token: code, type: "sms" },
    );
    return error || !data.user ? null : profileFor(data.user);
  },

  async currentUser() {
    const db = await sessionClient();
    const { data } = await db.auth.getUser();
    return data.user ? profileFor(data.user) : null;
  },

  async signOut() {
    await (await sessionClient()).auth.signOut();
  },

  async updateProfile(userId, patch) {
    check(await admin().from("profiles").upsert({
      id: userId,
      ...(patch.name !== undefined && { name: patch.name }),
      ...(patch.marketingConsent !== undefined && { marketing_consent: patch.marketingConsent }),
    }));
  },

  // Email codes go through Resend. Without it, and for phone numbers, Supabase sends them itself.
  async sendLinkCode(userId, target) {
    if (target.kind === "email" && emailReady) return emailLinkCode(userId, target.value);
    const db = await sessionClient();
    const { error } = await db.auth.updateUser(target.kind === "email" ? { email: target.value } : { phone: target.value });
    if (error) {
      console.error("[ncheta] could not send code:", error.message);
      throw new UserError(error.status === 429 ? WAIT : error.status === 422 ? "That may already belong to another account." : NOT_SENT, error.status ?? 502);
    }
  },

  async confirmLink(userId, target, code) {
    if (target.kind === "email" && emailReady) return confirmEmailLink(userId, target.value, code);
    const db = await sessionClient();
    const { error } = await db.auth.verifyOtp(
      target.kind === "email" ? { email: target.value, token: code, type: "email_change" } : { phone: target.value, token: code, type: "phone_change" },
    );
    return !error;
  },

  // Their rows in the other tables go with them (see the migrations).
  async deleteUser(userId) {
    const { error } = await admin().auth.admin.deleteUser(userId);
    if (error) throw new Error(`Supabase: ${error.message}`);
  },

  // Photos and albums are read with the service key, limited to the owner asked for. People who were
  // given a link (a book's code, a card, a shared album) have no row-level access of their own.
  async photoRecords(ownerId) {
    const db = admin();
    const rows = await allRows<PhotoRow>((from, to) => db.from("photos").select("*").eq("owner_id", ownerId).order("id").range(from, to));
    return rows.map(toRecord);
  },

  async photoRecord(ownerId, id) {
    if (!UUID.test(id)) return null;
    const db = admin();
    const row = check(await db.from("photos").select("*").eq("id", id).eq("owner_id", ownerId).maybeSingle());
    return row ? toRecord(row as PhotoRow) : null;
  },

  async addPhoto(ownerId, photo) {
    const row = check(await admin().from("photos").insert({
      owner_id: ownerId, kind: photo.kind, content_type: photo.contentType, bytes: photo.bytes,
      file_name: photo.fileName, fingerprint: photo.fingerprint, taken_at: photo.takenAt,
    }).select("*").single());
    return toRecord(row as PhotoRow);
  },

  async finishPhoto(ownerId, id, result) {
    check(await admin().from("photos").update({ bytes: result.bytes, has_thumb: result.hasThumb, ready: true }).eq("id", id).eq("owner_id", ownerId));
  },

  async removePhotos(ownerId, ids) {
    for (const batch of batches(ids)) check(await admin().from("photos").delete().eq("owner_id", ownerId).in("id", batch));
  },

  async albums(ownerId) {
    const db = admin();
    const rows = await allRows<{ id: string; name: string; created_at: string }>((from, to) =>
      db.from("albums").select("id, name, created_at").eq("owner_id", ownerId).order("created_at").range(from, to));
    // Row-level security doesn't narrow this key, so ask only for these albums.
    const links: { album_id: string; photo_id: string }[] = [];
    for (const batch of batches(rows.map((a) => a.id))) {
      links.push(...(await allRows<{ album_id: string; photo_id: string }>((from, to) =>
        db.from("album_photos").select("album_id, photo_id").in("album_id", batch).order("album_id").order("photo_id").range(from, to))));
    }
    return rows.map((a) => ({
      id: a.id,
      name: a.name,
      createdAt: a.created_at,
      photoIds: links.filter((l) => l.album_id === a.id).map((l) => l.photo_id),
    }));
  },

  async createAlbum(ownerId, name) {
    const row = check(await admin().from("albums").insert({ owner_id: ownerId, name }).select("id").single());
    return (row as { id: string }).id;
  },

  async deleteAlbum(ownerId, albumId) {
    check(await admin().from("albums").delete().eq("id", albumId).eq("owner_id", ownerId));
  },

  async addToAlbum(ownerId, albumId, photoIds) {
    await ownedAlbum(ownerId, albumId);
    for (const batch of batches(photoIds)) {
      const owned = check(await admin().from("photos").select("id").eq("owner_id", ownerId).in("id", batch)) ?? [];
      if (owned.length) check(await admin().from("album_photos").upsert(owned.map((p) => ({ album_id: albumId, photo_id: p.id }))));
    }
  },

  async removeFromAlbum(ownerId, albumId, photoIds) {
    await ownedAlbum(ownerId, albumId);
    for (const batch of batches(photoIds)) check(await admin().from("album_photos").delete().eq("album_id", albumId).in("photo_id", batch));
  },

  async bookRecords(ownerId) {
    const db = await sessionClient();
    const rows = await allRows<BookRow>((from, to) =>
      db.from("books").select(BOOK_COLUMNS).eq("owner_id", ownerId).order("updated_at", { ascending: false }).range(from, to));
    return rows.map(toBook);
  },

  async bookRecord(ownerId, id) {
    if (!UUID.test(id)) return null;
    const db = await sessionClient();
    const row = check(await db.from("books").select(`${BOOK_COLUMNS}, book`).eq("id", id).eq("owner_id", ownerId).maybeSingle()) as (BookRow & { book: unknown }) | null;
    return row ? { ...toBook(row), book: row.book } : null;
  },

  async addBook(ownerId, content) {
    const row = check(await admin().from("books").insert({ owner_id: ownerId, ...content }).select(BOOK_COLUMNS).single());
    return toBook(row as BookRow);
  },

  async updateBook(ownerId, id, content) {
    if (!UUID.test(id)) return null;
    const row = check(await admin().from("books").update({ ...content, updated_at: new Date().toISOString() }).eq("id", id).eq("owner_id", ownerId).select(BOOK_COLUMNS).maybeSingle());
    return row ? toBook(row as BookRow) : null;
  },

  async removeBook(ownerId, id) {
    check(await admin().from("books").delete().eq("id", id).eq("owner_id", ownerId));
  },
};
