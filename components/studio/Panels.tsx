"use client";

// The left-hand tool panels (D-01 to D-04) and the Text panel. Elements has its own file.

import { type ChangeEvent, useState } from "react";
import { FONTS, PATTERNS, type PatternId, patternImage } from "./assets";
import { ColourPicker } from "./colours";
import { coverOf, SAMPLES } from "./covers";
import { PAGE_H, PAGE_W, SinglePage } from "./PageView";
import { Scaled } from "../phone/Scaled";
import { Icon } from "./icons";
import { templateById, 
  type Book, type Category, type CoverStyle, type LayoutId, type Page, type Photo, type Side, type TemplateId,
  CATEGORIES, COVER_STYLES, LAYOUTS, SIZES, boardFor, isDark, isFront, usage,
} from "./model";
import { useOfferedTemplates } from "./templates-context";

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; name: string; disabled?: boolean }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="sseg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" className={o.id === value ? "on" : ""} aria-pressed={o.id === value} disabled={o.disabled} onClick={() => onChange(o.id)}>
          {o.name}
        </button>
      ))}
    </div>
  );
}

function Chips<T extends string | number>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button key={o} type="button" className={o === value ? "schip on" : "schip"} aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

/* ---------- Photos ---------- */

export function PhotosPanel({ book, library, onFiles, onPhone, onPick, onFill }: { book: Book; library: Photo[]; onFiles: (files: FileList) => void; onPhone: () => void; onPick: (id: string) => void; onFill: () => void }) {
  const [source, setSource] = useState<"book" | "library">("book");
  const [unusedOnly, setUnusedOnly] = useState(false);
  const used = usage(book);
  const inBook = new Set(book.photoIds);
  const mine = library.filter((p) => inBook.has(p.id));
  const shown = (source === "book" ? mine : library).filter((p) => !unusedOnly || !used.has(p.id));

  function chosen(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files?.length) onFiles(event.target.files);
    event.target.value = "";
  }

  return (
    <>
      <p className="ptitle">Photos</p>
      <Segmented label="Which photos" value={source} onChange={setSource} options={[{ id: "book", name: "This book" }, { id: "library", name: "Library" }]} />
      <div className="two">
        <label className="mini">
          <Icon name="computer" size={16} />
          Computer
          <input type="file" accept="image/*" multiple className="sr-only" onChange={chosen} />
        </label>
        <button type="button" className="mini" onClick={onPhone}>
          <Icon name="qr" size={16} />
          From phone
        </button>
      </div>
      <div className="row">
        <span className="mono muted">
          {mine.length} photos · {mine.filter((p) => used.has(p.id)).length} used
        </span>
        <button type="button" className="link" aria-pressed={unusedOnly} onClick={() => setUnusedOnly(!unusedOnly)}>
          {unusedOnly ? "Show all" : "Unused only"}
        </button>
      </div>
      {mine.some((p) => !used.has(p.id)) ? (
        <button type="button" className="mini dark" onClick={onFill}>
          Fill empty spaces for me
        </button>
      ) : null}
      <ul className="thumbs">
        {shown.map((p) => (
          <li key={p.id}>
            <button type="button" title={p.name} draggable onDragStart={(e) => e.dataTransfer.setData("text/nc-photo", p.id)} onClick={() => onPick(p.id)}>
              <img src={p.thumb ?? p.src} alt={p.name} loading="lazy" draggable={false} />
              {used.has(p.id) ? <span className="count" aria-label={`used ${used.get(p.id)} times`}>{used.get(p.id)}</span> : null}
              {p.low ? <span className="count lowmark" aria-label="low quality">!</span> : null}
            </button>
          </li>
        ))}
      </ul>
      {shown.length ? null : <p className="hint">{unusedOnly ? "No unused photos here." : "No photos yet. Add some from your computer, or choose from the Library."}</p>}
      <p className="hint">Drag a photo anywhere on a page, or click one to add it. The number shows how many times it’s used.</p>
    </>
  );
}

/* ---------- Templates ---------- */

