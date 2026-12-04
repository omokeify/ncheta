"use client";

// The panels that slide up over the phone designer.
import { type CSSProperties, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { PhotoGrid } from "./PhotoPicker";
import { Svg } from "./parts";
import { PATTERNS, FONTS, patternImage, type FontId, type PatternId } from "@/components/studio/assets";
import { cropped } from "@/components/studio/Objects";
import {
  BACKGROUNDS, COVER_STYLES, FILTERS, LAYOUTS, NO_CROP, TEMPLATES, isDark,
  type Crop, type FilterId, type LayoutId, type Page, type Photo, type TemplateId,
} from "@/components/studio/model";

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <>
      <div className="dim live-dim" onClick={onClose} />
      <div className="sheet live-sheet" role="dialog" aria-modal="true" aria-label={title} onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div className="grab" />
        <div className="row">
          <h2 className="h2">{title}</h2>
          <button type="button" className="text-button" autoFocus onClick={onClose}>
            Done
          </button>
        </div>
        {children}
      </div>
    </>
  );
}

function Chips<T extends string>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T | undefined; onPick: (value: T) => void }) {
  return (
    <div className="ph-chips flush" role="group" aria-label={label}>
      {options.map(([id, name]) => (
        <button key={id} type="button" className={value === id ? "chip on" : "chip"} aria-pressed={value === id} onClick={() => onPick(id)}>
          {name}
        </button>
      ))}
    </div>
  );
}

/* ---------- Crop ---------- */

const MAX_ZOOM = 2.5;
const within = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The photo as its space will show it. One finger moves it; two zoom it. */
function CropBox({ photo, crop, aspect, onChange }: { photo: Photo; crop: Crop; aspect: number; onChange: (change: Partial<Crop>) => void }) {
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const natural = useRef({ w: 0, h: 0 });

  function move(event: PointerEvent<HTMLDivElement>) {
    const from = fingers.current.get(event.pointerId);
    if (!from) return;
    const to = { x: event.clientX, y: event.clientY };
    const other = [...fingers.current].find(([id]) => id !== event.pointerId)?.[1];
    fingers.current.set(event.pointerId, to);
    if (other) {
      const before = Math.hypot(from.x - other.x, from.y - other.y);
      if (before) onChange({ zoom: within((crop.zoom * Math.hypot(to.x - other.x, to.y - other.y)) / before, 1, MAX_ZOOM) });
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const { w, h } = natural.current;
    if (!w || !h) return;
    // How much of the picture is out of view each way; the position is a share of it.
    const fill = Math.max(box.width / w, box.height / h);
    const spareX = w * fill * crop.zoom - box.width;
    const spareY = h * fill * crop.zoom - box.height;
    onChange({
      x: spareX > 1 ? within(crop.x - ((to.x - from.x) / spareX) * 100, 0, 100) : crop.x,
      y: spareY > 1 ? within(crop.y - ((to.y - from.y) / spareY) * 100, 0, 100) : crop.y,
    });
  }

  const lift = (event: PointerEvent) => fingers.current.delete(event.pointerId);

  return (
    <div
      className="ph-crop"
      style={{ aspectRatio: aspect, width: `min(100%, ${Math.round(230 * aspect)}px)` }}
      aria-label="Drag the photo to move it"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }}
      onPointerMove={move}
      onPointerUp={lift}
      onPointerCancel={lift}
    >
      <img src={photo.src} alt={photo.name} draggable={false} style={cropped(crop)} onLoad={(e) => (natural.current = { w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })} />
    </div>
  );
}

