// Development stand-in for Supabase: one JSON file in .data/. Not for real people's data.
import "server-only";
import { createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import type { Target, User } from "@/lib/library";
import { UserError } from "../config";
import type { BookRecord, Data, PhotoRecord } from "./types";

const DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "db.json");
const SESSION = "ncheta_session";
const SESSION_DAYS = 30;
const CODE_MINUTES = 10;
const RESEND_SECONDS = 30;
const MAX_ATTEMPTS = 5;

type Db = {
  secret: string;
  users: User[];
  codes: Record<string, { code: string; expires: number; sentAt: number; attempts: number }>;
  photos: (PhotoRecord & { ownerId: string })[];
  albums: { id: string; ownerId: string; name: string; createdAt: string; photoIds: string[] }[];
  // Absent in files written before books were saved to accounts.
  books?: (BookRecord & { ownerId: string; book: unknown })[];
};

const bookSummary = ({ id, title, pages, updatedAt }: BookRecord): BookRecord => ({ id, title, pages, updatedAt });

async function load(): Promise<Db> {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (error) {
    // Only a missing file means "start empty"; a damaged one must not be silently replaced.
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { secret: randomBytes(32).toString("hex"), users: [], codes: {}, photos: [], albums: [] };
  }
}

// Changes are applied one at a time so parallel uploads don't overwrite each other.
const shared = globalThis as unknown as { nchetaDbQueue?: Promise<unknown> };

function change<T>(apply: (db: Db) => T): Promise<T> {
  const run = (shared.nchetaDbQueue ?? Promise.resolve()).then(async () => {
    const db = await load();
    const result = apply(db);
    await mkdir(DIR, { recursive: true });
    await writeFile(FILE + ".tmp", JSON.stringify(db, null, 1), "utf8");
    await rename(FILE + ".tmp", FILE);
    return result;
  });
  shared.nchetaDbQueue = run.catch(() => {});
  return run;
}

async function read(): Promise<Db> {
  await shared.nchetaDbQueue;
  return load();
}

const keyOf = (t: Target) => `${t.kind}:${t.value}`;
const sign = (secret: string, body: string) => createHmac("sha256", secret).update(body).digest("base64url");

async function sessionUserId(secret: string): Promise<string | null> {
  const [userId, expires, signature] = (await cookies()).get(SESSION)?.value.split(".") ?? [];
  if (!signature || Number(expires) < Date.now()) return null;
  const expected = Buffer.from(sign(secret, `${userId}.${expires}`));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected) ? userId : null;
}