export function TemplatesPanel({ current, coverStyle, onApply, onCoverStyle, onNewBook }: { current: TemplateId; coverStyle: CoverStyle; onApply: (id: TemplateId) => void; onCoverStyle: (s: CoverStyle) => void; onNewBook: () => void }) {
  const [category, setCategory] = useState<Category>(templateById(current).categories[0]);
  const list = useOfferedTemplates(current).filter((id) => templateById(id).categories.includes(category));
  return (
    <>
      <p className="ptitle">Templates</p>
      <p className="hint">Changing the template keeps your photos, text and stickers. It re-lays pages that use a layout; blank pages stay blank.</p>
      <button type="button" className="mini" onClick={onNewBook}>
        <Icon name="plus" size={16} />
        Start a new book
      </button>
      <Chips value={category} options={CATEGORIES} onChange={setCategory} />
      <div className="cards">
        {list.map((id) => {
          const t = templateById(id);
          return (
            <button key={id} type="button" className="tcard" aria-label={t.name} aria-pressed={id === current} onClick={() => onApply(id)}>
              <span className="swatch">
                <Scaled width={PAGE_W} height={PAGE_H}>
                  <SinglePage index={0} side={1} book={coverOf(id)} photos={SAMPLES} />
                </Scaled>
                {id === current ? (
                  <span className="tick">
                    <Icon name="check" size={14} />
                  </span>
                ) : null}
              </span>
              <span>{t.name}</span>
            </button>
          );
        })}
      </div>
      <p className="ptitle">Cover shape</p>
      <Chips value={COVER_STYLES.find((c) => c.id === coverStyle)!.name} options={COVER_STYLES.map((c) => c.name)} onChange={(name) => onCoverStyle(COVER_STYLES.find((c) => c.name === name)!.id)} />
    </>
  );
}

/* ---------- Layouts ---------- */

export type Target = "left" | "right" | "both";

const GROUPS = [1, 2, 3, 4, "5+", "Text"] as const;

export function LayoutsPanel({ spread, target, onTarget, current, onApply }: { spread: number; target: Target; onTarget: (t: Target) => void; current: LayoutId; onApply: (id: LayoutId) => void }) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>(LAYOUTS[current].group || 1);
  const cover = spread === 0;
  return (
    <>
      <p className="ptitle">Layouts</p>
      <Segmented
        label="Which page"
        value={target}
        onChange={onTarget}
        options={[
          { id: "left", name: cover ? "Back cover" : "Left page" },
          { id: "right", name: cover ? "Front" : "Right page", disabled: cover },
          { id: "both", name: "Both", disabled: cover },
        ]}
      />
      {cover ? <p className="hint">The front cover has its own design. Layouts here change the back cover.</p> : null}
      <button type="button" className="mini" aria-pressed={current === "blank"} onClick={() => onApply("blank")}>
        Blank page, no photo spaces
      </button>
      <Chips value={group} options={GROUPS} onChange={setGroup} />
      <div className="cards">
        {(Object.keys(LAYOUTS) as LayoutId[])
          .filter((id) => LAYOUTS[id].group === group)
          .map((id) => {
            const l = LAYOUTS[id];
            return (
              <button key={id} type="button" className={["lcard", l.bleed && "bleed", l.shape && `shape-${l.shape}`].filter(Boolean).join(" ")} aria-label={`Layout ${id}`} aria-pressed={id === current} onClick={() => onApply(id)}>
                <span className="lgrid" style={{ gridTemplateColumns: l.cols, gridTemplateRows: l.rows }}>
                  {l.cells.map(([c, r, w = 1, h = 1], i) => (
                    <i key={i} style={{ gridColumn: `${c} / span ${w}`, gridRow: `${r} / span ${h}` }} />
                  ))}
                </span>
                {l.group === "Text" ? <b /> : null}
              </button>
            );
          })}
      </div>
      <p className="hint">Photos move into the new layout in the same order. Nothing is deleted.</p>
    </>
  );
}

/* ---------- Sizes ---------- */

export function SizesPanel({ spread, target, onTarget, current, onApply }: { spread: number; target: Target; onTarget: (t: Target) => void; current: Page["board"]; onApply: (board: Page["board"]) => void }) {
  const [width, setWidth] = useState("10");
  const [height, setHeight] = useState("15");
  const cover = spread === 0;
  const valid = +width >= 3 && +height >= 3;
  const is = (w: number, h: number) => current?.w === w && current.h === h;
  const names: { id: Target; name: string; disabled?: boolean }[] = [
    { id: "left", name: "Left page" },
    { id: "right", name: "Right page", disabled: cover },
    { id: "both", name: "Both", disabled: cover },
  ];
  return (
    <>
      <p className="ptitle">Sizes</p>
      <p className="hint">Design a poster, card or post on a page of your book. The page starts blank, with white paper round your design.</p>
      <Segmented label="Which page" value={target} onChange={onTarget} options={names} />
      {cover ? <p className="hint">The front cover has its own design. Sizes here change the back cover.</p> : null}
      <div className="text-adds">
        <button type="button" aria-pressed={!current} onClick={() => onApply(undefined)}>
          Whole page · 28 × 21 cm
        </button>
        {SIZES.map((s) => (
          <button key={s.name} type="button" aria-pressed={is(s.w, s.h)} onClick={() => onApply({ w: s.w, h: s.h })}>
            {s.name}
          </button>
        ))}
      </div>
      <p className="el-title">Your own size, in cm</p>
      <div className="two">
        <label className="field">
          Width
          <input type="number" min={3} max={200} step={0.1} value={width} onChange={(e) => setWidth(e.target.value)} />
        </label>
        <label className="field">
          Height
          <input type="number" min={3} max={200} step={0.1} value={height} onChange={(e) => setHeight(e.target.value)} />
        </label>
      </div>
      <button type="button" className="mini dark" disabled={!valid} onClick={() => onApply(boardFor(+width, +height))}>
        Use this size
      </button>
      <p className="hint">Sizes bigger than the page are shrunk to fit it, keeping their shape.</p>
    </>
  );
}