export function PhotoSheet({
  photo, crop = NO_CROP, aspect, low, caption, onCrop, onSwap, onMove, onCaption, onRemove, onClose,
}: {
  photo: Photo;
  crop: Crop | undefined;
  /** Width over height of the space it is in. */
  aspect: number;
  low: boolean;
  /** The page's caption; absent where there is none to write, such as the front cover. */
  caption?: string;
  onCrop: (change: Partial<Crop>, merge: string) => void;
  onSwap: () => void;
  onMove: () => void;
  onCaption: (value: string) => void;
  onRemove: () => void;
  onClose: () => void;
}) {
  const [writing, setWriting] = useState(false);
  const moved = crop.x !== 50 || crop.y !== 50 || crop.zoom !== 1;
  return (
    <Sheet title="Edit photo" onClose={onClose}>
      <CropBox photo={photo} crop={crop} aspect={aspect} onChange={(change) => onCrop(change, "move")} />
      <label className="ph-zoom">
        <span>Zoom</span>
        <input type="range" min={1} max={MAX_ZOOM} step={0.05} value={crop.zoom} onChange={(e) => onCrop({ zoom: +e.target.value }, "zoom")} />
        <button type="button" className="text-button" disabled={!moved} onClick={() => onCrop({ x: 50, y: 50, zoom: 1 }, "reset")}>
          Reset
        </button>
      </label>
      <div className="ph-filters" role="group" aria-label="Filter">
        {(Object.keys(FILTERS) as FilterId[]).map((id) => (
          <button key={id} type="button" aria-pressed={(crop.filter ?? "none") === id} onClick={() => onCrop({ filter: id }, "filter")}>
            <img src={photo.thumb ?? photo.src} alt="" style={{ filter: FILTERS[id].css }} />
            <span>{FILTERS[id].name}</span>
          </button>
        ))}
      </div>
      {low ? (
        <p className="ph-warn">
          <Svg name="warn" size={18} />
          <span>This photo is small and may print blurry. Swap it, or choose a layout with smaller photos.</span>
        </p>
      ) : null}
      {writing && caption !== undefined ? (
        <label className="ph-field">
          <span>Caption on this page</span>
          <textarea rows={2} maxLength={160} autoFocus value={caption} onChange={(e) => onCaption(e.target.value)} />
        </label>
      ) : null}
      <div className="ph-actions">
        <button type="button" onClick={onSwap}>
          <Svg name="swap" />
          Swap
        </button>
        <button type="button" onClick={onMove}>
          <Svg name="move" />
          Move
        </button>
        {caption !== undefined ? (
          <button type="button" aria-pressed={writing} onClick={() => setWriting(!writing)}>
            <Svg name="text" />
            Caption
          </button>
        ) : null}
        <button type="button" className="danger" onClick={onRemove}>
          <Svg name="trash" />
          Remove
        </button>
      </div>
    </Sheet>
  );
}

/* ---------- Choosing a photo ---------- */

type Adding = { busy: number; problem: string; status: string; open: () => void };

function AddFromPhone({ adding }: { adding: Adding }) {
  return (
    <>
      <button type="button" className="cta2 ph-add" disabled={!!adding.busy} onClick={adding.open}>
        <Svg name="plus" size={18} /> {adding.status || "Add from this phone"}
      </button>
      {adding.problem ? (
        <p className="form-error" role="alert">
          {adding.problem}
        </p>
      ) : null}
    </>
  );
}

type Library = { inBook: Photo[]; others: Photo[]; low: ReadonlySet<string>; used: Map<string, number>; adding: Adding };

/** One tap on a photo puts it in the space. */
export function PickSheet({ inBook, others, low, used, adding, onPick, onClose }: Library & { onPick: (id: string) => void; onClose: () => void }) {
  return (
    <Sheet title="Choose a photo" onClose={onClose}>
      <AddFromPhone adding={adding} />
      {inBook.length ? (
        <>
          <h3 className="ph-h3">In this book</h3>
          <PhotoGrid photos={inBook} low={low} used={used} onPick={onPick} />
        </>
      ) : null}
      {others.length ? (
        <>
          <h3 className="ph-h3">Your library</h3>
          <PhotoGrid photos={others} low={low} onPick={onPick} />
        </>
      ) : null}
    </Sheet>
  );
}