export const localData: Data = {
  async sendCode(target) {
    const code = await change((db) => {
      const now = Date.now();
      const last = db.codes[keyOf(target)];
      if (last && now - last.sentAt < RESEND_SECONDS * 1000) throw new UserError("Please wait a moment before asking for another code.", 429);
      const next = String(randomInt(0, 1_000_000)).padStart(6, "0");
      db.codes[keyOf(target)] = { code: next, expires: now + CODE_MINUTES * 60_000, sentAt: now, attempts: 0 };
      return next;
    });
    console.log(`[ncheta] log-in code for ${target.value}: ${code}`);
  },

  async peekCode(target) {
    return (await read()).codes[keyOf(target)]?.code ?? null;
  },

  async verifyCode(target, code) {
    const result = await change((db) => {
      const entry = db.codes[keyOf(target)];
      if (!entry || entry.expires < Date.now() || entry.attempts >= MAX_ATTEMPTS) return null;
      if (entry.code !== code) {
        entry.attempts += 1;
        return null;
      }
      delete db.codes[keyOf(target)];
      let user = db.users.find((u) => u[target.kind] === target.value);
      if (!user) {
        user = { id: randomUUID(), phone: null, email: null, name: "", marketingConsent: false, [target.kind]: target.value };
        db.users.push(user);
      }
      return { user, secret: db.secret };
    });
    if (!result) return null;
    const body = `${result.user.id}.${Date.now() + SESSION_DAYS * 86_400_000}`;
    (await cookies()).set(SESSION, `${body}.${sign(result.secret, body)}`, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DAYS * 86_400,
    });
    return result.user;
  },

  async currentUser() {
    const db = await read();
    const id = await sessionUserId(db.secret);
    return db.users.find((u) => u.id === id) ?? null;
  },

  async signOut() {
    (await cookies()).delete(SESSION);
  },

  async updateProfile(userId, patch) {
    await change((db) => {
      const user = db.users.find((u) => u.id === userId);
      if (user) Object.assign(user, patch);
    });
  },

  async sendLinkCode(userId, target) {
    if ((await read()).users.some((u) => u.id !== userId && u[target.kind] === target.value)) {
      throw new UserError("That already belongs to another account.", 409);
    }
    await localData.sendCode(target, target.kind === "email" ? "email" : "whatsapp");
  },

  async confirmLink(userId, target, code) {
    return change((db) => {
      const entry = db.codes[keyOf(target)];
      if (!entry || entry.expires < Date.now() || entry.attempts >= MAX_ATTEMPTS) return false;
      if (entry.code !== code) {
        entry.attempts += 1;
        return false;
      }
      delete db.codes[keyOf(target)];
      const user = db.users.find((u) => u.id === userId);
      if (!user || db.users.some((u) => u.id !== userId && u[target.kind] === target.value)) return false;
      user[target.kind] = target.value;
      return true;
    });
  },

  async deleteUser(userId) {
    await change((db) => {
      db.users = db.users.filter((u) => u.id !== userId);
    });
  },

  async photoRecords(ownerId) {
    return (await read()).photos.filter((p) => p.ownerId === ownerId);
  },

  async photoRecord(ownerId, id) {
    return (await read()).photos.find((p) => p.id === id && p.ownerId === ownerId) ?? null;
  },

  async addPhoto(ownerId, photo) {
    return change((db) => {
      const record = { ...photo, id: randomUUID(), ownerId, hasThumb: false, ready: false, createdAt: new Date().toISOString() };
      db.photos.push(record);
      return record;
    });
  },

  async finishPhoto(ownerId, id, result) {
    await change((db) => {
      const photo = db.photos.find((p) => p.id === id && p.ownerId === ownerId);
      if (photo) Object.assign(photo, result, { ready: true });
    });
  },

  async removePhotos(ownerId, ids) {
    await change((db) => {
      db.photos = db.photos.filter((p) => p.ownerId !== ownerId || !ids.includes(p.id));
      for (const album of db.albums) {
        if (album.ownerId === ownerId) album.photoIds = album.photoIds.filter((id) => !ids.includes(id));
      }
    });
  },

  async albums(ownerId) {
    return (await read()).albums.filter((a) => a.ownerId === ownerId);
  },

  async createAlbum(ownerId, name) {
    return change((db) => {
      const id = randomUUID();
      db.albums.push({ id, ownerId, name, createdAt: new Date().toISOString(), photoIds: [] });
      return id;
    });
  },

  async deleteAlbum(ownerId, albumId) {
    await change((db) => {
      db.albums = db.albums.filter((a) => a.ownerId !== ownerId || a.id !== albumId);
    });
  },

  async addToAlbum(ownerId, albumId, photoIds) {
    await change((db) => {
      const album = db.albums.find((a) => a.id === albumId && a.ownerId === ownerId);
      if (!album) throw new UserError("That album no longer exists.", 404);
      const owned = photoIds.filter((id) => db.photos.some((p) => p.id === id && p.ownerId === ownerId));
      album.photoIds = [...new Set([...album.photoIds, ...owned])];
    });
  },

  async removeFromAlbum(ownerId, albumId, photoIds) {
    await change((db) => {
      const album = db.albums.find((a) => a.id === albumId && a.ownerId === ownerId);
      if (album) album.photoIds = album.photoIds.filter((id) => !photoIds.includes(id));
    });
  },

  async bookRecords(ownerId) {
    const mine = ((await read()).books ?? []).filter((b) => b.ownerId === ownerId);
    return mine.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map(bookSummary);
  },

  async bookRecord(ownerId, id) {
    const found = (await read()).books?.find((b) => b.id === id && b.ownerId === ownerId);
    return found ? { ...bookSummary(found), book: found.book } : null;
  },

  async addBook(ownerId, content) {
    return change((db) => {
      const record = { ...content, id: randomUUID(), ownerId, updatedAt: new Date().toISOString() };
      (db.books ??= []).push(record);
      return bookSummary(record);
    });
  },

  async updateBook(ownerId, id, content) {
    return change((db) => {
      const found = db.books?.find((b) => b.id === id && b.ownerId === ownerId);
      if (!found) return null;
      Object.assign(found, content, { updatedAt: new Date().toISOString() });
      return bookSummary(found);
    });
  },

  async removeBook(ownerId, id) {
    await change((db) => {
      db.books = db.books?.filter((b) => b.id !== id || b.ownerId !== ownerId);
    });
  },
};