/* ---------- Backgrounds ---------- */

type BackgroundsProps = {
  page: Page;
  all: boolean;
  onAll: () => void;
  onBackground: (colour: string, merge?: string) => void;
  onPattern: (id: PatternId | undefined) => void;
  /** Other colours the page can be given, each with what the design uses otherwise. */
  parts: ColourPart[];
};

export type ColourPart = { name: string; value: string | undefined; onChange: (colour: string | undefined, merge?: string) => void };

export function BackgroundsPanel({ page, all, onAll, onBackground, onPattern, parts }: BackgroundsProps) {
  const [open, setOpen] = useState("Background");
  const choices: ColourPart[] = [{ name: "Background", value: page.bg, onChange: (c, merge) => c && onBackground(c, merge) }, ...parts];
  const part = choices.find((p) => p.name === open) ?? choices[0];
  return (
    <>
      <p className="ptitle">Backgrounds</p>
      <button type="button" role="switch" aria-checked={all} className="switch-row" onClick={onAll}>
        Apply to all pages
        <span className={all ? "toggle on" : "toggle"} />
      </button>
      <div className="parts" role="group" aria-label="What to colour">
        {choices.map((p) => (
          <button key={p.name} type="button" className={p === part ? "schip on" : "schip"} aria-pressed={p === part} onClick={() => setOpen(p.name)}>
            <i className={p.value ? "dot" : "dot auto"} style={{ background: p.value }} />
            {p.name}
          </button>
        ))}
      </div>
      <ColourPicker key={part.name} label={part.name} value={part.value} onChange={part.onChange} onClear={part.name === "Background" ? undefined : () => part.onChange(undefined)} />
      <p className="ptitle">Patterns</p>
      <div className="patterns">
        <button type="button" aria-pressed={!page.pattern} onClick={() => onPattern(undefined)}>
          None
        </button>
        {(Object.keys(PATTERNS) as PatternId[]).map((id) => (
          <button key={id} type="button" title={PATTERNS[id].name} aria-label={PATTERNS[id].name} aria-pressed={page.pattern === id} style={{ backgroundColor: page.bg, backgroundImage: patternImage(id, isDark(page.bg), page.patternColour) }} onClick={() => onPattern(id)} />
        ))}
      </div>
    </>
  );
}

/* ---------- Text ---------- */

type TextProps = {
  spread: number;
  side: Side;
  names: string[];
  pages: [Page, Page];
  onSide: (side: Side) => void;
  onAdd: (kind: "heading" | "subheading" | "body") => void;
  onCaption: (side: Side) => void;
};

/** Words are typed on the page itself; this panel only adds new ones. */
export function TextPanel({ spread, side, names, pages, onSide, onAdd, onCaption }: TextProps) {
  return (
    <>
      <p className="ptitle">Text</p>
      <Segmented label="Add to" value={side === 0 ? "0" : "1"} onChange={(v) => onSide(v === "0" ? 0 : 1)} options={[{ id: "0", name: names[0] }, { id: "1", name: names[1] }]} />
      <div className="text-adds">
        <button type="button" className="add-heading" onClick={() => onAdd("heading")}>
          Add a heading
        </button>
        <button type="button" className="add-subheading" onClick={() => onAdd("subheading")}>
          Add a subheading
        </button>
        <button type="button" className="add-body" onClick={() => onAdd("body")}>
          Add body text
        </button>
      </div>
      {([0, 1] as Side[])
        .filter((s) => !isFront(spread, s) && pages[s].caption === null)
        .map((s) => (
          <button key={s} type="button" className="mini" onClick={() => onCaption(s)}>
            <Icon name="plus" size={16} />
            Add {spread === 0 ? "back cover line" : `page ${spread * 2 - 1 + s} caption`}
          </button>
        ))}
      <p className="hint">Click any words on the page to select them, then click again to type. The bar above them changes the font, size and colour.</p>
    </>
  );
}