/** The photos set aside for this book. */
export function PhotosSheet({ inBook, others, low, used, adding, empty, onPlace, onFill, onBring, onTakeOut, onClose }: Library & { empty: number; /** False when the open pages have no empty space. */ onPlace: (id: string) => boolean; onFill: () => void; onBring: (ids: string[]) => void; onTakeOut: (ids: string[]) => void; onClose: () => void }) {
  const [more, setMore] = useState(false);
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());
  const [full, setFull] = useState(false);
  const unused = inBook.filter((p) => !used.get(p.id));
  const toggle = (id: string) => setChosen((old) => new Set(old.has(id) ? [...old].filter((o) => o !== id) : [...old, id]));

  if (more)
    return (
      <Sheet title="Your library" onClose={onClose}>
        {others.length ? <PhotoGrid photos={others} selected={chosen} low={low} onPick={toggle} /> : <p className="p">All your photos are already in this book.</p>}
        <div className="ph-sticky">
          <button type="button" className="cta" onClick={() => (onBring([...chosen]), setChosen(new Set()), setMore(false))}>
            {chosen.size ? `Add ${chosen.size} to this book` : "Back"}
          </button>
        </div>
      </Sheet>
    );

  return (
    <Sheet title="Photos" onClose={onClose}>
      <AddFromPhone adding={adding} />
      <button type="button" className="cta2" onClick={() => setMore(true)}>
        Add from your library
      </button>
      {inBook.length ? (
        <>
          <p className="mono">
            {inBook.length} in this book · {unused.length} not used · {empty} empty {empty === 1 ? "space" : "spaces"}
          </p>
          <button type="button" className="cta" disabled={!unused.length || !empty} onClick={onFill}>
            Fill empty spaces
          </button>
          <p className="ph-note" role="status">
            {full ? "These pages are full. Tap a photo on the page, then Swap." : "Tap a photo to put it in an empty space on the open pages."}
          </p>
          <PhotoGrid photos={inBook} low={low} used={used} onPick={(id) => setFull(!onPlace(id))} />
          {unused.length ? (
            <button type="button" className="text-button" onClick={() => onTakeOut(unused.map((p) => p.id))}>
              Take the unused photos out of this book (they stay in your library)
            </button>
          ) : null}
        </>
      ) : (
        <p className="p">This book has no photos yet.</p>
      )}
    </Sheet>
  );
}

/* ---------- Layout and pages ---------- */

const GROUPS = ["1", "2", "3", "4", "5+", "Text"] as const;

function LayoutThumb({ id }: { id: LayoutId }) {
  const layout = LAYOUTS[id];
  return (
    <span className={`ph-layout${layout.bleed ? " bleed" : ""}${layout.shape ? ` shape-${layout.shape}` : ""}`} style={{ gridTemplateColumns: layout.cols, gridTemplateRows: layout.rows }}>
      {layout.cells.length ? (
        layout.cells.map(([c, r, w = 1, h = 1], i) => <i key={i} style={{ gridColumn: `${c} / span ${w}`, gridRow: `${r} / span ${h}` }} />)
      ) : (
        <em>Aa</em>
      )}
    </span>
  );
}

