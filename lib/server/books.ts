// Saved books. Every function acts only for the given owner.
import "server-only";
import type { Book } from "@/components/studio/model";
import { drawable, isObject, repaired } from "./book-check";
import { UserError } from "./config";
import { data, type BookContent, type BookRecord } from "./data";

export type BookSummary = BookRecord;
export type SavedBook = BookRecord & { book: Book };

const MAX_BOOKS = 50;
// A server action takes at most 1 MB, so a book must stay under it.
const MAX_CHARACTERS = 900_000;
const MAX_SPREADS = 51;

export function listBooks(ownerId: string): Promise<BookSummary[]> {
  return data().bookRecords(ownerId);
}

export async function getBook(ownerId: string, id: string): Promise<SavedBook | null> {
  const record = await data().bookRecord(ownerId, id);
  const book = record && repaired(record.book);
  return book ? ({ ...record, book } as unknown as SavedBook) : null;
}

/** Saves a new book when `id` is null. */
export async function saveBook(ownerId: string, id: string | null, input: unknown): Promise<BookSummary> {
  const content = await prepare(ownerId, input);
  if (id === null) {
    if ((await listBooks(ownerId)).length >= MAX_BOOKS) throw new UserError(`You can keep up to ${MAX_BOOKS} books.`, 413);
    return data().addBook(ownerId, content);
  }
  const saved = await data().updateBook(ownerId, id, content);
  if (!saved) throw new UserError("That book no longer exists.", 404);
  return saved;
}

/* ---------- Checking what the browser sends ---------- */

// Colours are drawn into SVG, so anything that is not a plain colour is dropped.
const COLOUR_KEYS = /^(fill|back|bg|ink|accent|colour|.+Colour)$/;
const COLOUR = /^#[0-9a-f]{3,8}$/i;

function safe(value: unknown, depth = 0): unknown {
  if (depth > 12) throw new UserError("That book couldn’t be read.");
  if (Array.isArray(value)) return value.map((v) => safe(v, depth + 1));
  if (!isObject(value)) return value;
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, v]) => {
      if (typeof v === "string" && COLOUR_KEYS.test(key) && !COLOUR.test(v)) return [];
      // `colours` swaps one drawn colour for another.
      if (key === "colours" && isObject(v)) return [[key, Object.fromEntries(Object.entries(v).filter(([from, to]) => COLOUR.test(from) && typeof to === "string" && COLOUR.test(to)))]];
      return [[key, safe(v, depth + 1)]];
    }),
  );
}

/** Keeps only photos that are in the owner's library, so an ordered copy can always be printed. */
async function prepare(ownerId: string, input: unknown): Promise<BookContent> {
  const text = JSON.stringify(input ?? null);
  if (text.length > MAX_CHARACTERS) throw new UserError("This book has too much in it to save. Remove some pages or items.", 413);
  const book = safe(JSON.parse(text));
  if (!drawable(book, MAX_SPREADS)) throw new UserError("That book couldn’t be read.");

  const mine = new Set((await data().photoRecords(ownerId)).filter((p) => p.ready && p.kind === "image").map((p) => p.id));
  const own = (id: unknown) => (typeof id === "string" && mine.has(id) ? id : null);
  const checked = book as unknown as Book;
  const clean: Book = {
    ...checked,
    title: checked.title.slice(0, 80),
    photoIds: checked.photoIds.filter(own),
    crops: Object.fromEntries(Object.entries(checked.crops ?? {}).filter(([id]) => own(id))),
    spreads: checked.spreads.map((s) => ({
      ...s,
      pages: s.pages.map((p) => ({
        ...p,
        photos: p.photos.map(own),
        ...(p.items ? { items: p.items.map((item) => (item.kind === "photo" ? { ...item, photo: own(item.photo) } : item)) } : {}),
      })) as typeof s.pages,
    })),
  };
  return { title: clean.title.trim() || "Untitled book", pages: (clean.spreads.length - 1) * 2, book: clean };
}
