// Where it is safe to print, and what to look at before a book is ordered.

import { type Book, type Photo, type Side, holdsWords, isFront, slotCount } from "./model";

// In page units (0.7 mm each). Provisional: the printer has not yet given its page size,
// bleed or binding margins. Change them here and the guides and the check follow.

/** Words and codes closer than this to a trimmed edge may be cut. */
export const SAFE = 10;
/** Words and codes closer than this to the fold may disappear into the binding. */
export const FOLD = 10;

export type Problem = { spread: number; side: Side; text: string };

/** The width and height a box takes up on the page once turned. */
export function extent(w: number, h: number, turn: number) {
  const angle = (turn * Math.PI) / 180;
  const cos = Math.abs(Math.cos(angle));
  const sin = Math.abs(Math.sin(angle));
  return { w: w * cos + h * sin, h: w * sin + h * cos };
}

const many = (n: number, one: string, more: string) => (n === 1 ? one : `${n} ${more}`);

export function checkBook(book: Book, photos: Map<string, Photo>): Problem[] {
  const problems: Problem[] = [];
  const add = (spread: number, side: Side, text: string) => problems.push({ spread, side, text });

  if (!book.title.trim()) add(0, 1, "The cover has no title.");
  if (book.kicker === "Date · Place") add(0, 1, "The cover still says “Date · Place”.");

  book.spreads.forEach((s, i) =>
    s.pages.forEach((page, n) => {
      const side = n as Side;
      // Every space counts, including those on a page that has never been given a photo.
      const slots = isFront(i, side) ? 1 : slotCount(page);
      const shown = [
        ...Array.from({ length: slots }, (_, slot) => page.photos[slot]),
        ...(page.items ?? []).flatMap((item) => (item.kind === "photo" ? [item.photo] : [])),
      ];
      const empty = shown.filter((id) => !id || !photos.has(id)).length;
      if (empty) add(i, side, many(empty, "An empty photo space.", "empty photo spaces."));
      const low = shown.filter((id) => id && photos.get(id)?.low).length;
      if (low) add(i, side, many(low, "A photo may print blurry.", "photos may print blurry."));

      let near = 0;
      for (const item of page.items ?? []) {
        const words = holdsWords(item);
        // Pictures and shapes may run off the page on purpose. Words and codes may not.
        if (!(words && item.text) && item.kind !== "qr") continue;
        // Only the front cover has no fold beside it; its other edges are trimmed all the same.
        const fold = i > 0 ? FOLD : SAFE;
        const left = side === 1 && !isFront(i, side) ? fold : SAFE;
        const right = side === 0 && i > 0 ? fold : SAFE;
        const size = extent(item.w, item.h, item.turn);
        const x = item.x + item.w / 2;
        const y = item.y + item.h / 2;
        // Half a unit of grace, for things placed right on the line.
        if (x - size.w / 2 < left - 0.5 || x + size.w / 2 > 400 - right + 0.5 || y - size.h / 2 < SAFE - 0.5 || y + size.h / 2 > 300 - SAFE + 0.5) near++;
      }
      if (near) add(i, side, many(near, "Words or a code are too close to the edge or fold.", "words or codes are too close to the edge or fold."));
    }),
  );

  return problems;
}
