"use client";

// Draws pages at a fixed size (400 × 300, the 28 × 21 cm shape). The stage, thumbnails,
// page grid and preview all scale the same drawing, so they always agree.

import type { CSSProperties, DragEvent, PointerEvent } from "react";
import { FONTS, patternImage } from "./assets";
import { Icon } from "./icons";
import { lookOf, type Book, type Page, type Photo, type Side, type Spread, LAYOUTS, isDark, isFront } from "./model";
import { Handle, Items, QRMark, Words, type ObjectEditing, cropped, lettering, moved, qrStyle } from "./Objects";

export const PAGE_W = 400;
export const PAGE_H = 300;
export const SPINE_W = 26;
export const spreadWidth = (index: number) => PAGE_W * 2 + (index === 0 ? SPINE_W : 0);

export const BOOK_ID = "NC-7K2M-Q9XD";

export type SlotRef = { side: Side; slot: number };

export type Editing = ObjectEditing & {
  side: Side;
  slot: number | null;
  select: (side: Side, slot: number | null) => void;
  /** Turns the page’s photo spaces into boxes and picks this one up. Absent where layouts stay fixed. */
  free?: (side: Side, slot: number, event: PointerEvent<HTMLElement>) => void;
  drop: (to: SlotRef, data: DataTransfer) => void;
};

type Props = {
  book: Book;
  photos: Map<string, Photo>;
  editing?: Editing;
  /** The ID printed on the back cover. An ordered book has its own; until then a sample shows. */
  bookCode?: string;
  /** The address the book’s QR codes open. Without it they are drawn as stand-ins. */
  bookUrl?: string;
};

/** The colour and pattern behind a page. */
/** The team's artwork behind a page. Only one of our own files is ever drawn. */
const ART = /^\/api\/template-art\/[0-9a-f-]{36}$/;
const Art = ({ page }: { page: Page }) => (page.art && ART.test(page.art) ? <img className="page-art" src={page.art} alt="" draggable={false} /> : null);

const surface = (page: Page, bg = page.bg): CSSProperties => ({
  backgroundColor: bg,
  backgroundImage: page.pattern ? patternImage(page.pattern, isDark(bg), page.patternColour) : undefined,
  ...(page.mountColour ? { "--mount": page.mountColour } : {}),
  ...(page.cornerColour ? { "--corner": page.cornerColour } : {}),
  ...(page.accent ? { "--accent": page.accent } : {}),
});

function Slot({ id, photos, crops, editing, side, slot, style }: { id: string | null | undefined; photos: Map<string, Photo>; crops: Book["crops"]; editing?: Editing; side: Side; slot: number; style?: CSSProperties }) {
  const photo = id ? photos.get(id) : undefined;
  const selected = editing && editing.side === side && editing.slot === slot;
  const cls = ["pslot", !photo && "empty", selected && "selected"].filter(Boolean).join(" ");
  const picture = photo ? <img src={photo.src} alt={photo.name} draggable={false} style={cropped(crops?.[photo.id])} /> : null;
  if (!editing) return <div className={cls} style={style}>{picture}</div>;

  const over = (event: DragEvent<HTMLElement>, on: boolean) => event.currentTarget.classList.toggle("over", on);
  return (
    <div
      className={cls}
      style={style}
      role="button"
      tabIndex={0}
      aria-label={photo ? `Photo: ${photo.name}` : "Empty photo space"}
      aria-pressed={selected}
      draggable={!!photo && !editing.free}
      onPointerDown={editing.free ? (e) => editing.free!(side, slot, e) : undefined}
      onDragStart={(e) => e.dataTransfer.setData("text/nc-slot", JSON.stringify({ side, slot }))}
      onDragOver={(e) => {
        e.preventDefault();
        over(e, true);
      }}
      onDragLeave={(e) => over(e, false)}
      onDrop={(e) => {
        e.preventDefault();
        over(e, false);
        editing.drop({ side, slot }, e.dataTransfer);
      }}
      onClick={(e) => {
        e.stopPropagation();
        editing.select(side, slot);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          editing.select(side, slot);
        }
      }}
    >
      {picture ?? (
        <span className="drop-hint">
          <Icon name="addPhoto" size={22} />
          Drop photo
        </span>
      )}
      {photo?.low ? <span className="low">Low quality</span> : null}
    </div>
  );
}

