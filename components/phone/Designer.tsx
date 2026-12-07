"use client";

// The phone designer (S2-12 to S2-16). It edits the same saved book as the desktop Studio,
// drawn by the same page components.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ElementsPanel } from "@/components/studio/ElementsPanel";
import { Handles } from "@/components/studio/Handles";
import { CheckDialog } from "@/components/studio/Overlays";
import { Mini, PAGE_H, PAGE_W, SpreadView, spreadWidth, type Editing } from "@/components/studio/PageView";
import { DownloadDialog } from "@/components/studio/Download";
import { BackgroundsPanel, SizesPanel, TemplatesPanel, type Target } from "@/components/studio/Panels";
import { Toolbar, type AlignTo } from "@/components/studio/Toolbar";
import { alignBox, inkFor, pageParts, pickedColours, resizing, toggleGraphic } from "@/components/studio/actions";
import { BookColours } from "@/components/studio/colours";
import { FOLD, SAFE, checkBook } from "@/components/studio/checks";
import type { Element } from "@/components/studio/elements";
import { useCanvas } from "@/components/studio/useCanvas";
import { type Account, useAccountPhotos, useBook } from "@/components/studio/store";
import { lookOf, templateById,
  NO_CROP, applyTemplate, autoFill, bookColours, editPage, holdsWords, isFront, pageCount, setBoard, setLayout, spreadLabel, usage, isDark,
  type Book, type Crop, type Page, type Photo, type Side,
} from "@/components/studio/model";
import { MAX_PAGES, MIN_PAGES, addPages, allPlaces, copyPages, editItem, movePages, photoAt, putPhoto, samePlace, swapPhotos, type Place } from "./book";
import { useAdding } from "./PhotoPicker";
import { Preview, useSwipe } from "./Preview";
import { Svg } from "./parts";
import { Chips, LayoutSheet, PhotoSheet, PhotosSheet, PickSheet, Sheet, TextSheet, type WordField } from "./sheets";
import { usePhotoSizes } from "./useLowPhotos";
import { blurryPhotos } from "@/lib/print";

export type SheetName = "photos" | "layout" | "text" | "background" | "preview";

type Open =
  | { name: SheetName | "templates" | "elements" | "check" | "order-check" | "sizes" | "download"; /** Elements only: swap the picked one. */ replace?: boolean }
  | { name: "photo" | "pick"; at: Place }
  | { name: "words"; id: string }
  | null;

