// The print specification. The designers' warnings and guides and the print files all read it
// from here, so when the printer confirms their figures, change them here only.
import { type Book, type Page, type Side, LAYOUTS, TEMPLATES, isFront, slotCount } from "../components/studio/model";

export const PRINT = {
  /** One page unit on screen is this many millimetres: a 400 × 300 page is 280 × 210. */
  unit: 0.7,
  trim: { width: 280, height: 210 },
  bleed: 3,
  /** Words and faces stay this far inside the cut edge, and this far from the binding. */
  safe: 10,
  gutter: 15,
  /** Photos are placed at up to `maxDpi`; below `warnDpi` they may print blurry. */
  maxDpi: 300,
  warnDpi: 200,
  // To be confirmed by the printer.
  cover: {
    /** Extra on every outer edge of the cover sheet: bleed, or the wrap round hard boards. */
    soft: 3,
    hard: 18,
    /** Thickness of one leaf (two pages) of the inside paper. */
    leaf: 0.15,
    /** What two hard boards add to the spine. */
    boards: 4,
  },
};

/** The margins in page units, rounded outwards. */
export const SAFE_UNITS = Math.ceil(PRINT.safe / PRINT.unit);
export const GUTTER_UNITS = Math.ceil(PRINT.gutter / PRINT.unit);

export type Binding = "soft" | "hard";

const tenth = (n: number) => Math.round(n * 10) / 10;

export const spineMm = (pages: number, binding: Binding) => tenth((pages / 2) * PRINT.cover.leaf + (binding === "hard" ? PRINT.cover.boards : 0));

export const pageSheet = { width: PRINT.trim.width + PRINT.bleed * 2, height: PRINT.trim.height + PRINT.bleed * 2 };

/** One flat sheet: back, spine, front. */
export function coverSheet(pages: number, binding: Binding) {
  const edge = PRINT.cover[binding];
  const spine = spineMm(pages, binding);
  return { edge, spine, width: tenth(PRINT.trim.width * 2 + spine + edge * 2), height: PRINT.trim.height + edge * 2 };
}

/* ---------- Sharpness ---------- */

export type Size = { width: number; height: number };

/** Dots per inch of a photo filling a space measured in page units. */
export function dpiAt(photo: Size, space: Size, zoom = 1) {
  const mmPerPixel = Math.max((space.width * PRINT.unit) / photo.width, (space.height * PRINT.unit) / photo.height) * zoom;
  return 25.4 / mmPerPixel;
}

const tracks = (template: string) => template.split(" ").map(parseFloat);

/** The length of `span` tracks from `start`, in a box with gaps. */
function length(sizes: number[], start: number, span: number, box: number, gap: number) {
  const each = (box - gap * (sizes.length - 1)) / sizes.reduce((a, b) => a + b, 0);
  return sizes.slice(start - 1, start - 1 + span).reduce((a, b) => a + b, 0) * each + gap * (span - 1);
}

/** How big the front cover's photo is in each cover design (see studio.css). */
const COVER_SPACE = { arch: [150, 220], circle: [176, 176], frame: [220, 166], full: [400, 300], split: [400, 190], oval: [168, 220], window: [352, 166], band: [400, 160], column: [188, 300] };

/** The size, in page units, of one of a layout's photo spaces. Close enough to judge sharpness by. */
function slotSize(page: Page, back: boolean, slot: number): Size {
  const layout = LAYOUTS[page.layout];
  const gap = layout.bleed ? 2 : 10;
  const foot = layout.bleed ? 0 : back || page.qr ? 64 : page.caption ? 24 : 0;
  const box = layout.bleed ? { width: 400, height: 300 } : { width: 356, height: 256 - foot };
  const [column, row, columns = 1, rows = 1] = layout.cells[slot];
  let width = length(tracks(layout.cols), column, columns, box.width, gap);
  let height = length(tracks(layout.rows), row, rows, box.height, gap);
  if (layout.shape === "circle") width = height = Math.min(width, height);
  if (layout.shape === "polaroid") (width -= 16), (height -= 38);
  return { width, height };
}

/** Every photo on a page and the size of the space it is in. */
export function placed(book: Book, spread: number, side: Side): { id: string; space: Size }[] {
  const page = book.spreads[spread].pages[side];
  const front = isFront(spread, side);
  const [width, height] = COVER_SPACE[page.coverStyle ?? TEMPLATES[book.template].style];
  const slots = front
    ? page.photos[0] ? [{ id: page.photos[0], space: { width, height } }] : []
    : Array.from({ length: slotCount(page) }, (_, slot) => slot).flatMap((slot) => {
        const id = page.photos[slot];
        return id ? [{ id, space: slotSize(page, spread === 0, slot) }] : [];
      });
  const boxes = (page.items ?? []).flatMap((i) => (i.kind === "photo" && i.photo ? [{ id: i.photo, space: { width: i.w, height: i.h } }] : []));
  return [...slots, ...boxes];
}

/** Photos that fall short of `warnDpi` somewhere in the book. `sizes` holds those measured so far, in pixels. */
export function blurryPhotos(book: Book, sizes: ReadonlyMap<string, Size>) {
  const found = new Set<string>();
  book.spreads.forEach((s, i) =>
    s.pages.forEach((_, side) => {
      for (const { id, space } of placed(book, i, side as Side)) {
        const size = sizes.get(id);
        if (size && dpiAt(size, space, book.crops?.[id]?.zoom ?? 1) < PRINT.warnDpi) found.add(id);
      }
    }),
  );
  return found;
}

/** Before a photo has a place: too small even for a quarter of a page. */
export const tooSmall = (photo: Size) => dpiAt(photo, { width: 200, height: 150 }) < PRINT.warnDpi;