const QRBadge = ({ page, side, editing, url }: { page: Page; side: Side; editing?: Editing; url?: string }) => (
  <Handle side={side} id="qr" className="qr-badge" style={{ ...moved(page.moves?.qr), ...qrStyle(page.qrColours?.ink, page.qrColours?.back) }} editing={editing} label="QR code">
    <QRMark url={url} />
  </Handle>
);

/** White paper round a page's own size. Whatever strays outside the shape is hidden, in print too. */
function Artboard({ board }: { board: NonNullable<Page["board"]> }) {
  const w = Math.min(400, Math.max(40, Number(board.w) || 400));
  const h = Math.min(300, Math.max(40, Number(board.h) || 300));
  const x = (400 - w) / 2;
  const y = (300 - h) / 2;
  const mask = (left: number, top: number, width: number, height: number) => <span className="board-mask" style={{ left, top, width, height }} />;
  return (
    <>
      {mask(0, 0, x, 300)}
      {mask(x + w, 0, x, 300)}
      {mask(x, 0, w, y)}
      {mask(x, y + h, w, y)}
      <span className="board-edge" style={{ left: x, top: y, width: w, height: h }} />
    </>
  );
}

function PageView({ page, side, book, photos, editing, isBack, bookCode = BOOK_ID, bookUrl }: Props & { page: Page; side: Side; isBack?: boolean }) {
  const layout = LAYOUTS[page.layout];
  const corners = page.graphics.includes("corners");
  const words = page.layout === "words";
  const cls = ["ppage", isDark(page.bg) && "dark", page.art && "has-art", words && "words", page.layout === "blank" && "blank", layout.bleed && "bleed", layout.shape && `shape-${layout.shape}`].filter(Boolean).join(" ");
  // While editing, an empty caption stays so that it can be typed into.
  const captioned = editing ? page.caption !== null : !!page.caption;
  const caption = (className: string, base: number, label: string) => (
    <Words
      side={side}
      id="caption"
      value={page.caption ?? ""}
      className={className}
      style={{ ...lettering(page.text, base), ...moved(page.moves?.caption) }}
      editing={editing}
      placeholder="Add your words"
      label={label}
      max={160}
      lines
    />
  );
  return (
    <div className={cls} style={surface(page)} data-side={side} onClick={editing ? () => editing.select(side, null) : undefined}>
      <Art page={page} />
      {layout.cells.length ? (
        <div className={`pgrid${corners ? " corners" : ""}`} style={{ gridTemplateColumns: layout.cols, gridTemplateRows: layout.rows }}>
          {layout.cells.map(([c, r, w = 1, h = 1], slot) => (
            <Slot key={slot} id={page.photos[slot]} photos={photos} crops={book.crops} editing={editing} side={side} slot={slot} style={{ gridColumn: `${c} / span ${w}`, gridRow: `${r} / span ${h}` }} />
          ))}
        </div>
      ) : null}
      {isBack ? (
        <div className="pfoot">
          <div className="back-words">
            {captioned ? caption("tagline", 13, "Back cover line") : null}
            <p className="bookid">{bookCode}</p>
          </div>
          {page.qr ? <QRBadge page={page} side={side} editing={editing} url={bookUrl} /> : null}
        </div>
      ) : captioned || page.qr ? (
        <div className="pfoot">
          {captioned ? caption("caption", words ? 24 : 10, "Caption") : <span />}
          {page.qr ? <QRBadge page={page} side={side} editing={editing} url={bookUrl} /> : null}
        </div>
      ) : null}
      <Items page={page} side={side} photos={photos} crops={book.crops} editing={editing} bookUrl={bookUrl} />
      {page.board ? <Artboard board={page.board} /> : null}
    </div>
  );
}