export function Designer({ account, first }: { account: Account; first?: SheetName }) {
  const router = useRouter();
  const { ready, save, book, past, canRedo, commit, undo, redo, flush } = useBook(account);
  const mine = useAccountPhotos(account.photos);
  const [chosen, setIndex] = useState(0);
  const [side, setSide] = useState<Side>(1);
  const [open, setOpen] = useState<Open>(first ? { name: first } : null);
  /** The photo being moved, until a space is tapped for it. */
  const [moving, setMoving] = useState<Place | null>(null);
  const [allPages, setAllPages] = useState(false);
  const [sizeTarget, setSizeTarget] = useState<Target>("right");
  const [cutting, setCutting] = useState(false);
  const [note, setNote] = useState("");
  const [playing, setPlaying] = useState(false);
  /** One page filling the width, to work on small things; null shows the pair. */
  const [zoomed, setZoomed] = useState<Side | null>(null);
  const [guides, setGuides] = useState(false);
  const [aspect, setAspect] = useState(4 / 3);
  const [ordering, setOrdering] = useState({ busy: false, error: "" });
  const stage = useRef<HTMLDivElement>(null);
  const fit = useRef<HTMLDivElement>(null);
  /** Where a finger went down on the picked object. */
  const held = useRef<{ x: number; y: number } | null>(null);
  const [width, setWidth] = useState(0);

  // Undo can remove the pages that were open.
  const index = Math.min(chosen, book.spreads.length - 1);
  const spread = book.spreads[index];
  const cover = index === 0;
  const canvas = useCanvas({ book, index, commit, shown: true });
  const item = canvas.item;
  const colours = useMemo(() => bookColours(book), [book]);

  // How wide the pages can be drawn. The stage is not there until the book is open.
  useLayoutEffect(() => {
    const el = fit.current;
    if (!el) return;
    const watcher = new ResizeObserver(() => setWidth(el.clientWidth));
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [ready]);

  const spots = useMemo(() => allPlaces(book), [book]);
  const filled = spots.flatMap((at) => photoAt(book, at) ?? []);
  const empty = spots.length - filled.length;
  const { sizes, checking } = usePhotoSizes(mine.photos, filled);
  const low = useMemo(() => blurryPhotos(book, sizes), [book, sizes]);
  const photos = useMemo(() => mine.photos.map((p) => ({ ...p, low: low.has(p.id) })), [mine.photos, low]);
  const full = useMemo(() => new Map(photos.map((p) => [p.id, p])), [photos]);
  // The strip of page thumbnails draws the small copies, to spare the phone's data.
  const small = useMemo(() => new Map(photos.map((p) => [p.id, { ...p, src: p.thumb ?? p.src }])), [photos]);
  const blurry = spots.filter((at) => low.has(photoAt(book, at) ?? ""));

  const used = useMemo(() => usage(book), [book]);
  const inBook = book.photoIds.flatMap((id) => full.get(id) ?? []);
  const others = photos.filter((p) => !book.photoIds.includes(p.id));

  const go = (next: number) => {
    setIndex(Math.min(book.spreads.length - 1, Math.max(0, next)));
    setSide(1);
    setZoomed((z) => (z === null ? null : 1));
    canvas.clear();
  };
  const close = () => setOpen(null);
  const swipe = useSwipe((by) => go(index + by));
  /** Shows one page, or both, and acts on the page shown. */
  const show = (next: Side | null) => {
    setZoomed(next);
    if (next !== null) setSide(next);
    canvas.clear();
  };

  /* ---------- Photos ---------- */

  const place = (at: Place, id: string | null, label = "Placed a photo") => commit(label, (b) => putPhoto(b, at, id));

  const bring = (ids: string[]) => ids.length && commit("Added photos", (b) => ({ ...b, photoIds: [...b.photoIds, ...ids.filter((id) => !b.photoIds.includes(id))] }));

  // Where the next photo added from the phone goes, if a space was waiting for one.
  const waiting = open?.name === "pick" ? open.at : null;
  const adding = useAdding(mine.add, (ids) => {
    bring(ids);
    if (!waiting) return;
    place(waiting, ids[0]);
    setOpen(null);
  });

  function tap(at: Place) {
    setSide(at.side);
    if (at.item === undefined) canvas.clear();
    if (moving) {
      if (!samePlace(moving, at)) commit("Moved a photo", (b) => swapPhotos(b, moving, at));
      return setMoving(null);
    }
    setOpen(photoAt(book, at) ? { name: "photo", at } : { name: "pick", at });
  }

  // The crop view takes the shape of the space the photo is in.
  const photoPlace = open?.name === "photo" ? open.at : null;
  useLayoutEffect(() => {
    if (!photoPlace) return;
    const selector = photoPlace.item === undefined ? ".pslot.selected" : `[data-obj="${photoPlace.side}:${photoPlace.item}"]`;
    const el = stage.current?.querySelector<HTMLElement>(selector);
    if (el?.offsetHeight) setAspect(el.offsetWidth / el.offsetHeight);
  }, [photoPlace]);

  // An undo, or the desktop, may have emptied the space that is open.
  const photo = photoPlace ? full.get(photoAt(book, photoPlace) ?? "") : undefined;
  useEffect(() => {
    if (photoPlace && !photo) setOpen(null);
  }, [photoPlace, photo]);

  const setCrop = (id: string, change: Partial<Crop>, merge: string) =>
    commit("Adjusted a photo", (b) => ({ ...b, crops: { ...b.crops, [id]: { ...(b.crops?.[id] ?? NO_CROP), ...change } } }), `${merge}-${id}`);

  /** From the Photos panel: into the first empty space on the pages that are open. */
  function placeHere(id: string) {
    const at = spots.find((p) => p.spread === index && !photoAt(book, p) && !spread.pages[p.side].items?.some((i) => i.key === p.item && i.locked));
    if (!at) return false;
    place(at, id);
    return true;
  }

  /* ---------- Words ---------- */

  const caption = (s: Side, label: string): WordField => ({
    id: `caption-${s}`, label, value: spread.pages[s].caption ?? "", max: 160, lines: true,
    onChange: (value) => onPage("Wrote a caption", s, (p) => ({ ...p, caption: value }), "caption"),
  });

  const bookWords = (key: "title" | "kicker" | "spine", label: string): WordField => ({
    id: key, label, value: book[key], max: 40,
    onChange: (value) => commit("Changed the cover", (b) => ({ ...b, [key]: value }), key),
  });

  const itemWords = (s: Side, key: string, label: string): WordField => ({
    id: key, label, value: spread.pages[s].items?.find((i) => i.key === key)?.text ?? "", max: 600, lines: true,
    onChange: (value) => commit("Edited text", (b) => editItem(b, index, s, key, (i) => ({ ...i, text: value })), `words-${key}`),
  });

  function textFields(): WordField[] {
    const boxes = spread.pages.flatMap((p, s) => (p.items ?? []).filter((i) => holdsWords(i) && !i.locked).map((i, n) => itemWords(s as Side, i.key, `Text box ${n + 1}${cover ? "" : s ? ", right page" : ", left page"}`)));
    if (cover) return [bookWords("title", "Title"), bookWords("kicker", "Date or subtitle"), bookWords("spine", "Spine"), caption(0, "Back cover line"), ...boxes];
    return [caption(0, "Caption, left page"), caption(1, "Caption, right page"), ...boxes];
  }

  const isWords = (s: Side, id: string) => id === "title" || id === "kicker" || id === "spine" || id === "caption" || holdsWords(spread.pages[s].items?.find((i) => i.key === id));
  const openWords = (s: Side, id: string) => setOpen({ name: "words", id: id === "caption" ? `caption-${s}` : id });

  /** The first tap picks something up, to move, resize or change it. The next opens its words or photo. */
  function pressed(s: Side, id: string) {
    setSide(s);
    const there = spread.pages[s].items?.find((i) => i.key === id);
    if (moving) return there?.kind === "photo" && !there.locked ? tap({ spread: index, side: s, item: id }) : undefined;
    // The spine is too narrow to hold handles.
    if (id === "spine") return openWords(s, id);
    if (canvas.picked?.side !== s || canvas.picked.id !== id) return canvas.pick(s, id);
    if (there?.locked) return;
    if (there?.kind === "photo") return tap({ spread: index, side: s, item: id });
    if (isWords(s, id)) openWords(s, id);
  }

  const editing: Editing = {
    picked: canvas.picked,
    typing: false,
    press: () => {},
    click: (s, id) => pressed(s, id),
    type: (s, id) => pressed(s, id),
    write: () => {},
    stopTyping: () => {},
    dropOnItem: () => {},
    drop: () => {},
    side: (open?.name === "photo" || open?.name === "pick" ? open.at.side : moving?.spread === index ? moving.side : side),
    slot: (() => {
      const at = open?.name === "photo" || open?.name === "pick" ? open.at : moving?.spread === index ? moving : null;
      return at?.slot ?? null;
    })(),
    select: (s, slot) => {
      if (slot !== null) return tap({ spread: index, side: s, slot });
      setSide(s);
      canvas.clear();
    },
  };

  /* ---------- Things added to a page ---------- */

  function addElement(element: Element, replace?: boolean) {
    const ink = inkFor(element, spread.pages[side]);
    if (replace) {
      canvas.swap(element, { ...element.extra, ...ink });
      return close();
    }
    const key = canvas.add(side, element.kind, { ...element.extra, ...ink });
    canvas.stopTyping();
    if (zoomed !== null) setZoomed(side);
    // A new frame is waiting for its photo.
    if (element.kind === "photo") setOpen({ name: "pick", at: { spread: index, side, item: key } });
    else close();
  }

  function addTextBox() {
    const key = canvas.add(side, "text", { w: 260, style: { px: 14, align: "center", ...(isDark(spread.pages[side].bg) ? { colour: "#FFFFFF" } : {}) } });
    canvas.stopTyping();
    setOpen({ name: "words", id: key });
  }

  /* ---------- Pages, layout and background ---------- */

  // The front cover takes no layout, so layout tools act on the back there.
  const layoutSide: Side = cover ? 0 : side;
  const sides: [Side, string][] = cover ? [[0, "Back cover"], [1, "Front cover"]] : [[0, "Left page"], [1, "Right page"]];
  const sideChips = <Chips label="Which page" options={sides.map(([s, name]) => [String(s), name])} value={String(side)} onPick={(s) => (zoomed === null ? setSide(Number(s) as Side) : show(Number(s) as Side))} />;

  const pageActions = [
    {
      name: "Add 2 pages", off: pageCount(book) >= MAX_PAGES,
      run: () => (commit("Added 2 pages", (b) => addPages(b, index)), setIndex(index + 1), setSide(0)),
    },
    {
      name: "Copy these pages", off: cover || pageCount(book) >= MAX_PAGES,
      run: () => (commit("Duplicated pages", (b) => copyPages(b, index)), setIndex(index + 1)),
    },
    {
      name: "Remove these pages", off: cover || pageCount(book) <= MIN_PAGES,
      run: () => commit(`Removed pages ${spreadLabel(index)}`, (b) => ({ ...b, spreads: b.spreads.filter((_, i) => i !== index) })),
    },
    {
      name: "Move earlier", off: index < 2,
      run: () => (commit("Reordered pages", (b) => movePages(b, index, index - 1)), setIndex(index - 1)),
    },
    {
      name: "Move later", off: cover || index === book.spreads.length - 1,
      run: () => (commit("Reordered pages", (b) => movePages(b, index, index + 1)), setIndex(index + 1)),
    },
  ];

  const onPage = (label: string, s: Side, change: (p: Page) => Page, merge?: string) =>
    commit(label, (b) => editPage(b, index, [s], change), merge && `${merge}-${index}-${s}`);

  function background(change: Partial<Page>, merge?: string) {
    commit(
      "Changed background",
      (b) => {
        if (!allPages) return editPage(b, index, [side], (p) => ({ ...p, ...change }));
        return { ...b, spreads: b.spreads.map((s) => ({ ...s, pages: [{ ...s.pages[0], ...change }, { ...s.pages[1], ...change }] })) };
      },
      merge && `${merge}-${index}-${side}`,
    );
  }

  /* ---------- Sizes, cut-outs, motion, download ---------- */

  const sizeSides = (t: Target): Side[] => (cover ? [0] : t === "both" ? [0, 1] : [t === "left" ? 0 : 1]);

  const play = () => {
    setPlaying(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlaying(true)));
    setTimeout(() => setPlaying(false), 4000);
  };

  /** Adds a copy of the picked box's photo with its background removed, and puts it in the box. */
  async function cutOut(s: Side, key: string, id: string) {
    const source = full.get(id);
    if (!source) return;
    setCutting(true);
    setNote("Removing the background. The first time takes longer.");
    try {
      const { removeBackground } = await import("@/components/studio/cutout");
      const blob = await removeBackground(source.src);
      const file = new File([blob], `${source.name.replace(/\.\w+$/, "")} cut out.png`, { type: "image/png" });
      const { ids } = await mine.add([file]);
      const made = ids[0];
      if (!made) throw new Error("not added");
      commit("Removed a background", (b) => {
        const next = editPage(b, index, [s], (p) => ({ ...p, items: p.items?.map((i) => (i.key === key ? { ...i, photo: made } : i)) }));
        const withCrop = next.crops?.[id] ? { ...next, crops: { ...next.crops, [made]: next.crops[id] } } : next;
        return withCrop.photoIds.includes(made) ? withCrop : { ...withCrop, photoIds: [made, ...withCrop.photoIds] };
      });
      setNote("");
    } catch (error) {
      console.error("[ncheta] background removal:", error);
      setNote("The background couldn’t be removed. Check your connection and try again.");
    } finally {
      setCutting(false);
    }
  }

  // The shop and the download read the saved book, so everything is saved first.
  async function saved() {
    return (await flush()) ? account.bookId : null;
  }

  /* ---------- Ordering ---------- */

  // The shop reads the saved book, so everything is saved before going there.
  async function order() {
    setOpen({ name: "preview" });
    setOrdering({ busy: true, error: "" });
    if (await flush()) return router.push(`/order?book=${account.bookId}`);
    setOrdering({ busy: false, error: "Your latest changes aren’t saved yet. Check your connection and try again." });
  }

  if (!ready) return <p className="p ph-pad">Opening your book…</p>;

  const front = spread.pages[1];
  const wordsFor = open?.name === "words" ? textFields().filter((f) => f.id === open.id) : null;
  const listing = open?.name === "check" || open?.name === "order-check";
  const problems = listing ? checkBook(book, full) : [];

  const pageWidth = zoomed === null ? spreadWidth(index) : PAGE_W;
  const scale = width / pageWidth;
  const offset = zoomed === 1 ? spreadWidth(index) - PAGE_W : 0;
  const picked = canvas.target && canvas.picked ? canvas.picked : null;
  // The parts of each page that are safe to put words on.
  const guideBoxes = ([0, 1] as const).map((s) => {
    const left = s === 1 && !cover ? FOLD : SAFE;
    const right = s === 0 && !cover ? FOLD : SAFE;
    return { s, left: (s ? spreadWidth(index) - PAGE_W : 0) + left, width: PAGE_W - left - right };
  });

  return (
    <BookColours.Provider value={colours}>
    <div className={`ph ph-designer${playing ? " live playing" : ""}`} data-live>
      <header className="ph-head">
        <Link className="back" href="/books" aria-label="Back to my books">
          <Svg name="back" />
        </Link>
        <div>
          <h1>{book.title || "Untitled book"}</h1>
          <p className={`mono ph-save ${save.state}`} role="status">
            {save.state === "saved" ? "✓ Saved" : save.state === "saving" ? "Saving…" : save.message}
          </p>
        </div>
        <button type="button" className="ph-icon" aria-label="Undo" disabled={past.length === 0} onClick={undo}>
          <Svg name="undo" />
        </button>
        <button type="button" className="ph-icon" aria-label="Redo" disabled={!canRedo} onClick={redo}>
          <Svg name="redo" />
        </button>
        <button type="button" className="chip" onClick={() => setOpen({ name: "preview" })}>
          <Svg name="eye" size={18} /> Preview
        </button>
      </header>

      {save.state === "failed" && save.signedOut ? (
        <p className="ph-banner">
          <span>You’ve been logged out. Log in again to keep your changes.</span>
          <a href="/signin" target="_blank" rel="noreferrer">Log in</a>
        </p>
      ) : null}
      {moving ? (
        <p className="ph-banner move" role="status">
          <span>Tap the space to move the photo to. Swipe for other pages.</span>
          <button type="button" onClick={() => setMoving(null)}>Cancel</button>
        </p>
      ) : note ? (
        <p className="ph-banner" role="status">
          <span>{note}</span>
          {cutting ? null : <button type="button" onClick={() => setNote("")}>OK</button>}
        </p>
      ) : blurry.length ? (
        <p className="ph-banner">
          <Svg name="warn" size={18} />
          <span>
            {blurry.length} {blurry.length === 1 ? "photo" : "photos"} may print blurry
          </span>
          <button
            type="button"
            onClick={() => {
              const at = blurry.find((b) => b.spread === index) ?? blurry[0];
              setIndex(at.spread);
              setSide(at.side);
              setOpen({ name: "photo", at });
            }}
          >
            Fix
          </button>
        </p>
      ) : null}

      <div className="ph-view">
        <div className="seg" role="group" aria-label="Show">
          {([[null, "Both"], [0, cover ? "Back" : "Left"], [1, cover ? "Front" : "Right"]] as const).map(([value, label]) => (
            <button key={label} type="button" className={zoomed === value ? "on" : undefined} aria-pressed={zoomed === value} onClick={() => show(value)}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" className={guides ? "chip on" : "chip"} aria-pressed={guides} onClick={() => setGuides(!guides)}>
          Guides
        </button>
        <button type="button" className="chip" onClick={() => (canvas.clear(), setOpen({ name: "check" }))}>
          Check
        </button>
      </div>

      {/* A sideways drag moves the picked thing, so it only turns the page when nothing is picked. */}
      <main
        className="ph-stage"
        {...(canvas.picked ? {} : swipe)}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest(".pspread, .moveable-control-box, button")) canvas.clear();
        }}
      >
        <p className="mono">{cover ? "Cover · back and front" : `Pages ${spreadLabel(index)} of ${pageCount(book)}`}</p>
        <div ref={stage}>
          <div ref={fit}>
            <div
              className="board"
              ref={canvas.board}
              style={{ height: PAGE_H * scale, visibility: width ? undefined : "hidden" }}
              // The handles swallow the click on what they hold, so a second tap is read from the finger itself.
              onPointerDownCapture={(e) => (held.current = canvas.target?.contains(e.target as Node) ? { x: e.clientX, y: e.clientY } : null)}
              onPointerUpCapture={(e) => {
                const from = held.current;
                const on = canvas.picked;
                held.current = null;
                if (from && on && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) setTimeout(() => pressed(on.side, on.id), 50);
              }}
            >
              <div className="ph-paper">
                <div style={{ width: spreadWidth(index), height: PAGE_H, transform: `scale(${scale}) translateX(${-offset}px)`, transformOrigin: "0 0" }}>
                  <SpreadView key={spread.id} spread={spread} index={index} book={book} photos={full} editing={editing} />
                  {guides ? (
                    <div className="guides" aria-hidden="true">
                      {guideBoxes.map((g) => (
                        <span key={g.s} className="safe" style={{ left: g.left, width: g.width, top: SAFE, height: PAGE_H - SAFE * 2 }} />
                      ))}
                      {cover ? null : <span className="gutter" style={{ left: PAGE_W - FOLD, width: FOLD * 2 }} />}
                    </div>
                  ) : null}
                </div>
              </div>
              <Handles
                ref={canvas.moveable}
                // Taken away while a panel is open, or they would take the first tap on it.
                target={open || canvas.picked?.id === "spine" ? null : canvas.target}
                free={!!item}
                box={canvas.box}
                movable={!item?.locked}
                resize={item?.locked ? "none" : resizing(item)}
                onBusy={canvas.setBusy}
                onChange={(next) => canvas.place(next)}
              />
            </div>
          </div>
        </div>
        <div className="ph-turn">
          <button type="button" className="back" aria-label="Previous pages" disabled={cover} onClick={() => go(index - 1)}>
            <Svg name="back" />
          </button>
          <p>{picked ? "Drag to move. Pull a corner to resize." : "Tap a photo to change it, or tap words and stickers to move them"}</p>
          <button type="button" className="back" aria-label="Next pages" disabled={index === book.spreads.length - 1} onClick={() => go(index + 1)}>
            <Svg name="next" />
          </button>
        </div>
      </main>

      <Strip book={book} photos={small} index={index} onGo={go} />

      {picked ? (
        // The desktop's own bar for what is picked, laid along the bottom of the phone.
        <div className="studio ph-picked">
          <div className="ph-picked-head">
            <button type="button" className="chip on" onClick={canvas.clear}>
              Done
            </button>
            {item?.kind === "photo" && !item.locked ? (
              <button type="button" className="chip" onClick={() => tap({ spread: index, side: picked.side, item: item.key })}>
                Choose or crop photo
              </button>
            ) : null}
            {isWords(picked.side, picked.id) && !item?.locked ? (
              <button type="button" className="chip" onClick={() => openWords(picked.side, picked.id)}>
                Edit words
              </button>
            ) : null}
          </div>
          <Toolbar
            key={`${picked.side}:${picked.id}`}
            ref={canvas.bar}
            style={{}}
            text={
              canvas.isText
                ? { style: canvas.style, font: canvas.font, units: canvas.placing?.units ?? 12, bold: canvas.placing?.bold ?? false, onStyle: canvas.setStyle, onFont: canvas.setFont, onAll: canvas.styleAll }
                : undefined
            }
            colours={pickedColours(
              spread.pages[picked.side],
              picked.id,
              item,
              (label, change, merge) => onPage(label, picked.side, change, merge),
              (change, merge) => canvas.changeItem(picked.side, item!.key, change, merge, "Changed a colour"),
            )}
            sticker={item?.kind === "sticker" ? { name: item.name!, colours: item.colours, onColours: (next, merge) => canvas.changeItem(picked.side, item.key, { colours: next }, merge && `${merge}-sticker`, "Changed a colour") } : undefined}
            flip={
              item && ["photo", "shape", "line", "sticker"].includes(item.kind)
                ? {
                    x: !!item.flipX,
                    y: !!item.flipY,
                    onFlip: (axis) => canvas.changeItem(picked.side, item.key, axis === "x" ? { flipX: !item.flipX || undefined } : { flipY: !item.flipY || undefined }, undefined, "Flipped"),
                  }
                : undefined
            }
            cutOut={item?.kind === "photo" && item.photo && full.has(item.photo) ? { busy: cutting, run: () => cutOut(picked.side, item.key, item.photo!) } : undefined}
            motion={item ? { play, value: item.motion, onChange: (motion) => canvas.changeItem(picked.side, item.key, { motion }, undefined, motion ? "Motion set" : "Motion removed") } : undefined}
            opacity={item && item.kind !== "qr" ? { value: item.opacity ?? 1, onChange: (opacity) => canvas.changeItem(picked.side, item.key, { opacity }, "opacity") } : undefined}
            onReplace={item && item.kind !== "text" ? () => (setSide(picked.side), setOpen({ name: "elements", replace: true })) : undefined}
            onForward={item ? () => canvas.layer(1) : undefined}
            onBackward={item ? () => canvas.layer(-1) : undefined}
            onDuplicate={item ? canvas.duplicate : undefined}
            onReset={canvas.movedRole ? canvas.reset : undefined}
            onDelete={canvas.remove}
            onAlign={item ? (to: AlignTo) => canvas.place(alignBox(canvas.box, to, canvas.target?.offsetHeight)) : undefined}
            locked={item?.locked}
            onLock={item ? canvas.setLocked : undefined}
          />
        </div>
      ) : (
        <nav className="ph-tools" aria-label="Tools">
          {(
            [
              ["photos", "Photos"],
              ["templates", "Templates"],
              ["elements", "Elements"],
              ["layout", "Layout"],
              ["sizes", "Sizes"],
              ["text", "Text"],
              ["background", "Background"],
            ] as const
          ).map(([name, label]) => (
            <button key={name} type="button" onClick={() => (setMoving(null), setOpen({ name }))}>
              <Svg name={name} />
              {label}
            </button>
          ))}
        </nav>
      )}
      {adding.field}

      {open?.name === "photo" && photo ? (
        <PhotoSheet
          key={photo.id}
          photo={photo}
          crop={book.crops?.[photo.id]}
          aspect={aspect}
          low={low.has(photo.id)}
          caption={isFront(open.at.spread, open.at.side) ? undefined : (spread.pages[open.at.side].caption ?? "")}
          onCrop={(change, merge) => setCrop(photo.id, change, merge)}
          onSwap={() => setOpen({ name: "pick", at: open.at })}
          onMove={() => (setMoving(open.at), close())}
          onCaption={caption(open.at.side, "").onChange}
          onRemove={() => (place(open.at, null, "Removed a photo from the page"), close())}
          onClose={close}
        />
      ) : null}

      {open?.name === "pick" ? (
        <PickSheet inBook={inBook} others={others} low={low} used={used} adding={adding} onPick={(id) => (place(open.at, id), close())} onClose={close} />
      ) : null}

      {open?.name === "photos" ? (
        <PhotosSheet
          inBook={inBook}
          others={others}
          low={low}
          used={used}
          adding={adding}
          empty={empty}
          onFill={() => (commit("Filled empty spaces", autoFill), close())}
          onBring={bring}
          onPlace={(id) => (placeHere(id) ? (close(), true) : false)}
          onTakeOut={(ids) => commit("Took unused photos out", (b) => ({ ...b, photoIds: b.photoIds.filter((id) => !ids.includes(id)) }))}
          onClose={close}
        />
      ) : null}

      {open?.name === "layout" ? (
        <LayoutSheet
          page={isFront(index, layoutSide) ? undefined : spread.pages[layoutSide]}
          sides={cover ? [] : sides}
          side={layoutSide}
          onSide={setSide}
          onLayout={(id) => onPage("Changed layout", layoutSide, (p) => setLayout(p, id))}
          pages={pageActions}
          onClose={close}
        />
      ) : null}

      {open?.name === "text" ? (
        <TextSheet
          fields={textFields()}
          font={cover ? (book.font ?? lookOf(book).font) : undefined}
          onFont={cover ? (font) => commit("Changed the lettering", (b) => ({ ...b, font })) : undefined}
          pages={sideChips}
          onAddBox={addTextBox}
          onClose={close}
        />
      ) : null}
      {wordsFor?.length ? <TextSheet key={wordsFor[0].id} fields={wordsFor} focus={wordsFor[0].id} onClose={close} /> : null}

      {open?.name === "templates" ? (
        <Sheet title="Templates" onClose={close}>
          <div className="studio ph-panel">
            <TemplatesPanel
              current={book.template}
              coverStyle={book.spreads[0].pages[1].coverStyle ?? lookOf(book).style}
              onApply={(id) => id !== book.template && commit(`Template: ${templateById(id).name}`, (b) => applyTemplate(b, id))}
              onCoverStyle={(coverStyle) => (commit("Changed cover shape", (b) => editPage(b, 0, [1], (p) => ({ ...p, coverStyle }))), go(0))}
              onNewBook={async () => (await flush()) && router.push("/create")}
            />
          </div>
        </Sheet>
      ) : null}

      {open?.name === "elements" ? (
        <Sheet title="Elements" onClose={close}>
          {open.replace ? null : sideChips}
          <div className="studio ph-panel">
            <ElementsPanel
              touch
              page={spread.pages[side]}
              occasion={lookOf(book).categories[0]}
              onAdd={(element) => addElement(element, open.replace)}
              onGraphic={(id) => commit("Changed graphics", (b) => editPage(b, index, [side], (p) => toggleGraphic(p, id)))}
              onGrids={() => setOpen({ name: "layout" })}
              onCancelReplace={open.replace ? close : undefined}
            />
          </div>
        </Sheet>
      ) : null}

      {open?.name === "sizes" ? (
        <Sheet title="Sizes" onClose={close}>
          <div className="studio ph-panel">
            <SizesPanel
              spread={index}
              target={cover ? "left" : sizeTarget}
              onTarget={(t) => (setSizeTarget(t), t !== "both" && setSide(t === "left" ? 0 : 1))}
              current={spread.pages[cover ? 0 : sizeTarget === "left" ? 0 : sizeTarget === "right" ? 1 : side].board}
              onApply={(board) => {
                canvas.clear();
                commit("Changed page size", (b) => editPage(b, index, sizeSides(sizeTarget), (p) => setBoard(p, board)));
                close();
              }}
            />
          </div>
        </Sheet>
      ) : null}

      {open?.name === "download" ? <DownloadDialog ready={saved} onClose={close} /> : null}

      {open?.name === "background" ? (
        <Sheet title="Background" onClose={close}>
          {sideChips}
          <div className="studio ph-panel">
            <BackgroundsPanel
              page={spread.pages[side]}
              all={allPages}
              onAll={() => setAllPages(!allPages)}
              onBackground={(bg, merge) => background({ bg }, merge)}
              onPattern={(pattern) => background({ pattern })}
              parts={pageParts(spread.pages[side], isFront(index, side), book.template, background, (label, change, merge) => onPage(label, side, change, merge))}
            />
          </div>
        </Sheet>
      ) : null}

      {open?.name === "check" || open?.name === "order-check" ? (
        <CheckDialog
          problems={problems}
          onGo={(problem) => (go(problem.spread), show(problem.side), close())}
          onOrder={open.name === "order-check" ? order : undefined}
          onClose={close}
        />
      ) : null}

      {open?.name === "preview" ? (
        <Preview book={book} photos={full} low={blurry.length} checking={checking} empty={empty} busy={ordering.busy} error={ordering.error} onDownload={() => setOpen({ name: "download" })} onOrder={() => (checkBook(book, full).length ? setOpen({ name: "order-check" }) : order())} onClose={close} />
      ) : null}
    </div>
    </BookColours.Provider>
  );
}

/** Every pair of pages, small, to move between them. */
function Strip({ book, photos, index, onGo }: { book: Book; photos: Map<string, Photo>; index: number; onGo: (index: number) => void }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    list.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [index]);
  return (
    <ol className="ph-strip" ref={list}>
      {book.spreads.map((s, i) => (
        <li key={s.id}>
          <button type="button" aria-current={i === index} aria-label={i === 0 ? "Cover" : `Pages ${spreadLabel(i)}`} onClick={() => onGo(i)}>
            <Mini spread={s} index={i} book={book} photos={photos} width={64} />
            <span>{spreadLabel(i)}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
