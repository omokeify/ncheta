"use client";

// The phone designer (S2-12 to S2-16). It edits the same saved book as the desktop Studio,
// drawn by the same page components.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mini, PAGE_H, SpreadView, spreadWidth, type Editing } from "@/components/studio/PageView";
import { type Account, useAccountPhotos, useBook } from "@/components/studio/store";
import {
  NO_CROP, TEMPLATES, applyTemplate, autoFill, editPage, holdsWords, isFront, pageCount, setLayout, spreadLabel, usage,
  type Book, type CoverStyle, type Crop, type Page, type Photo, type Side,
} from "@/components/studio/model";
import { MAX_PAGES, MIN_PAGES, addPages, allPlaces, copyPages, editItem, movePages, photoAt, putPhoto, samePlace, swapPhotos, type Place } from "./book";
import { useAdding } from "./PhotoPicker";
import { Preview, useSwipe } from "./Preview";
import { Scaled } from "./Scaled";
import { Svg } from "./parts";
import { BackgroundSheet, LayoutSheet, PhotoSheet, PhotosSheet, PickSheet, Sheet, TextSheet, type Reach, type WordField } from "./sheets";
import { usePhotoSizes } from "./useLowPhotos";
import { blurryPhotos } from "@/lib/print";

export type SheetName = "photos" | "layout" | "text" | "background" | "preview";

type Open = { name: SheetName } | { name: "photo" | "pick"; at: Place } | { name: "words"; side: Side; id: string } | { name: "item"; side: Side; id: string } | null;

