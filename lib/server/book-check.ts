// Whether a book from the browser can be drawn. Every name in it that the drawing code looks up
// must exist, or the pages that show a saved or ordered book would fail.
import { FONTS, PATTERNS, STICKERS } from "../../components/studio/assets";
import { LINES, SHAPES } from "../../components/studio/elements";
import { FILTERS, GRAPHICS, LAYOUTS, TEMPLATES } from "../../components/studio/model";
import { artId, cleanTemplate } from "./shop/templates";

type Loose = Record<string, unknown>;

export const isObject = (v: unknown): v is Loose => typeof v === "object" && v !== null && !Array.isArray(v);

const named = (table: object, name: unknown) => typeof name === "string" && Object.hasOwn(table, name);
const unsetOr = (table: object, name: unknown) => name === undefined || name === null || named(table, name);
const words = (v: unknown) => v === undefined || v === null || typeof v === "string";

const stickers = new Set<unknown>(Object.values(STICKERS).flat());
const marks = new Set<unknown>(GRAPHICS.map((g) => g.id).filter((id) => id !== "corners"));

function itemOk(item: unknown) {
  if (!isObject(item) || typeof item.key !== "string" || !words(item.text)) return false;
  switch (item.kind) {
    case "text":
    case "rect":
    case "ellipse":
    case "qr":
      return true;
    case "shape":
      return named(SHAPES, item.name);
    case "line":
      return named(LINES, item.name) && typeof item.fill === "string";
    case "photo":
      return unsetOr(SHAPES, item.name);
    case "sticker":
      return stickers.has(item.name);
    case "mark":
      return marks.has(item.name);
    default:
      return false;
  }
}

/** A template the team made: its id, and the look the book carries, which must be one the console could have saved. */
function teamLook(book: Loose) {
  if (typeof book.template !== "string" || !/^team-[0-9a-f]{8}$/.test(book.template) || !isObject(book.look)) return false;
  try {
    cleanTemplate(book.look);
    return true;
  } catch {
    return false;
  }
}

const artOk = (v: unknown) => v === undefined || (typeof v === "string" && artId(v) !== null);

const pageOk = (p: unknown) =>
  isObject(p) && artOk(p.art) && named(LAYOUTS, p.layout) && unsetOr(PATTERNS, p.pattern) && typeof p.bg === "string" && words(p.caption) &&
  Array.isArray(p.photos) && Array.isArray(p.graphics) && (p.items === undefined || (Array.isArray(p.items) && p.items.every(itemOk)));

export function drawable(book: unknown, maxSpreads: number): book is Loose {
  if (!isObject(book) || typeof book.title !== "string" || !words(book.kicker) || !words(book.spine)) return false;
  if (!(named(TEMPLATES, book.template) || teamLook(book)) || !unsetOr(FONTS, book.font) || !Array.isArray(book.photoIds)) return false;
  if (book.crops !== undefined && !(isObject(book.crops) && Object.values(book.crops).every((c) => isObject(c) && unsetOr(FILTERS, c.filter)))) return false;
  const { spreads } = book;
  return (
    Array.isArray(spreads) && spreads.length >= 2 && spreads.length <= maxSpreads &&
    spreads.every((s) => isObject(s) && Array.isArray(s.pages) && s.pages.length === 2 && s.pages.every(pageOk))
  );
}

/**
 * Makes a stored book drawable, putting a plain stand-in or nothing where it names something unknown.
 * Null when it is not a book at all. Books saved before the check above may need this.
 */
export function repaired(book: unknown): Loose | null {
  if (!isObject(book) || !Array.isArray(book.spreads) || !book.spreads.every((s) => isObject(s) && Array.isArray(s.pages) && s.pages.every(isObject))) return null;
  const list = (v: unknown) => (Array.isArray(v) ? v : []);
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const crops = isObject(book.crops) ? book.crops : {};
  return {
    ...book,
    title: text(book.title),
    kicker: text(book.kicker),
    spine: text(book.spine),
    template: named(TEMPLATES, book.template) || teamLook(book) ? book.template : Object.keys(TEMPLATES)[0],
    look: named(TEMPLATES, book.template) || !teamLook(book) ? undefined : book.look,
    font: named(FONTS, book.font) ? book.font : undefined,
    photoIds: list(book.photoIds),
    crops: Object.fromEntries(Object.entries(crops).flatMap(([id, c]) => (isObject(c) ? [[id, unsetOr(FILTERS, c.filter) ? c : { ...c, filter: undefined }]] : []))),
    spreads: book.spreads.map((s) => ({
      ...s,
      pages: (s.pages as Loose[]).map((p) => ({
        ...p,
        layout: named(LAYOUTS, p.layout) ? p.layout : "full",
        art: artOk(p.art) ? p.art : undefined,
        pattern: named(PATTERNS, p.pattern) ? p.pattern : undefined,
        bg: typeof p.bg === "string" ? p.bg : "#FFFFFF",
        caption: typeof p.caption === "string" ? p.caption : null,
        photos: list(p.photos),
        graphics: list(p.graphics),
        items: p.items === undefined ? undefined : list(p.items).filter(itemOk),
      })),
    })),
  };
}
