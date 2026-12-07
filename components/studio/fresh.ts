// Books made before the Studio started blank still hold a layout's empty photo spaces on every
// page. One that nothing has been put in is opened blank, like a new book.
import { type Book, type Spread } from "./model";

const touched = (book: Book) =>
  book.photoIds.length > 0 ||
  book.spreads.some((s) => s.pages.some((p) => p.photos.some(Boolean) || p.items?.length || p.board || (p.layout !== "blank" && p.caption && s !== book.spreads[0])));

export function blankIfEmpty(book: Book): Book {
  if (touched(book) || book.spreads.every((s) => s.pages.every((p) => p.layout === "blank"))) return book;
  return {
    ...book,
    spreads: book.spreads.map((s, i) => ({ ...s, pages: s.pages.map((p) => ({ ...p, layout: "blank" as const, caption: i === 0 ? p.caption : null })) as Spread["pages"] })),
  };
}