function FrontCover({ page, book, photos, editing, bookUrl }: Props & { page: Page }) {
  const template = lookOf(book);
  const style = page.coverStyle ?? template.style;
  const font = FONTS[book.font ?? template.font];
  const scripted = font.script;
  const blank = page.layout === "blank";
  // Over a full photo the lettering is white whatever the colour behind.
  const dark = isDark(page.bg) || (style === "full" && !page.art && (blank ? !!page.items?.some((i) => i.fromLayout && i.photo) : !!page.photos[0]));
  return (
    <div className={`ppage front cover-${style}${dark ? " dark" : ""}${page.accent ? " has-accent" : ""}${page.art ? " has-art" : ""}`} style={surface(page)} data-side={1} onClick={editing ? () => editing.select(1, null) : undefined}>
      <Art page={page} />
      <Words
        side={1}
        id="kicker"
        value={book.kicker}
        className="kicker"
        style={{ ...lettering(page.styles?.kicker, 12), ...moved(page.moves?.kicker) }}
        editing={editing}
        placeholder="Date · Place"
        label="Date and place"
        max={40}
      />
      {blank ? null : <Slot id={page.photos[0]} photos={photos} crops={book.crops} editing={editing} side={1} slot={0} style={{ backgroundColor: page.photos[0] ? undefined : (page.accent ?? template.arch) }} />}
      <Words
        side={1}
        id="title"
        value={book.title}
        className="title"
        style={{
          fontFamily: font.family,
          fontWeight: font.weight,
          ...(font === FONTS.grotesk ? {} : { letterSpacing: "normal" }),
          ...(scripted ? { lineHeight: 1.1 } : {}),
          // The title's lettering is the book's, so only its other styles come from the page.
          ...lettering({ ...page.styles?.title, font: undefined }, 40),
          ...moved(page.moves?.title),
        }}
        editing={editing}
        placeholder="Book title"
        label="Book title"
        max={40}
      />
      {page.qr ? <QRBadge page={page} side={1} editing={editing} url={bookUrl} /> : null}
      <Items page={page} side={1} photos={photos} crops={book.crops} editing={editing} bookUrl={bookUrl} />
    </div>
  );
}

export function SpreadView({ spread, index, book, photos, editing, bookCode, bookUrl }: Props & { spread: Spread; index: number }) {
  const [left, right] = spread.pages;
  const side = (s: Side, p: Page) =>
    isFront(index, s) ? (
      <FrontCover page={p} book={book} photos={photos} editing={editing} bookUrl={bookUrl} />
    ) : (
      <PageView page={p} side={s} book={book} photos={photos} editing={editing} isBack={index === 0} bookCode={bookCode} bookUrl={bookUrl} />
    );
  return (
    <div className="pspread" style={{ width: spreadWidth(index), height: PAGE_H }}>
      {side(0, left)}
      {index === 0 ? (
        <div className={`spine${isDark(right.spineColour ?? right.bg) ? " dark" : ""}`} style={surface(right, right.spineColour ?? right.bg)} onClick={editing ? () => editing.type(1, "spine") : undefined}>
          <Words side={1} id="spine" value={book.spine} className="spine-words" style={lettering(right.styles?.spine, 11)} editing={editing} placeholder="Spine text" label="Spine" max={40} />
        </div>
      ) : (
        <div className="fold" />
      )}
      {side(1, right)}
    </div>
  );
}

/** A spread shrunk to a given width. */
export function Mini({ width, ...props }: Props & { spread: Spread; index: number; width: number }) {
  const scale = width / spreadWidth(props.index);
  return (
    <span className="pmini" style={{ width, height: PAGE_H * scale }} aria-hidden>
      <span style={{ transform: `scale(${scale})` }}>
        <SpreadView {...props} editing={undefined} />
      </span>
    </span>
  );
}

/** One page on its own, for the page-turning preview. */
export function SinglePage({ index, side, book, photos, bookCode, bookUrl }: Props & { index: number; side: Side }) {
  const page = book.spreads[index].pages[side];
  return isFront(index, side) ? (
    <FrontCover page={page} book={book} photos={photos} bookUrl={bookUrl} />
  ) : (
    <PageView page={page} side={side} book={book} photos={photos} isBack={index === 0} bookCode={bookCode} bookUrl={bookUrl} />
  );
}