export function LayoutSheet({
  page, sides, side, onSide, onLayout, pages, onClose,
}: {
  /** Absent where there is no layout to choose, which is the front cover. */
  page: Page | undefined;
  sides: [0 | 1, string][];
  side: 0 | 1;
  onSide: (side: 0 | 1) => void;
  onLayout: (id: LayoutId) => void;
  /** The things that can be done to this pair of pages. */
  pages: { name: string; run: () => void; off: boolean }[];
  onClose: () => void;
}) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>(() => String(page ? LAYOUTS[page.layout].group : 1) as (typeof GROUPS)[number]);
  return (
    <Sheet title="Layout" onClose={onClose}>
      {sides.length > 1 ? <Chips label="Which page" options={sides.map(([s, name]) => [String(s), name])} value={String(side)} onPick={(s) => onSide(Number(s) as 0 | 1)} /> : null}
      {page ? (
        <>
          <Chips label="Photos on the page" options={GROUPS.map((g) => [g, g === "Text" ? "With words" : g])} value={group} onPick={setGroup} />
          <div className="ph-layouts">
            {(Object.keys(LAYOUTS) as LayoutId[])
              .filter((id) => String(LAYOUTS[id].group) === group)
              .map((id) => (
                <button key={id} type="button" aria-label={`Layout ${id}`} aria-pressed={page.layout === id} onClick={() => onLayout(id)}>
                  <LayoutThumb id={id} />
                </button>
              ))}
          </div>
        </>
      ) : null}
      <h3 className="ph-h3">Pages</h3>
      <div className="ph-pages">
        {pages.map((action) => (
          <button key={action.name} type="button" className="cta2" disabled={action.off} onClick={action.run}>
            {action.name}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------- Words ---------- */

export type WordField = { id: string; label: string; value: string; max: number; lines?: boolean; onChange: (value: string) => void };

export function TextSheet({ fields, focus, font, onFont, onAdd, onClose }: { fields: WordField[]; focus?: string; /** Present on the cover only. */ font?: FontId; onFont?: (font: FontId) => void; onAdd?: () => void; onClose: () => void }) {
  return (
    <Sheet title={onFont ? "Cover & text" : "Text"} onClose={onClose}>
      {fields.map((field) => (
        <label key={field.id} className="ph-field">
          <span>{field.label}</span>
          {field.lines ? (
            <textarea rows={2} maxLength={field.max} autoFocus={focus === field.id} value={field.value} onChange={(e) => field.onChange(e.target.value)} />
          ) : (
            <input maxLength={field.max} autoFocus={focus === field.id} value={field.value} onChange={(e) => field.onChange(e.target.value)} />
          )}
        </label>
      ))}
      {onFont ? (
        <label className="ph-field">
          <span>Title style</span>
          <select value={font} onChange={(e) => onFont(e.target.value as FontId)} style={{ fontFamily: font ? FONTS[font].family : undefined }}>
            {(Object.keys(FONTS) as FontId[]).map((id) => (
              <option key={id} value={id}>
                {FONTS[id].name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {onAdd ? (
        <button type="button" className="cta2" onClick={onAdd}>
          Add a caption
        </button>
      ) : null}
    </Sheet>
  );
}

/* ---------- Background ---------- */

export type Reach = "page" | "spread" | "book";

export function BackgroundSheet({
  page, sides, side, onSide, reach, onReach, onChange, cover, onClose,
}: {
  page: Page;
  sides: [0 | 1, string][];
  side: 0 | 1;
  onSide: (side: 0 | 1) => void;
  reach: Reach;
  onReach: (reach: Reach) => void;
  onChange: (change: Partial<Page>) => void;
  /** Present when the front cover is the page being changed. */
  cover?: { template: TemplateId; style: string; onTemplate: (id: TemplateId) => void; onStyle: (id: string) => void };
  onClose: () => void;
}) {
  const swatch = (colour: string): CSSProperties => ({ backgroundColor: colour });
  return (
    <Sheet title="Background" onClose={onClose}>
      {sides.length > 1 ? <Chips label="Which page" options={sides.map(([s, name]) => [String(s), name])} value={String(side)} onPick={(s) => onSide(Number(s) as 0 | 1)} /> : null}
      <div className="ph-swatches" role="group" aria-label="Colour">
        {BACKGROUNDS.map((colour) => (
          <button key={colour} type="button" aria-label={colour} aria-pressed={page.bg.toUpperCase() === colour} style={swatch(colour)} onClick={() => onChange({ bg: colour })} />
        ))}
      </div>
      <h3 className="ph-h3">Pattern</h3>
      <div className="ph-patterns">
        <button type="button" aria-pressed={!page.pattern} onClick={() => onChange({ pattern: undefined })}>
          None
        </button>
        {(Object.keys(PATTERNS) as PatternId[]).map((id) => (
          <button key={id} type="button" aria-label={PATTERNS[id].name} aria-pressed={page.pattern === id} style={{ backgroundColor: page.bg, backgroundImage: patternImage(id, isDark(page.bg)) }} onClick={() => onChange({ pattern: id })} />
        ))}
      </div>
      <Chips<Reach> label="Apply to" options={[["page", "This page"], ["spread", "Both pages"], ["book", "Whole book"]]} value={reach} onPick={onReach} />
      {cover ? (
        <>
          <h3 className="ph-h3">Cover shape</h3>
          <Chips label="Cover shape" options={COVER_STYLES.map((s) => [s.id, s.name])} value={cover.style} onPick={cover.onStyle} />
          <label className="ph-field">
            <span>Template (changes colours and layouts; your photos stay)</span>
            <select value={cover.template} onChange={(e) => cover.onTemplate(e.target.value as TemplateId)}>
              {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => (
                <option key={id} value={id}>
                  {TEMPLATES[id].name}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : null}
    </Sheet>
  );
}
