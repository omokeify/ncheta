// What the phone designer does to a book, on top of the Studio's own model.
import {
  type Book, type Item, type LayoutId, type Side, type Spread, type TemplateId, LAYOUTS, TEMPLATES,
  applyTemplate, autoFill, blankPage, editPage, emptyBook, isFront, newId, setLayout, setSlot, slotCount,
} from "@/components/studio/model";

export const MIN_PAGES = 20;
/** The most the shop prints. */
export const MAX_PAGES = 80;

export const suggestedPages = (photos: number) => Math.min(MAX_PAGES, Math.max(MIN_PAGES, Math.ceil((photos * 1.1) / 2) * 2));

/** One of the usual layouts for a number of photos. */
const USUAL: Record<number, LayoutId> = { 1: "full", 2: "pair", 3: "heroLeft", 4: "grid4", 5: "mosaic5", 6: "grid6" };

/** A new book on the chosen template, with the chosen photos shared out over its pages. */
export function newBook({ title, template, pages, photoIds, binding }: { title: string; template: TemplateId; pages: number; photoIds: string[]; binding: "soft" | "hard" }): Book {
  let book = emptyBook(title, template);
  const spreads: Spread[] = Array.from({ length: pages / 2 + 1 }, (_, i) => book.spreads[i] ?? { id: newId(), pages: [blankPage(), blankPage()] });
  book = applyTemplate({ ...book, spreads }, template);
  book = editPage(book, 0, [0], (p) => setLayout(p, "portrait"));

  // With fewer photos than the template has room for, give each page fewer, so none is left bare.
  const inner = photoIds.length - 2; // the front and back covers take one each
  const sides = (book.spreads.length - 1) * 2;
  const room = book.spreads.slice(1).reduce((n, s) => n + slotCount(s.pages[0]) + slotCount(s.pages[1]), 0);
  if (inner > 0 && inner < room) {
    let left = inner;
    let rest = sides;
    book = {
      ...book,
      spreads: book.spreads.map((s, i) =>
        i === 0
          ? s
          : {
              ...s,
              pages: s.pages.map((p) => {
                const quota = Math.min(6, Math.ceil(left / rest--));
                left -= quota;
                if (!quota || slotCount(p) === quota) return p;
                return setLayout(p, TEMPLATES[template].rhythm.find((id) => LAYOUTS[id].cells.length === quota) ?? USUAL[quota]);
              }) as Spread["pages"],
            },
      ),
    };
  }

  book = { ...book, photoIds, binding };
  // The back cover is filled too, with the second photo; `autoFill` leaves it alone.
  if (photoIds.length > 1) book = editPage(book, 0, [0], (p) => setSlot(p, 0, photoIds[1]));
  return autoFill(book);
}

/* ---------- Places a photo can be ---------- */

/** A space in a page's layout, or a photo box placed freely on it. */
export type Place = { spread: number; side: Side } & ({ slot: number; item?: never } | { item: string; slot?: never });

export function photoAt(book: Book, at: Place): string | null {
  const page = book.spreads[at.spread]?.pages[at.side];
  if (!page) return null;
  return (at.item === undefined ? page.photos[at.slot] : page.items?.find((i) => i.key === at.item)?.photo) ?? null;
}

export function putPhoto(book: Book, at: Place, photo: string | null): Book {
  const next = editPage(book, at.spread, [at.side], (p) =>
    at.item === undefined ? setSlot(p, at.slot, photo) : { ...p, items: p.items?.map((i) => (i.key === at.item ? { ...i, photo } : i)) },
  );
  return !photo || next.photoIds.includes(photo) ? next : { ...next, photoIds: [photo, ...next.photoIds] };
}

export const swapPhotos = (book: Book, a: Place, b: Place) => putPhoto(putPhoto(book, b, photoAt(book, a)), a, photoAt(book, b));

export const samePlace = (a: Place, b: Place) => a.spread === b.spread && a.side === b.side && a.slot === b.slot && a.item === b.item;

export const editItem = (book: Book, spread: number, side: Side, key: string, change: (i: Item) => Item | null) =>
  editPage(book, spread, [side], (p) => ({ ...p, items: p.items?.flatMap((i) => (i.key === key ? (change(i) ?? []) : i)) }));

/** Every place on a spread that shows a photo or waits for one. */
export function places(book: Book, spread: number): Place[] {
  return book.spreads[spread].pages.flatMap((p, side): Place[] => [
    ...Array.from({ length: isFront(spread, side as Side) ? 1 : slotCount(p) }, (_, slot) => ({ spread, side: side as Side, slot })),
    ...(p.items ?? []).flatMap((i) => (i.kind === "photo" ? [{ spread, side: side as Side, item: i.key }] : [])),
  ]);
}

export const allPlaces = (book: Book) => book.spreads.flatMap((_, i) => places(book, i));

/* ---------- Pages ---------- */

export function addPages(book: Book, after: number): Book {
  const bg = TEMPLATES[book.template].page;
  const spreads = [...book.spreads];
  spreads.splice(after + 1, 0, { id: newId(), pages: [blankPage("pair", bg), blankPage("full", bg)] });
  return { ...book, spreads };
}

export function copyPages(book: Book, index: number): Book {
  const spreads = [...book.spreads];
  spreads.splice(index + 1, 0, { ...structuredClone(book.spreads[index]), id: newId() });
  return { ...book, spreads };
}

export function movePages(book: Book, from: number, to: number): Book {
  const spreads = [...book.spreads];
  spreads.splice(to, 0, ...spreads.splice(from, 1));
  return { ...book, spreads };
}
