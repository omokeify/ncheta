"use client";

// Everything on a page that can be picked up: the design's own words and QR code,
// and the text boxes, shapes, photos and stickers added to it.

import { type CSSProperties, type DragEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, useLayoutEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { FONTS, stickerName, stickerSrc } from "./assets";
import { Artwork, type Recolour } from "./colours";
import { type LineId, type ShapeId, SHAPES, frameMask, lineSvg } from "./elements";
import { Icon } from "./icons";
import { type Book, type Crop, type Item, type Move, type Page, type Photo, type Role, type Side, type TextStyle, FILTERS, GRAPHICS, holdsWords, motionOf } from "./model";

/** What is picked: an item's key, or one of the page's own parts. */
export type Picked = { side: Side; id: string };

export type ObjectEditing = {
  picked: Picked | null;
  /** True while words are being typed into the picked object. */
  typing: boolean;
  press: (side: Side, id: string, event: PointerEvent<HTMLElement>) => void;
  click: (side: Side, id: string, event: MouseEvent<HTMLElement>) => void;
  type: (side: Side, id: string) => void;
  write: (side: Side, id: string, value: string) => void;
  stopTyping: () => void;
  dropOnItem: (side: Side, key: string, data: DataTransfer) => void;
};

export function cropped(crop: Crop | undefined): CSSProperties | undefined {
  if (!crop) return undefined;
  const point = `${crop.x}% ${crop.y}%`;
  return { objectPosition: point, transformOrigin: point, transform: `scale(${crop.zoom})`, filter: FILTERS[crop.filter ?? "none"].css };
}

const TEXT_SCALE = { s: 0.8, m: 1, l: 1.4 };

/** The styles a person has chosen, over whatever the design gives. */
export function lettering(text: TextStyle | undefined, base: number): CSSProperties {
  const font = text?.font ? FONTS[text.font] : undefined;
  const size = text?.px ?? (text?.size || font ? base * TEXT_SCALE[text?.size ?? "m"] * (font ? 1.25 : 1) : undefined);
  const style: CSSProperties = {
    fontFamily: font?.family,
    fontWeight: text?.bold === undefined ? font?.weight : text.bold ? 700 : 400,
    // A chosen lettering is shown as typed, not in capitals.
    textTransform: font ? "none" : undefined,
    letterSpacing: font ? "normal" : undefined,
    fontSize: size,
    fontStyle: text?.italic ? "italic" : undefined,
    textDecoration: text?.underline ? "underline" : undefined,
    textAlign: text?.align,
    color: text?.colour,
  };
  // Only what was chosen, so that nothing here blanks out a style of the design.
  return Object.fromEntries(Object.entries(style).filter(([, v]) => v !== undefined));
}

export const moved = (move: Move | undefined): CSSProperties | undefined => (move ? { transform: `translate(${move.x}px, ${move.y}px) rotate(${move.turn}deg)` } : undefined);

/** The words as typed. `innerText` is no use: it applies the capitals the design draws with. */
function read(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (node.nodeName === "BR") return "\n";
  return [...node.childNodes].map((child, i) => (i > 0 && child.nodeName === "DIV" ? "\n" : "") + read(child)).join("");
}

function caretToEnd(el: HTMLElement) {
  const selection = window.getSelection();
  selection?.selectAllChildren(el);
  selection?.collapseToEnd();
}

type WordsProps = {
  /** A locked item’s words are neither moved nor typed into. */
  locked?: boolean;
  side: Side;
  id: string;
  value: string;
  className: string;
  style?: CSSProperties;
  editing?: ObjectEditing;
  placeholder: string;
  label: string;
  max: number;
  /** Whether Enter starts a new line. */
  lines?: boolean;
};

/** Words that are typed straight onto the page. */
export function Words(props: WordsProps) {
  const { value, className, style, editing } = props;
  if (!editing)
    return (
      <div className={className} style={style}>
        {value}
      </div>
    );
  return <Field {...props} editing={editing} />;
}

function Field({ side, id, value, className, style, editing, placeholder, label, max, lines, locked }: WordsProps & { editing: ObjectEditing }) {
  const ref = useRef<HTMLDivElement>(null);
  const picked = editing.picked?.side === side && editing.picked.id === id;
  const typing = picked && editing.typing;

  // The browser owns the words while they are typed; React only writes them when they changed elsewhere.
  useLayoutEffect(() => {
    const el = ref.current!;
    if (read(el).replace(/\n$/, "") !== value) el.textContent = value;
  }, [value]);

  useLayoutEffect(() => {
    const el = ref.current!;
    if (!typing || document.activeElement === el) return;
    el.focus({ preventScroll: true });
    caretToEnd(el);
  }, [typing]);

  function input() {
    const el = ref.current!;
    let next = read(el).replace(/\n$/, "");
    if (next.length > max) {
      next = next.slice(0, max);
      el.textContent = next;
      caretToEnd(el);
    }
    editing.write(side, id, next);
  }

  function key(event: KeyboardEvent) {
    if (!typing) {
      if (event.key === "Enter") {
        event.preventDefault();
        editing.type(side, id);
      }
      return;
    }
    if (event.key === "Escape" || (event.key === "Enter" && !lines)) {
      event.preventDefault();
      event.stopPropagation();
      editing.stopTyping();
      ref.current!.blur();
    }
  }

  return (
    <div
      ref={ref}
      className={`${className} obj words-obj${picked ? " picked" : ""}${typing ? " typing" : ""}${locked ? " locked" : ""}`}
      style={style}
      data-obj={`${side}:${id}`}
      data-placeholder={placeholder}
      data-empty={!value}
      role="textbox"
      aria-label={label}
      aria-multiline={lines}
      tabIndex={0}
      contentEditable={typing ? "plaintext-only" : false}
      suppressContentEditableWarning
      spellCheck={typing}
      onPointerDown={(e) => !typing && editing.press(side, id, e)}
      onClick={(e) => {
        e.stopPropagation();
        editing.click(side, id, e);
      }}
      onDoubleClick={() => !typing && editing.type(side, id)}
      onInput={input}
      onKeyDown={key}
    />
  );
}

/** A part of the page that can be picked and moved but holds no words. */
export function Handle({ side, id, className, style, editing, label, children }: { side: Side; id: Role; className: string; style?: CSSProperties; editing?: ObjectEditing; label: string; children: ReactNode }) {
  if (!editing)
    return (
      <span className={className} style={style}>
        {children}
      </span>
    );
  const picked = editing.picked?.side === side && editing.picked.id === id;
  return (
    <span
      className={`${className} obj${picked ? " picked" : ""}`}
      style={style}
      data-obj={`${side}:${id}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={picked}
      onPointerDown={(e) => editing.press(side, id, e)}
      onClick={(e) => {
        e.stopPropagation();
        editing.click(side, id, e);
      }}
    >
      {children}
    </span>
  );
}

/** The code for an address, or a stand-in until the book has one. It takes the colour around it. */
export const QRMark = ({ url }: { url?: string }) =>
  url ? <QRCodeSVG value={url} size={46} level="M" fgColor="currentColor" bgColor="transparent" title="QR code for this book" /> : <Icon name="qr" size={40} />;

/** A QR code's chosen colours, over the black on white it has otherwise. */
export const qrStyle = (ink: string | undefined, back: string | undefined): CSSProperties => ({ ...(ink ? { color: ink, borderColor: ink } : {}), ...(back ? { background: back } : {}) });

/** The Uli line: one drawing repeated along its length, in three inks. */
function Uli({ colours, id }: { colours: Recolour | undefined; id: string }) {
  const ink = (c: string) => colours?.[c] ?? c;
  return (
    <svg className="shape" aria-hidden="true">
      <defs>
        <pattern id={`uli-${id}`} width="48" height="18" viewBox="0 11 48 18" patternUnits="userSpaceOnUse" patternTransform="scale(.7222)">
          <circle cx="8" cy="20" r="3.5" fill={ink("#FF7833")} />
          <path d="M18 27v-7a6 6 0 0 1 12 0v7" fill="none" stroke={ink("#000000")} strokeWidth="2.5" />
          <path d="M38 13v14M43 13v14" stroke={ink("#243838")} strokeWidth="2.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#uli-${id})`} />
    </svg>
  );
}

const KIND_NAMES = { mark: "Decoration", text: "Text box", rect: "Rectangle", ellipse: "Ellipse", shape: "Shape", line: "Line", photo: "Photo box", qr: "QR code", sticker: "Sticker" };

function Content({ item, photos, crops, editing, bookUrl }: { item: Item; photos: Map<string, Photo>; crops: Book["crops"]; editing: boolean; bookUrl?: string }) {
  if (item.kind === "rect" || item.kind === "ellipse") return <span className="shape" style={{ background: item.fill }} />;
  if (item.kind === "shape")
    return (
      <svg className="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={SHAPES[item.name as ShapeId].d} fill={item.fill} />
      </svg>
    );
  if (item.kind === "line") return <span className="shape" dangerouslySetInnerHTML={{ __html: lineSvg(item.name as LineId, item.fill!) }} />;
  if (item.kind === "qr") return <QRMark url={bookUrl} />;
  if (item.kind === "sticker") return <Artwork src={stickerSrc(item.name!)} colours={item.colours} />;
  if (item.kind === "mark") {
    if (item.name === "uli") return <Uli colours={item.colours} id={item.key} />;
    if (item.name === "frame")
      return (
        // Only the line itself can be pressed, so the photos inside the arch stay reachable.
        <svg className="shape" viewBox={`0 0 ${item.w} ${item.h}`} aria-hidden="true">
          <path d={`M1.5 ${item.h}V${Math.min(item.h, item.w / 2)}A${item.w / 2 - 1.5} ${Math.min(item.h, item.w / 2) - 1.5} 0 0 1 ${item.w - 1.5} ${Math.min(item.h, item.w / 2)}V${item.h}`} fill="none" stroke={item.fill} strokeWidth="3" />
        </svg>
      );
    return <span className="shape" style={{ background: item.fill }} />;
  }
  const photo = item.photo ? photos.get(item.photo) : undefined;
  const picture = photo ? <img src={photo.src} alt={photo.name} draggable={false} style={cropped(crops?.[photo.id])} /> : null;
  return (
    <>
      {/* A frame cuts the photo and its blank space to a shape; the words over them stay whole. */}
      {/* Flipped photos need the wrapper too: it is what is mirrored, so that a crop stays put. */}
      {item.name || item.edge || item.flipX || item.flipY ? (
        <span className={photo ? "cut" : "cut blank"} style={item.name ? frameMask(item.name as ShapeId) : undefined}>
          {picture}
        </span>
      ) : (
        picture
      )}
      {!photo && editing ? (
        <span className="drop-hint">
          <Icon name="addPhoto" size={22} />
          Drag photo here
        </span>
      ) : null}
      {editing && photo?.low ? <span className="low">Low quality</span> : null}
    </>
  );
}

const stagger = (n: number): CSSProperties => ({ ['--mo-n' as string]: Math.min(n, 8) });

export function Items({ page, side, photos, crops, editing, bookUrl }: { page: Page; side: Side; photos: Map<string, Photo>; crops: Book["crops"]; editing?: ObjectEditing; bookUrl?: string }) {
  return page.items?.map((item, n) => {
    const box: CSSProperties = {
      left: item.x,
      top: item.y,
      width: item.w,
      height: item.kind === "text" ? undefined : item.h,
      transform: item.turn ? `rotate(${item.turn}deg)` : undefined,
      opacity: item.opacity,
      ...(motionOf(item.motion) ? stagger(n) : {}),
    };
    const mo = motionOf(item.motion) ? ` mo mo-${item.motion}` : "";

    if (holdsWords(item)) {
      const word = item.kind === "mark";
      // An empty box is only a place to type; it is not printed.
      if (!editing && !item.text) return null;
      return (
        <Words
          key={item.key}
          side={side}
          id={item.key}
          value={item.text ?? ""}
          className={(word ? "item item-text mark-word" : "item item-text") + mo}
          style={{ ...box, ...(word ? { borderColor: item.fill, background: item.back } : {}), ...lettering(item.style, word ? 14 : 12) }}
          editing={editing}
          locked={item.locked}
          placeholder="Enter text"
          label={word ? "Occasion word" : "Text box"}
          max={word ? 24 : 600}
          lines={!word}
        />
      );
    }

    const cls = `item item-${item.kind}${mo}${item.kind === "mark" ? ` mark-${item.name}` : ""}${item.kind === "photo" && item.name ? " framed" : ""}${item.edge ? ` edge-${item.edge}` : ""}${item.round ? ` round-${item.round}` : ""}${item.under ? " under" : ""}${item.flipX ? " flip-x" : ""}${item.flipY ? " flip-y" : ""}`;
    if (item.kind === "qr") Object.assign(box, qrStyle(item.fill, item.back));
    // An empty cover shape keeps its colour, and prints in it.
    if (item.kind === "photo" && !item.photo && item.back) box.background = item.back;
    if (item.edge && item.fill) Object.assign(box, { "--edge": item.fill });
    if (!editing)
      return (
        <span key={item.key} className={cls} style={box}>
          <Content item={item} photos={photos} crops={crops} editing={false} bookUrl={bookUrl} />
        </span>
      );

    const picked = editing.picked?.side === side && editing.picked.id === item.key;
    const over = (event: DragEvent<HTMLElement>, on: boolean) => event.currentTarget.classList.toggle("over", on);
    const takesPhoto = item.kind === "photo";
    return (
      <span
        key={item.key}
        className={`${cls} obj${picked ? " picked" : ""}${takesPhoto && !item.photo ? " blank" : ""}${item.locked ? " locked" : ""}`}
        style={box}
        data-obj={`${side}:${item.key}`}
        role="button"
        tabIndex={0}
        aria-label={item.kind === "sticker" ? `Sticker: ${stickerName(item.name!)}` : item.kind === "mark" ? GRAPHICS.find((g) => g.id === item.name)!.name : KIND_NAMES[item.kind]}
        aria-pressed={picked}
        onPointerDown={(e) => editing.press(side, item.key, e)}
        onClick={(e) => {
          e.stopPropagation();
          editing.click(side, item.key, e);
        }}
        onDragOver={
          takesPhoto
            ? (e) => {
                e.preventDefault();
                over(e, true);
              }
            : undefined
        }
        onDragLeave={takesPhoto ? (e) => over(e, false) : undefined}
        onDrop={
          takesPhoto
            ? (e) => {
                e.preventDefault();
                over(e, false);
                editing.dropOnItem(side, item.key, e.dataTransfer);
              }
            : undefined
        }
      >
        <Content item={item} photos={photos} crops={crops} editing />
      </span>
    );
  });
}
