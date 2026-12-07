// A small document store for the shop: one Supabase table, or .data/shop.json in development.
// Only the server reaches it, so every caller must check who is asking.
import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { UserError, localAllowed, supabaseConfig } from "../config";

export type Collection = "settings" | "history" | "books" | "orders" | "addresses" | "notifications" | "staff" | "customers" | "waitlist" | "codes" | "notes" | "prefs" | "shares" | "events" | "handoffs" | "cards" | "broadcasts" | "optouts" | "activity" | "discounts" | "blocked" | "templates";

interface Store {
  get<T>(collection: Collection, id: string): Promise<T | null>;
  list<T>(collection: Collection, ownerId?: string): Promise<T[]>;
  /** Read, change and write as one step. Return null from `change` to leave things as they are. */
  update<T>(collection: Collection, id: string, change: (current: T | null) => T | null, ownerId?: string): Promise<T | null>;
  remove(collection: Collection, id: string): Promise<void>;
}

/* ---------- Local file ---------- */

type Row = { ownerId: string | null; data: unknown };
type File = Partial<Record<Collection, Record<string, Row>>>;

const DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "shop.json");
const shared = globalThis as unknown as { nchetaShopQueue?: Promise<unknown> };

async function load(): Promise<File> {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return {};
  }
}

function queued<T>(work: (file: File) => { result: T; changed: boolean }): Promise<T> {
  const run = (shared.nchetaShopQueue ?? Promise.resolve()).then(async () => {
    const file = await load();
    const { result, changed } = work(file);
    if (changed) {
      await mkdir(DIR, { recursive: true });
      await writeFile(FILE + ".tmp", JSON.stringify(file, null, 1), "utf8");
      await rename(FILE + ".tmp", FILE);
    }
    return result;
  });
  shared.nchetaShopQueue = run.catch(() => {});
  return run;
}

const local: Store = {
  get: <T,>(c: Collection, id: string) => queued((f) => ({ result: (f[c]?.[id]?.data as T) ?? null, changed: false })),
  list: <T,>(c: Collection, ownerId?: string) =>
    queued((f) => ({ result: Object.values(f[c] ?? {}).filter((r) => !ownerId || r.ownerId === ownerId).map((r) => r.data as T), changed: false })),
  update: <T,>(c: Collection, id: string, change: (current: T | null) => T | null, ownerId?: string) =>
    queued((f) => {
      const rows = (f[c] ??= {});
      const next = change((rows[id]?.data as T) ?? null);
      if (next !== null) rows[id] = { ownerId: ownerId ?? rows[id]?.ownerId ?? null, data: next };
      return { result: next, changed: next !== null };
    }),
  remove: (c, id) => queued((f) => ({ result: undefined, changed: !!f[c]?.[id] && delete f[c]![id] })),
};

/* ---------- Supabase ---------- */

const db = () => createClient(supabaseConfig!.url, supabaseConfig!.serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

function check<T>({ data, error }: { data: T; error: { message: string } | null }): T {
  if (error) throw new Error(`Supabase: ${error.message}`);
  return data;
}

const remote: Store = {
  async get<T>(c: Collection, id: string) {
    const row = check(await db().from("shop_docs").select("data").eq("collection", c).eq("id", id).maybeSingle());
    return (row?.data as T) ?? null;
  },
  async list<T>(c: Collection, ownerId?: string) {
    const out: T[] = [];
    for (let from = 0; ; from += 1000) {
      let query = db().from("shop_docs").select("data").eq("collection", c).order("id").range(from, from + 999);
      if (ownerId) query = query.eq("owner_id", ownerId);
      const rows = check(await query) ?? [];
      out.push(...rows.map((r) => r.data as T));
      if (rows.length < 1000) return out;
    }
  },
  async update<T>(c: Collection, id: string, change: (current: T | null) => T | null, ownerId?: string) {
    // Each write names the version it read, so two changes at once can't silently overwrite each other.
    for (let attempt = 0; attempt < 5; attempt++) {
      const row = check(await db().from("shop_docs").select("data, version").eq("collection", c).eq("id", id).maybeSingle());
      const next = change((row?.data as T) ?? null);
      if (next === null) return null;
      if (!row) {
        const { error } = await db().from("shop_docs").insert({ collection: c, id, owner_id: ownerId ?? null, data: next });
        if (!error) return next;
        if (error.code !== "23505") throw new Error(`Supabase: ${error.message}`);
      } else {
        const written = check(await db().from("shop_docs").update({ data: next, version: row.version + 1 })
          .eq("collection", c).eq("id", id).eq("version", row.version).select("id"));
        if (written?.length) return next;
      }
    }
    throw new UserError("That was changed by someone else just now. Please try again.", 409);
  },
  async remove(c, id) {
    check(await db().from("shop_docs").delete().eq("collection", c).eq("id", id));
  },
};

export function store(): Store {
  if (supabaseConfig) return remote;
  if (localAllowed) return local;
  throw new UserError("Ordering isn’t set up on this site yet.", 503);
}