export function Designer({ account, first }: { account: Account; first?: SheetName }) {
  const router = useRouter();
  const { ready, save, book, past, canRedo, commit, undo, redo, flush } = useBook(account);
  const mine = useAccountPhotos(account.photos);
  const [chosen, setIndex] = useState(0);
  const [side, setSide] = useState<Side>(1);
  const [open, setOpen] = useState<Open>(first ? { name: first } : null);
  /** The photo being moved, until a space is tapped for it. */
  const [moving, setMoving] = useState<Place | null>(null);
  const [reach, setReach] = useState<Reach>("page");
  const [aspect, setAspect] = useState(4 / 3);
  const [ordering, setOrdering] = useState({ busy: false, error: "" });
  const stage = useRef<HTMLDivElement>(null);

  // Undo can remove the pages that were open.
  const index = Math.min(chosen, book.spreads.length - 1);
  const spread = book.spreads[index];
  const cover = index === 0;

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
  };
  const close = () => setOpen(null);
  const swipe = useSwipe((by) => go(index + by));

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

  const onPage = (label: string, s: Side, change: (p: Page) => Page, merge?: string) =>
    commit(label, (b) => editPage(b, index, [s], change), merge && `${merge}-${index}-${s}`);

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

  /** A tap on something placed on a page, or on the page's own words. */
  function pressed(s: Side, id: string) {
    setSide(s);
    const item = spread.pages[s].items?.find((i) => i.key === id);
    // Something locked can only be unlocked.
    if (item?.locked) return moving ? undefined : setOpen({ name: "item", side: s, id });
    if (item?.kind === "photo") return tap({ spread: index, side: s, item: id });
    if (moving) return;
    if (id === "title" || id === "kicker" || id === "spine") return setOpen({ name: "words", side: s, id });
    if (id === "caption") return setOpen({ name: "words", side: s, id: `caption-${s}` });
    if (item && holdsWords(item)) return setOpen({ name: "words", side: s, id });
    setOpen({ name: "item", side: s, id });
  }

  const editing: Editing = {
    picked:
      open?.name === "item" || open?.name === "words" ? { side: open.side, id: open.id.replace(/-\d$/, "") }
      : photoPlace?.item !== undefined ? { side: photoPlace.side, id: photoPlace.item }
      : null,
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
      if (slot === null) return setSide(s);
      tap({ spread: index, side: s, slot });
    },
  };

  /* ---------- Pages, layout and background ---------- */

  // The front cover takes no layout, so layout tools act on the back there.
  const layoutSide: Side = cover ? 0 : side;
  const sides: [Side, string][] = cover ? [[0, "Back cover"], [1, "Front cover"]] : [[0, "Left page"], [1, "Right page"]];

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

  function background(change: Partial<Page>) {
    commit("Changed background", (b) => {
      if (reach === "book") return { ...b, spreads: b.spreads.map((s) => ({ ...s, pages: [{ ...s.pages[0], ...change }, { ...s.pages[1], ...change }] })) };
      return editPage(b, index, reach === "spread" ? [0, 1] : [side], (p) => ({ ...p, ...change }));
    });
  }

  /* ---------- Ordering ---------- */

  // The shop reads the saved book, so everything is saved before going there.
  async function order() {
    setOrdering({ busy: true, error: "" });
    if (await flush()) return router.push(`/order?book=${account.bookId}`);
    setOrdering({ busy: false, error: "Your latest changes aren’t saved yet. Check your connection and try again." });
  }

  if (!ready) return <p className="p ph-pad">Opening your book…</p>;

  const front = spread.pages[1];
  const item = open?.name === "item" ? spread.pages[open.side].items?.find((i) => i.key === open.id) : undefined;
  const wordsFor = open?.name === "words" ? textFields() : null;

  return (
    <div className="ph ph-designer" data-live>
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

      <main className="ph-stage" {...swipe}>
        <p className="mono">{cover ? "Cover · back and front" : `Pages ${spreadLabel(index)} of ${pageCount(book)}`}</p>
        <div ref={stage}>
          <Scaled width={spreadWidth(index)} height={PAGE_H} className="ph-paper">
            <SpreadView key={spread.id} spread={spread} index={index} book={book} photos={full} editing={editing} />
          </Scaled>
        </div>
        <div className="ph-turn">
          <button type="button" className="back" aria-label="Previous pages" disabled={cover} onClick={() => go(index - 1)}>
            <Svg name="back" />
          </button>
          <p>Tap a photo to swap, crop or caption</p>
          <button type="button" className="back" aria-label="Next pages" disabled={index === book.spreads.length - 1} onClick={() => go(index + 1)}>
            <Svg name="next" />
          </button>
        </div>
      </main>

      <Strip book={book} photos={small} index={index} onGo={go} />

      <nav className="ph-tools" aria-label="Tools">
        {(
          [
            ["photos", "Photos"],
            ["layout", "Layout"],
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
          font={cover ? (book.font ?? TEMPLATES[book.template].font) : undefined}
          onFont={cover ? (font) => commit("Changed the lettering", (b) => ({ ...b, font })) : undefined}
          onClose={close}
        />
      ) : null}
      {open?.name === "words" && wordsFor ? <TextSheet key={open.id} fields={wordsFor.filter((f) => f.id === open.id)} focus={open.id} onClose={close} /> : null}

      {open?.name === "background" ? (
        <BackgroundSheet
          page={spread.pages[side]}
          sides={sides}
          side={side}
          onSide={setSide}
          reach={reach}
          onReach={setReach}
          onChange={background}
          cover={
            isFront(index, side)
              ? {
                  template: book.template,
                  style: front.coverStyle ?? TEMPLATES[book.template].style,
                  onTemplate: (id) => commit("Changed template", (b) => applyTemplate(b, id)),
                  onStyle: (id) => onPage("Changed the cover", 1, (p) => ({ ...p, coverStyle: id as CoverStyle })),
                }
              : undefined
          }
          onClose={close}
        />
      ) : null}

      {open?.name === "item" ? (
        <Sheet title={item?.locked ? "Locked" : open.id === "qr" || item?.kind === "qr" ? "QR code" : "Decoration"} onClose={close}>
          <p className="p">
            {item?.locked ? "This is locked so it isn’t changed by accident." : open.id === "qr" || item?.kind === "qr" ? "This code opens your book online once it is ordered." : "Move, resize or recolour it in the Studio on a computer."}
          </p>
          {item?.locked ? (
            <button type="button" className="cta2" onClick={() => (commit("Unlocked an element", (b) => editItem(b, index, open.side, open.id, (i) => ({ ...i, locked: false }))), close())}>
              Unlock
            </button>
          ) : (
          <button
            type="button"
            className="cta2 ph-danger"
            onClick={() => {
              if (open.id === "qr") onPage("Removed the QR code", open.side, (p) => ({ ...p, qr: false }));
              else commit("Removed an element", (b) => editItem(b, index, open.side, open.id, () => null));
              close();
            }}
          >
            <Svg name="trash" size={18} /> Remove it
          </button>
          )}
        </Sheet>
      ) : null}

      {open?.name === "preview" ? (
        <Preview book={book} photos={full} low={blurry.length} checking={checking} empty={empty} busy={ordering.busy} error={ordering.error} onOrder={order} onClose={close} />
      ) : null}
    </div>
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
