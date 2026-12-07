"use client";

// The desktop editor, designs D-01 to D-07.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveStudioBook } from "@/app/actions/books";
import { type DragEvent, type PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Logo } from "@/components/Logo";
import { type Problem, FOLD, SAFE, checkBook } from "./checks";
import { type Size, blurryPhotos } from "@/lib/print";
import { alignBox, inkFor, pageParts, pickedColours, resizing, toggleGraphic } from "./actions";
import { BookColours } from "./colours";
import { DownloadDialog } from "./Download";
import { type Element, elementsByIds } from "./elements";
import { ELEMENT_DRAG, ElementsPanel } from "./ElementsPanel";
import { Handles } from "./Handles";
import { Icon, type IconName } from "./icons";
import { lookOf, templateById,
  type Crop, type FilterId, type GraphicId, type Item, type ItemKind, type Page, type Photo, type Side, FILTERS, MAX_SPREADS, MIN_SPREADS, NO_CROP, SAMPLE_PHOTOS, type Spread, LAYOUTS, applyTemplate, autoFill, blankBook, blankPage, bookColours, editPage, freePage, isDark, isFront, keepLocked, newId, newItem, pageCount, setLayout, setSlot, setBoard, slotsOn, spreadLabel, warnings,
} from "./model";
import { CheckDialog, NewBookDialog, PhoneDialog, Preview } from "./Overlays";
import { Mini, PAGE_H, PAGE_W, SPINE_W, SpreadView, spreadWidth, type Editing, type SlotRef } from "./PageView";
import { BackgroundsPanel, LayoutsPanel, PhotosPanel, SizesPanel, TemplatesPanel, TextPanel, type Target } from "./Panels";
import { type Account, localFiles, renamePhotos, useAccountPhotos, useBook, useUploads } from "./store";
import { type AlignTo, type ColourButton, Toolbar } from "./Toolbar";
import { useCanvas } from "./useCanvas";

const TOOLS = [
  { id: "photos", name: "Photos", icon: "photos" },
  { id: "templates", name: "Templates", icon: "templates" },
  { id: "elements", name: "Elements", icon: "elements" },
  { id: "layouts", name: "Layouts", icon: "layouts" },
  { id: "sizes", name: "Sizes", icon: "rect" },
  { id: "backgrounds", name: "Backgrounds", icon: "background" },
  { id: "text", name: "Text", icon: "text" },
] as const satisfies readonly { id: string; name: string; icon: IconName }[];

type Tool = (typeof TOOLS)[number]["id"];

export function Studio({ account, canLogIn }: { account: Account | null; canLogIn: boolean }) {
  const { ready, save, book, past, canRedo, offer, answered, load, flush, bookId, commit: record, undo, redo, restore } = useBook(account, () => blankBook("Our book", "classic"));
  const router = useRouter();
  // Every change goes through here, so that a locked page cannot be altered by any panel or key.
  const commit: typeof record = (label, change, merge) => record(label, (b) => keepLocked(b, change(b)), merge);
  const local = useUploads();
  const mine = useAccountPhotos(account?.photos ?? []);
  const add = account ? mine.add : local.add;
  // The library does not record photo sizes, so each is measured as it is first drawn.
  const [sizes, setSizes] = useState<ReadonlyMap<string, Size>>(new Map());
  // Blurry depends on how big the space is, so it is judged against the book as it stands.
  const blurry = useMemo(() => blurryPhotos(book, new Map(mine.photos.flatMap((p) => (sizes.has(p.src) ? [[p.id, sizes.get(p.src)!] as const] : [])))), [book, mine.photos, sizes]);
  const library = useMemo(
    () => (account ? mine.photos.map((p) => (blurry.has(p.id) ? { ...p, low: true } : p)) : [...local.uploads, ...SAMPLE_PHOTOS]),
    [account, mine.photos, blurry, local.uploads],
  );
  const photos = useMemo(() => new Map<string, Photo>(library.map((p) => [p.id, p])), [library]);
  const thumbnails = useMemo(() => new Map<string, Photo>(library.map((p) => [p.id, { ...p, src: p.thumb ?? p.src }])), [library]);
  const [bringing, setBringing] = useState(false);

  function measure(target: EventTarget) {
    if (!account || !(target instanceof HTMLImageElement)) return;
    const src = target.getAttribute("src");
    if (!src || sizes.has(src) || !target.naturalWidth) return;
    const size = { width: target.naturalWidth, height: target.naturalHeight };
    // The small copies say nothing about the photo itself.
    if (mine.photos.some((p) => p.src === src && p.thumb !== p.src)) setSizes((old) => new Map(old).set(src, size));
  }

  /** Copies this computer’s book, and the photos added to it, into the account. */
  async function bring() {
    if (!offer) return;
    setBringing(true);
    try {
      const wanted = offer.photoIds.filter((id) => id.startsWith("up-"));
      const files = await localFiles(wanted).catch(() => []);
      const { each } = await mine.add(files.map((f) => f.file));
      const names = new Map(files.flatMap((f, i) => (each[i] ? [[f.id, each[i]!] as const] : [])));
      // A photo that did not get across is asked about again, rather than lost.
      if (names.size < wanted.length) return say("Some photos couldn’t be copied. Check your connection and try again.");
      load(renamePhotos(offer, names));
      answered();
    } finally {
      setBringing(false);
    }
  }

  /** The shop reads the saved book, so everything is saved before going there. */
  async function order(checked = false) {
    // Anything that would look wrong in print is shown first. It can be ordered all the same.
    if (!checked && checkBook(book, photos).length) return setOverlay("order-check");
    // Only a book in an account can be ordered: logging in brings the person back here to save it.
    if (!account && canLogIn) return window.location.assign("/auth/return?to=/studio");
    if (offer) return say("First answer the question about the book on this computer.");
    if (account && !(await flush())) return say("Your latest changes aren’t saved yet, so the book can’t be ordered.");
    router.push(bookId ? `/order?book=${bookId}` : "/order");
  }

  /** The saved book's id, once everything is saved. Logging in comes first without an account. */
  async function saved() {
    if (!account && canLogIn) {
      window.location.assign("/auth/return?to=/studio");
      return null;
    }
    if (offer) {
      say("First answer the question about the book on this computer.");
      return null;
    }
    return (await flush()) ? bookId : null;
  }

  async function startBook(title: string, template: Parameters<typeof blankBook>[1]) {
    if (account) {
      await flush();
      const result = await saveStudioBook(null, blankBook(title, template)).catch(() => ({ error: "No connection. Try again." }));
      if ("error" in result) return say(result.error);
      window.location.assign(`/studio?book=${result.saved.id}`);
      return;
    }
    commit("Started a new book", () => blankBook(title, template));
    setOverlay(null);
    setTool("photos");
    setView("spread");
    setIndex(0);
    setSelection({ side: 1, slot: null });
    canvas.clear();
  }

  const [tool, setTool] = useState<Tool>("photos");
  /** The panel folded away, to give the pages the whole width. */
  const [shut, setShut] = useState(false);
  const [view, setView] = useState<"spread" | "all">("spread");
  const [chosen, setIndex] = useState(0);
  const [selection, setSelection] = useState<{ side: Side; slot: number | null }>({ side: 1, slot: null });
  const [both, setBoth] = useState(false);
  const [allPages, setAllPages] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [overlay, setOverlay] = useState<"phone" | "preview" | "history" | "new" | "check" | "order-check" | "download" | null>(null);
  const [guides, setGuides] = useState(false);
  const [notice, setNotice] = useState("");
  /** The key of the item the next chosen element will take the place of. */
  const [replacing, setReplacing] = useState<string | null>(null);
  const used = useMemo(() => bookColours(book), [book]);

  // Undo can remove the spread that was open.
  const index = Math.min(chosen, book.spreads.length - 1);
  const spread = book.spreads[index];
  const cover = index === 0;
  // The front cover takes no layout, so layout tools act on the back there.
  const layoutSide: Side = cover ? 0 : selection.side;
  const slot = selection.slot;
  const canvas = useCanvas({ book, index, commit, shown: view === "spread" });
  const { item } = canvas;
  const swapping = !!item && item.key === replacing;
  const photoBox = item?.kind === "photo" ? item : undefined;
  const slotPhoto = slot === null ? null : (spread.pages[selection.side].photos[slot] ?? null);
  const selectedPhoto = photoBox ? (photoBox.photo ?? null) : slotPhoto;
  const crop = (selectedPhoto && book.crops?.[selectedPhoto]) || NO_CROP;

  function open(next: number) {
    setIndex(Math.min(book.spreads.length - 1, Math.max(0, next)));
    setSelection({ side: 1, slot: null });
    canvas.clear();
  }

  function say(message: string) {
    setNotice(message);
  }
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  /* ---------- Placing photos ---------- */

  function place(to: SlotRef, id: string) {
    commit("Placed a photo", (b) => {
      const next = editPage(b, index, [to.side], (p) => setSlot(p, to.slot, id));
      return next.photoIds.includes(id) ? next : { ...next, photoIds: [id, ...next.photoIds] };
    });
    setSelection(to);
  }

  /** A click on a photo fills the selected space, or the first empty one. */
  function pick(id: string) {
    if (photoBox) return fillBox(canvas.picked!.side, photoBox.key, id);
    if (slot !== null) return place({ side: selection.side, slot }, id);
    for (const side of [selection.side, selection.side === 0 ? 1 : 0] as Side[]) {
      const p = spread.pages[side];
      const count = slotsOn(index, side, p);
      for (let i = 0; i < count; i++) if (!p.photos[i]) return place({ side, slot: i }, id);
      const empty = p.items?.find((i) => i.fromLayout && !i.photo && !i.locked);
      if (empty) return fillBox(side, empty.key, id);
    }
    void addPhoto(selection.side, id);
  }

  /** Puts a photo straight on a page, in its own shape, wherever it is let go or else in the middle. */
  async function addPhoto(side: Side, id: string, at?: { x: number; y: number }, file?: File) {
    // A file that has just arrived is measured itself; the library has not caught up with it yet.
    const src = photos.get(id);
    const ratio = await new Promise<number>((done) => {
      const url = file ? URL.createObjectURL(file) : (src?.thumb ?? src?.src);
      if (!url) return done(4 / 3);
      const image = new Image();
      const finish = (r: number) => {
        if (file) URL.revokeObjectURL(url);
        done(r);
      };
      image.onload = () => finish(image.naturalWidth / image.naturalHeight || 4 / 3);
      // HEIC and the like cannot be read here.
      image.onerror = () => finish(4 / 3);
      image.src = url;
    });
    const w = Math.round(ratio >= 1 ? 180 : 150 * ratio);
    const h = Math.round(w / ratio);
    const next = newItem("photo", spread.pages[side].items?.length ?? 0, { photo: id, w, h });
    if (at) Object.assign(next, { x: at.x - w / 2, y: at.y - h / 2 });
    commit("Added a photo", (b) => {
      const added = editPage(b, index, [side], (p) => ({ ...p, items: [...(p.items ?? []), next] }));
      return added.photoIds.includes(id) ? added : { ...added, photoIds: [id, ...added.photoIds] };
    });
    setSelection({ side, slot: null });
    canvas.pick(side, next.key);
  }

  /** The page under a point of the board, and where on it, in page units. */
  function pointOnBoard(event: DragEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / scale;
    const y = (event.clientY - rect.top) / scale;
    const side: Side = x < spreadWidth(index) / 2 ? 0 : 1;
    const within = (n: number, max: number) => Math.min(max, Math.max(0, n));
    return { side, x: within(x - (side ? spreadWidth(index) - PAGE_W : 0), PAGE_W), y: within(y, PAGE_H) };
  }

  /** A photo or file let go on bare page, where nothing else has taken it. */
  function dropOnPage(event: DragEvent<HTMLElement>) {
    if (event.defaultPrevented) return;
    const { files } = event.dataTransfer;
    const photo = event.dataTransfer.getData("text/nc-photo");
    if (!files.length && !photo) return;
    event.preventDefault();
    const { side, ...at } = pointOnBoard(event);
    if (photo) return void addPhoto(side, photo, at);
    const file = files[0];
    void addFiles(files, (id) => void addPhoto(side, id, at, file));
  }

  /** The first press on a layout’s photo space turns the page’s spaces into boxes, free to move. */
  function free(side: Side, slot: number, event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    const el = canvas.board.current?.querySelector<HTMLElement>(`.ppage[data-side="${side}"]`);
    if (!el) return;
    const area = el.getBoundingClientRect();
    const k = area.width / PAGE_W;
    const round = (n: number) => Math.round(n * 10) / 10;
    // Measured from the middle, which a tilted frame keeps where it is.
    const boxes = [...el.querySelectorAll<HTMLElement>(".pslot")].map((s) => {
      const r = s.getBoundingClientRect();
      const w = s.offsetWidth;
      const h = s.offsetHeight;
      return { x: round((r.left + r.width / 2 - area.left) / k - w / 2), y: round((r.top + r.height / 2 - area.top) / k - h / 2), w, h };
    });
    const page = spread.pages[side];
    const template = lookOf(book);
    const next = freePage(page, boxes, isFront(index, side) ? { style: page.coverStyle ?? template.style, colour: template.arch } : undefined);
    // The space pressed is gone before the click arrives, which would then land on the page and let go.
    freeing.current = true;
    window.addEventListener("pointerup", () => setTimeout(() => (freeing.current = false)), { once: true });
    canvas.press(side, next.items![slot].key, event, () => {
      setSelection({ side, slot: null });
      commit("Freed the photo spaces", (b) => editPage(b, index, [side], () => next));
    });
  }
  const freeing = useRef(false);

  /** Puts a photo in a photo box placed freely on the page. */
  function fillBox(side: Side, key: string, id: string) {
    commit("Placed a photo", (b) => {
      const next = editPage(b, index, [side], (p) => ({ ...p, items: p.items?.map((i) => (i.key === key ? { ...i, photo: id } : i)) }));
      return next.photoIds.includes(id) ? next : { ...next, photoIds: [id, ...next.photoIds] };
    });
  }

  function dropOnItem(side: Side, key: string, data: DataTransfer) {
    if (data.files.length) return void addFiles(data.files, (id) => fillBox(side, key, id));
    const photo = data.getData("text/nc-photo");
    if (photo) return fillBox(side, key, photo);
    const raw = data.getData("text/nc-slot");
    if (!raw) return;
    const from: SlotRef = JSON.parse(raw);
    const id = spread.pages[from.side].photos[from.slot];
    if (!id) return;
    fillBox(side, key, id);
    commit("Moved a photo", (b) => editPage(b, index, [from.side], (p) => setSlot(p, from.slot, null)));
  }

  async function addFiles(files: Iterable<File>, then?: (id: string) => void) {
    const list = [...files];
    if (account) say(list.length === 1 ? "Adding your photo…" : `Adding ${list.length} photos…`);
    const { ids, kept } = await add(list);
    if (ids.length) commit("Added photos", (b) => ({ ...b, photoIds: [...ids, ...b.photoIds] }));
    if (then && ids[0]) then(ids[0]);
    if (ids.length < list.length) say(`${list.length - ids.length} file(s) couldn’t be added. Use ${account ? "JPG, PNG or HEIC" : "JPG, PNG or WebP"}.`);
    else if (!kept) say("Your browser couldn’t keep these photos. They will be gone when you close this page.");
  }

  function drop(to: SlotRef, data: DataTransfer) {
    if (data.files.length) return void addFiles(data.files, (id) => place(to, id));
    const photo = data.getData("text/nc-photo");
    if (photo) return place(to, photo);
    const raw = data.getData("text/nc-slot");
    if (!raw) return;
    const from: SlotRef = JSON.parse(raw);
    commit("Swapped photos", (b) => {
      const a = b.spreads[index].pages[from.side].photos[from.slot] ?? null;
      const z = b.spreads[index].pages[to.side].photos[to.slot] ?? null;
      const moved = editPage(b, index, [to.side], (p) => setSlot(p, to.slot, a));
      return editPage(moved, index, [from.side], (p) => setSlot(p, from.slot, z));
    });
    setSelection(to);
  }

  const [cutting, setCutting] = useState(false);

  /** Adds a copy of the picked box's photo with its background removed, and puts it in the box. */
  async function cutOut(side: Side, key: string, id: string) {
    const photo = photos.get(id);
    if (!photo) return;
    setCutting(true);
    say("Removing the background. The first time takes longer.");
    try {
      const { removeBackground } = await import("./cutout");
      const blob = await removeBackground(photo.src);
      const file = new File([blob], `${photo.name.replace(/\.\w+$/, "")} cut out.png`, { type: "image/png" });
      await addFiles([file], (made) => {
        fillBox(side, key, made);
        // The new photo is looked at the same way as the one it came from.
        commit("Removed a background", (b) => (b.crops?.[id] ? { ...b, crops: { ...b.crops, [made]: b.crops[id] } } : b));
      });
    } catch (error) {
      console.error("[ncheta] background removal:", error);
      say("The background couldn’t be removed. Check your connection and try again.");
    } finally {
      setCutting(false);
    }
  }

  function removePhoto() {
    if (slot === null || !slotPhoto) return;
    commit("Removed a photo from the page", (b) => editPage(b, index, [selection.side], (p) => setSlot(p, slot, null)));
  }

  function setCrop(change: Partial<Crop>, merge?: string) {
    if (!selectedPhoto) return;
    commit("Adjusted a photo", (b) => ({ ...b, crops: { ...b.crops, [selectedPhoto]: { ...(b.crops?.[selectedPhoto] ?? NO_CROP), ...change } } }), merge && `${merge}-${selectedPhoto}`);
  }

  /* ---------- Things added to a page ---------- */

  function onPage(label: string, change: (p: Page) => Page, side: Side = selection.side, merge?: string) {
    commit(label, (b) => editPage(b, index, [side], change), merge && `${merge}-${index}-${side}`);
  }

  function addItem(side: Side, kind: ItemKind, extra?: Parameters<typeof canvas.add>[2]) {
    setSelection({ side, slot: null });
    canvas.add(side, kind, extra);
  }

  function addElement(element: Element) {
    const side = selection.side;
    const ink = inkFor(element, spread.pages[side]);
    if (swapping) {
      canvas.swap(element, { ...element.extra, ...ink });
      setReplacing(null);
    } else addItem(side, element.kind, { ...element.extra, ...ink });
    // A new frame is waiting for its photo.
    if (element.kind === "photo") chooseTool("photos");
  }

  const TEXTS = {
    heading: { w: 300, style: { px: 18, bold: true, align: "center" as const } },
    subheading: { w: 260, style: { px: 12, bold: true, align: "center" as const } },
    body: { w: 220, style: { px: 7, align: "center" as const } },
  };

  /** An element dragged from the panel lands centred where it is let go. */
  function dropElement(event: DragEvent<HTMLElement>) {
    const element = elementsByIds([event.dataTransfer.getData(ELEMENT_DRAG)])[0];
    if (!element) return;
    const { side, x, y } = pointOnBoard(event);
    const size = newItem(element.kind, 0, element.extra);
    const at = { x: x - size.w / 2, y: y - size.h / 2 };
    setReplacing(null);
    addItem(side, element.kind, { ...element.extra, ...inkFor(element, spread.pages[side]), ...at });
    if (element.kind === "photo") chooseTool("photos");
  }

  function align(to: AlignTo) {
    // A text box is as tall as its words, which only the page knows.
    if (item && canvas.picked) canvas.place(alignBox(canvas.box, to, canvas.target?.offsetHeight));
  }

  /* ---------- Pages ---------- */

  function addPages(after = index) {
    if (book.spreads.length >= MAX_SPREADS) return say("A book holds up to 80 pages.");
    const bg = lookOf(book).page;
    commit("Added 2 pages", (b) => {
      const spreads = [...b.spreads];
      spreads.splice(after + 1, 0, { id: newId(), pages: [blankPage("blank", bg), blankPage("blank", bg)] });
      return { ...b, spreads };
    });
    setIndex(after + 1);
    setSelection({ side: 0, slot: null });
    canvas.clear();
  }

  function duplicate(of = index) {
    if (of === 0) return say("The cover can’t be duplicated. Choose a pair of pages.");
    if (book.spreads.length >= MAX_SPREADS) return say("A book holds up to 80 pages.");
    commit("Duplicated pages", (b) => {
      const spreads = [...b.spreads];
      spreads.splice(of + 1, 0, { ...structuredClone(b.spreads[of]), id: newId(), locked: undefined });
      return { ...b, spreads };
    });
    setIndex(of + 1);
    canvas.clear();
  }

  function removePages(at = index) {
    if (at === 0) return say("A book needs its cover.");
    if (book.spreads[at].locked) return say("Unlock these pages before removing them.");
    if (book.spreads.length <= MIN_SPREADS) return say("A book needs at least 20 pages.");
    commit(`Removed pages ${spreadLabel(at)}`, (b) => ({ ...b, spreads: b.spreads.filter((_, i) => i !== at) }));
    canvas.clear();
    say("Pages removed. Undo brings them back.");
  }

  function move(from: number, to: number) {
    if (from < 1 || to < 1 || from >= book.spreads.length || to >= book.spreads.length || from === to) return;
    commit("Reordered pages", (b) => {
      const spreads = [...b.spreads];
      spreads.splice(to, 0, ...spreads.splice(from, 1));
      return { ...b, spreads };
    });
    setIndex(to);
  }

  function lockPages(at: number, locked: boolean) {
    canvas.clear();
    setIndex(at);
    setSelection({ side: 1, slot: null });
    commit(locked ? "Locked pages" : "Unlocked pages", (b) => ({ ...b, spreads: b.spreads.map((s, i) => (i === at ? { ...s, locked: locked || undefined } : s)) }));
  }

  /* ---------- Tools ---------- */

  function chooseTool(id: Tool) {
    setShut(false);
    if (id !== "elements") setReplacing(null);
    setTool(id);
    setView("spread");
  }

  function background(change: Partial<Page>, merge?: string) {
    commit(
      "Changed background",
      (b) => {
        if (!allPages) return editPage(b, index, [selection.side], (p) => ({ ...p, ...change }));
        return { ...b, spreads: b.spreads.map((s) => ({ ...s, pages: [{ ...s.pages[0], ...change }, { ...s.pages[1], ...change }] })) };
      },
      merge && `${merge}-${index}-${selection.side}`,
    );
  }

  function graphic(id: GraphicId) {
    commit("Changed graphics", (b) => editPage(b, index, [selection.side], (p) => toggleGraphic(p, id)));
  }

  /* ---------- Colours ---------- */

  function colours(): ColourButton[] {
    if (!canvas.picked) return [];
    const side = canvas.picked.side;
    return pickedColours(
      spread.pages[side],
      canvas.picked.id,
      item,
      (label, change, merge) => onPage(label, change, side, merge),
      (change, merge) => canvas.changeItem(side, item!.key, change, merge, "Changed a colour"),
    );
  }

  /** The buttons beside each page. They add to that page. */
  function inserts(side: Side): { name: string; icon: IconName; run: () => void; off?: boolean }[] {
    return [
      { name: "Text", icon: "text", run: () => addItem(side, "text") },
      {
        name: "Photo",
        icon: "photos",
        run: () => {
          addItem(side, "photo");
          chooseTool("photos");
        },
      },
      { name: "QR code", icon: "qr", run: () => addItem(side, "qr") },
      {
        name: "Layout",
        icon: "layouts",
        off: isFront(index, side),
        run: () => {
          setBoth(false);
          setSelection({ side, slot: null });
          canvas.clear();
          chooseTool("layouts");
        },
      },
      { name: "Rectangle", icon: "rect", run: () => addItem(side, "rect") },
      { name: "Ellipse", icon: "ellipse", run: () => addItem(side, "ellipse") },
      {
        name: "Elements",
        icon: "elements",
        run: () => {
          setSelection({ side, slot: null });
          canvas.clear();
          chooseTool("elements");
        },
      },
    ];
  }

  /* ---------- Keyboard ---------- */

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (overlay === "preview" || overlay === "phone" || overlay === "new" || overlay === "check" || overlay === "order-check" || overlay === "download") return;
      if (event.key === "Escape") setOverlay(null);
      const from = event.target as HTMLElement;
      if (from.isContentEditable || from.closest("input, textarea, select")) return;
      const mod = event.ctrlKey || event.metaKey;
      const letter = event.key.toLowerCase();
      if (mod && letter === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      } else if (mod && letter === "y") {
        event.preventDefault();
        redo();
      } else if (spread.locked) {
        return;
      } else if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        if (canvas.picked) canvas.remove();
        else removePhoto();
      } else if (event.key === "Escape") {
        canvas.clear();
      } else if (mod && letter === "c") {
        // Words highlighted elsewhere on the screen are still copied as usual.
        if (!window.getSelection()?.toString() && canvas.copy()) {
          event.preventDefault();
          say("Copied. Choose a page and press Ctrl+V.");
        }
      } else if (mod && letter === "v" && view === "spread") {
        event.preventDefault();
        canvas.paste(canvas.picked?.side ?? selection.side);
      } else if (mod && letter === "d") {
        event.preventDefault();
        canvas.duplicate();
      } else if (canvas.picked && canvas.picked.id !== "spine" && event.key.startsWith("Arrow") && view === "spread") {
        event.preventDefault();
        const step = event.shiftKey ? 10 : 1;
        const [dx, dy] = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key] ?? [0, 0];
        canvas.place({ ...canvas.box, x: canvas.box.x + dx, y: canvas.box.y + dy }, "nudge");
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  /* ---------- Fitting the spread to the window ---------- */

  const stage = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setRoom({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(el);
    return () => observer.disconnect();
  }, [view, ready]);
  // 168px is kept free for the insert buttons on both sides, 40px below for page names.
  const fit = Math.max(0.3, Math.min((room.width - 168) / spreadWidth(index), (room.height - 80) / PAGE_H, 1.5));
  const scale = fit * zoom;

  // Keep the open spread in sight in the bottom strip.
  const filmstrip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    filmstrip.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index, ready]);

  const [playing, setPlaying] = useState(false);
  const play = () => {
    setPlaying(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlaying(true)));
    setTimeout(() => setPlaying(false), 4000);
  };

  if (!ready) return <p className="studio-loading">Opening your book…</p>;

  const choose = (side: Side, s: number | null) => {
    if (freeing.current) return;
    setSelection({ side, slot: s });
    canvas.clear();
  };

  const editing: Editing = {
    side: selection.side,
    slot,
    select: choose,
    free,
    drop,
    picked: canvas.picked,
    typing: canvas.typing,
    press: (side, id, event) => canvas.press(side, id, event, () => setSelection({ side, slot: null })),
    click: canvas.click,
    type: (side, id) => {
      setSelection({ side, slot: null });
      canvas.type(side, id);
    },
    write: canvas.write,
    stopTyping: canvas.stopTyping,
    dropOnItem,
  };

  const insertColumn = (side: Side) => (
    <div className="ins" role="group" aria-label={`Add to the ${cover ? ["back cover", "front cover"][side] : ["left page", "right page"][side]}`}>
      {inserts(side).map((b) => (
        <button key={b.name} type="button" className="insb" disabled={b.off} onClick={b.run}>
          <Icon name={b.icon} size={18} />
          {b.name}
        </button>
      ))}
    </div>
  );

  function sheetBar(each: Spread, i: number) {
    const name = i === 0 ? "Cover" : `Pages ${spreadLabel(i)}`;
    const last = book.spreads.length - 1;
    const button = (label: string, run: () => void, off = false) => (
      <button type="button" className="bare" disabled={off} onClick={run}>
        {label}
      </button>
    );
    return (
      <div className="sheet-bar" role="group" aria-label={`${name} actions`}>
        <b>{name}</b>
        {i > 0 ? button("↑ Up", () => move(i, i - 1), i === 1) : null}
        {i > 0 ? button("↓ Down", () => move(i, i + 1), i === last) : null}
        {button(each.locked ? "Unlock" : "Lock", () => lockPages(i, !each.locked))}
        {i > 0 ? button("Duplicate", () => duplicate(i)) : null}
        {i > 0 ? button("Delete", () => removePages(i)) : null}
        {button("+ Add after", () => addPages(i))}
      </div>
    );
  }

  /** The open spread: the one that can be worked on. */
  const activeSheet = () => (
    <div className="canvas-inner">
      {insertColumn(0)}
      <div>
        <div
          className={canvas.busy ? "board dragging" : "board"}
          ref={canvas.board}
          onDrop={(e) => dropOnPage(e)}
          style={{ width: spreadWidth(index) * scale, height: PAGE_H * scale }}
          // Caught on the way in, so that a photo space under the pointer does not take it.
          onDragOverCapture={(e) => e.dataTransfer.types.includes(ELEMENT_DRAG) && e.preventDefault()}
          onDropCapture={(e) => {
            if (!e.dataTransfer.types.includes(ELEMENT_DRAG)) return;
            e.preventDefault();
            e.stopPropagation();
            dropElement(e);
          }}
        >
          <div className="scaled" style={{ transform: `scale(${scale})`, width: spreadWidth(index) }}>
            <SpreadView spread={spread} index={index} book={book} photos={photos} editing={editing} />
            {/* Drawn here and not by the page, so that they never print or show elsewhere. */}
            {guides ? (
              <div className="guides" aria-hidden="true">
                {guideBoxes.map((g) => (
                  <span key={g.side} className="safe" style={{ left: g.left, width: g.width, top: SAFE, height: PAGE_H - SAFE * 2 }} />
                ))}
                {cover ? null : <span className="gutter" style={{ left: PAGE_W - FOLD, width: FOLD * 2 }} />}
              </div>
            ) : null}
          </div>
          <Handles
            ref={canvas.moveable}
            target={canvas.picked?.id === "spine" ? null : canvas.target}
            free={!!item}
            box={canvas.box}
            movable={!canvas.typing && !item?.locked}
            resize={canvas.typing || item?.locked ? "none" : resize}
            onBusy={canvas.setBusy}
            onChange={(next) => canvas.place(next)}
          />
        </div>
        <div className="page-names" style={{ gap: cover ? SPINE_W * scale : 0 }}>
          {names.map((name, side) => (
            <button
              key={name}
              type="button"
              className={selection.side === side ? "mono on" : "mono"}
              style={{ width: PAGE_W * scale }}
              aria-pressed={selection.side === side}
              onClick={() => choose(side as Side, null)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {insertColumn(1)}
    </div>
  );

  const resize = resizing(item);

  const checking = overlay === "check" || overlay === "order-check";
  const problems: Problem[] = checking ? checkBook(book, photos) : [];

  /** The parts of each page that are safe to put words on. */
  const guideBoxes = ([0, 1] as const).map((side) => {
    // The cover’s two sides have the spine between them rather than a fold.
    const left = side === 1 && !cover ? FOLD : SAFE;
    const right = side === 0 && !cover ? FOLD : SAFE;
    const start = side ? spreadWidth(index) - PAGE_W : 0;
    return { side, left: start + left, width: PAGE_W - left - right };
  });

  const totalWarnings = book.spreads.reduce((n, s, i) => n + warnings(s, i, photos), 0);
  const here = warnings(spread, index, photos);
  const target: Target = both && !cover ? "both" : layoutSide === 0 ? "left" : "right";
  const names = cover ? ["Back cover", "Front cover"] : [`Page ${index * 2 - 1}`, `Page ${index * 2}`];

  return (
    <BookColours.Provider value={used}>
    <div className={`studio${playing ? " live playing" : ""}`} onDragOver={(e) => e.preventDefault()} onDrop={(e: DragEvent) => e.preventDefault()} onLoadCapture={(e) => measure(e.target)}>
      <header className="tb">
        <Link href="/books" className="back" aria-label="Back to my books">
          <Icon name="back" size={22} />
        </Link>
        <Logo mark style={{ width: 32, height: 32 }} />
        <div className="heading">
          <h1>{book.title || "Untitled book"}</h1>
          <p className={save.state === "failed" ? "mono unsaved" : "mono saved"}>
            {offer ? "Not saved yet: answer the question below" : save.state === "saving" ? "Saving…" : save.state === "failed" ? save.message : account ? "✓ Saved to your account" : "✓ Saved on this computer"} · 28×21 hardcover · {pageCount(book)} pages
          </p>
        </div>
        <div className="steps-group">
          <button type="button" className="tbi" onClick={undo} disabled={!past.length}>
            <Icon name="undo" />
            Undo
          </button>
          <button type="button" className="tbi" onClick={redo} disabled={!canRedo}>
            <Icon name="redo" />
            Redo
          </button>
          <button type="button" className="tbi" aria-expanded={overlay === "history"} onClick={() => setOverlay(overlay === "history" ? null : "history")}>
            <Icon name="history" />
            History
          </button>
          {overlay === "history" ? (
            <div className="history">
              <p className="mono">Go back to</p>
              {past.length ? (
                <ol>
                  {past.map((step, i) => (
                    <li key={`${step.at}-${i}`}>
                      <button
                        type="button"
                        onClick={() => {
                          restore(i);
                          setOverlay(null);
                        }}
                      >
                        <span>{step.label}</span>
                        <time>{new Date(step.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
                      </button>
                    </li>
                  )).reverse()}
                </ol>
              ) : (
                <p className="hint">Changes you make appear here.</p>
              )}
            </div>
          ) : null}
        </div>
        <span className="spacer" />
        {/* A full page load: logging in must not carry anything over from this one. */}
        {!account && canLogIn ? (
          <a href="/auth/return?to=/studio" className="login">
            Log in to save to your account
          </a>
        ) : null}
        {save.state === "failed" && save.signedOut ? (
          // A new tab, so the unsaved changes here are not lost.
          <a href="/signin" target="_blank" className="login">
            Log in again
          </a>
        ) : null}
        <button type="button" className="cta2" onClick={() => setOverlay("preview")}>
          <Icon name="eye" />
          Preview
        </button>
        <button type="button" className="cta2" onClick={() => setOverlay("download")}>
          Download
        </button>
        <button type="button" className="cta" onClick={() => order()}>
          Order
        </button>
      </header>

      <div className="work">
        <nav className="rail" aria-label="Studio tools">
          {TOOLS.map((t) => (
            <button key={t.id} type="button" className={tool === t.id && view === "spread" ? "ri on" : "ri"} aria-pressed={tool === t.id && view === "spread"} onClick={() => (tool === t.id && view === "spread" && !shut ? setShut(true) : chooseTool(t.id))}>
              <Icon name={t.icon} size={22} />
              {t.name}
            </button>
          ))}
        </nav>

        {view === "spread" && !shut ? (
          <aside className="panel" aria-label={TOOLS.find((t) => t.id === tool)!.name}>
            {tool === "photos" ? <PhotosPanel book={book} library={library} onFiles={(files) => addFiles(files)} onPhone={() => setOverlay("phone")} onPick={pick} onFill={() => commit("Filled empty spaces", autoFill)} /> : null}
            {tool === "templates" ? (
              <TemplatesPanel
                current={book.template}
                coverStyle={book.spreads[0].pages[1].coverStyle ?? lookOf(book).style}
                onApply={(id) => id !== book.template && commit(`Template: ${templateById(id).name}`, (b) => applyTemplate(b, id))}
                onCoverStyle={(coverStyle) => {
                  commit("Changed cover shape", (b) => editPage(b, 0, [1], (p) => ({ ...p, coverStyle })));
                  open(0);
                }}
                onNewBook={() => setOverlay("new")}
              />
            ) : null}
            {tool === "layouts" ? (
              <LayoutsPanel
                key={`${index}-${layoutSide}`}
                spread={index}
                target={target}
                onTarget={(t) => {
                  setBoth(t === "both");
                  if (t !== "both") setSelection({ side: t === "left" ? 0 : 1, slot: null });
                }}
                current={spread.pages[layoutSide].layout}
                onApply={(id) => {
                  commit("Changed layout", (b) => editPage(b, index, target === "both" ? [0, 1] : [layoutSide], (p) => setLayout(p, id)));
                  setSelection({ side: layoutSide, slot: null });
                }}
              />
            ) : null}
            {tool === "sizes" ? (
              <SizesPanel
                spread={index}
                target={target}
                onTarget={(t) => {
                  setBoth(t === "both");
                  if (t !== "both") setSelection({ side: t === "left" ? 0 : 1, slot: null });
                }}
                current={spread.pages[layoutSide].board}
                onApply={(board) => {
                  canvas.clear();
                  commit("Changed page size", (b) => editPage(b, index, target === "both" ? [0, 1] : [layoutSide], (p) => setBoard(p, board)));
                  setSelection({ side: layoutSide, slot: null });
                }}
              />
            ) : null}
            {tool === "backgrounds" ? (
              <BackgroundsPanel
                page={spread.pages[selection.side]}
                all={allPages}
                onAll={() => setAllPages(!allPages)}
                onBackground={(bg, merge) => background({ bg }, merge)}
                onPattern={(pattern) => background({ pattern })}
                parts={pageParts(spread.pages[selection.side], isFront(index, selection.side), book.template, background, (label, change, merge) => onPage(label, change, selection.side, merge))}
              />
            ) : null}
            {tool === "elements" ? (
              <ElementsPanel
                page={spread.pages[selection.side]}
                occasion={lookOf(book).categories[0]}
                onAdd={addElement}
                onGraphic={graphic}
                onGrids={() => chooseTool("layouts")}
                onCancelReplace={swapping ? () => setReplacing(null) : undefined}
              />
            ) : null}
            {tool === "text" ? (
              <TextPanel
                spread={index}
                side={selection.side}
                names={names}
                pages={spread.pages}
                onSide={(side) => choose(side, null)}
                onAdd={(kind) => addItem(selection.side, "text", TEXTS[kind])}
                onCaption={(side) => {
                  onPage("Added a caption", (p) => ({ ...p, caption: "" }), side);
                  editing.type(side, "caption");
                }}
              />
            ) : null}
          </aside>
        ) : null}

        <main className="stage">
          {view === "spread" ? (
            <>
              {here ? (
                <p className="warnbar">
                  <Icon name="warn" size={18} />
                  {here === 1 ? "1 photo" : `${here} photos`} here may print blurry. Drag a sharper one on top.
                </p>
              ) : null}
              <div
                className="canvas"
                ref={stage}
                onScroll={canvas.scrolled}
                onPointerDown={(e) => {
                  // A press on the bare table puts everything down.
                  if (!(e.target as HTMLElement).closest(".pspread, .ins, .page-names, .moveable-control-box")) canvas.clear();
                }}
              >
                {/* One spread at a time: the strip below is where the others are chosen. */}
                <section className="onsheet" aria-label={cover ? "Cover" : `Pages ${spreadLabel(index)}`}>
                  {sheetBar(spread, index)}
                  {spread.locked ? (
                    <>
                      <p className="lockbar">
                        <Icon name="lock" size={16} />
                        These pages are locked. Unlock them to make changes.
                      </p>
                      <div className="sheet-still" style={{ width: spreadWidth(index) * scale, height: PAGE_H * scale }}>
                        <span style={{ transform: `scale(${scale})`, width: spreadWidth(index) }}>
                          <SpreadView spread={spread} index={index} book={book} photos={photos} />
                        </span>
                      </div>
                    </>
                  ) : (
                    activeSheet()
                  )}
                </section>
              </div>
              {canvas.target && canvas.picked && !canvas.busy ? (
                <Toolbar
                  key={`${canvas.picked.side}:${canvas.picked.id}`}
                  ref={canvas.bar}
                  style={canvas.placing ? { left: canvas.placing.left, top: canvas.placing.top } : { visibility: "hidden" }}
                  text={
                    canvas.isText
                      ? { style: canvas.style, font: canvas.font, units: canvas.placing?.units ?? 12, bold: canvas.placing?.bold ?? false, onStyle: canvas.setStyle, onFont: canvas.setFont, onAll: canvas.styleAll }
                      : undefined
                  }
                  colours={colours()}
                  sticker={
                    item?.kind === "sticker"
                      ? { name: item.name!, colours: item.colours, onColours: (colours, merge) => canvas.changeItem(canvas.picked!.side, item.key, { colours }, merge && `${merge}-sticker`, "Changed a colour") }
                      : undefined
                  }
                  flip={
                    item && ["photo", "shape", "line", "sticker"].includes(item.kind)
                      ? {
                          x: !!item.flipX,
                          y: !!item.flipY,
                          onFlip: (axis) => canvas.changeItem(canvas.picked!.side, item.key, axis === "x" ? { flipX: !item.flipX || undefined } : { flipY: !item.flipY || undefined }, undefined, "Flipped"),
                        }
                      : undefined
                  }
                  cutOut={photoBox?.photo && photos.has(photoBox.photo) ? { busy: cutting, run: () => cutOut(canvas.picked!.side, photoBox.key, photoBox.photo!) } : undefined}
                  // A code must stay solid to scan.
                  opacity={item && item.kind !== "qr" ? { value: item.opacity ?? 1, onChange: (opacity) => canvas.changeItem(canvas.picked!.side, item.key, { opacity }, "opacity") } : undefined}
                  motion={item ? { play, value: item.motion, onChange: (motion) => canvas.changeItem(canvas.picked!.side, item.key, { motion }, undefined, motion ? "Motion set" : "Motion removed") } : undefined}
                  onReplace={
                    item && item.kind !== "text"
                      ? () => {
                          setSelection({ side: canvas.picked!.side, slot: null });
                          setReplacing(item.key);
                          chooseTool("elements");
                        }
                      : undefined
                  }
                  onForward={item ? () => canvas.layer(1) : undefined}
                  onBackward={item ? () => canvas.layer(-1) : undefined}
                  onDuplicate={item ? canvas.duplicate : undefined}
                  onReset={canvas.movedRole ? canvas.reset : undefined}
                  onDelete={canvas.remove}
                  onAlign={item ? align : undefined}
                  locked={item?.locked}
                  onLock={item ? canvas.setLocked : undefined}
                />
              ) : null}
              {/* The space is always kept, so the pages do not jump when something is picked. */}
              <div className="adjust-slot">
                {selectedPhoto ? (
                  <div className="adjust" role="group" aria-label="Adjust photo">
                    <b>Photo</b>
                    <label>
                      Zoom
                      <input type="range" min={1} max={2.5} step={0.05} value={crop.zoom} onChange={(e) => setCrop({ zoom: +e.target.value }, "zoom")} />
                    </label>
                    <label>
                      Left–right
                      <input type="range" min={0} max={100} value={crop.x} onChange={(e) => setCrop({ x: +e.target.value }, "x")} />
                    </label>
                    <label>
                      Up–down
                      <input type="range" min={0} max={100} value={crop.y} onChange={(e) => setCrop({ y: +e.target.value }, "y")} />
                    </label>
                    <label>
                      Look
                      <select value={crop.filter ?? "none"} onChange={(e) => setCrop({ filter: e.target.value as FilterId })}>
                        {(Object.keys(FILTERS) as FilterId[]).map((id) => (
                          <option key={id} value={id}>
                            {FILTERS[id].name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button type="button" className="mini" onClick={() => setCrop({ ...NO_CROP, filter: "none" })}>
                      Reset
                    </button>
                    {slotPhoto && !photoBox ? (
                      <button type="button" className="mini danger" onClick={removePhoto}>
                        <Icon name="trash" size={16} />
                        Remove photo
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <p className="hint">Click words to select them, click again to type. Drag anything to move it.</p>
                )}
              </div>
            </>
          ) : (
            <div className="overview">
              <div className="row">
                <div>
                  <h2 className="h1">All pages</h2>
                  <p className="p">
                    Drag spreads to reorder, or hold Alt and press the arrow keys. {pageCount(book)} pages
                    {totalWarnings ? ` · ${totalWarnings} warning${totalWarnings > 1 ? "s" : ""} to check` : ""}.
                  </p>
                </div>
                <div className="actions">
                  <button type="button" className="mini" onClick={() => duplicate()}>
                    Duplicate
                  </button>
                  <button type="button" className="mini dark" onClick={() => addPages()}>
                    <Icon name="plus" size={16} />
                    Add pages
                  </button>
                </div>
              </div>
              <ul className="grid">
                {book.spreads.map((s, i) => {
                  const count = warnings(s, i, photos);
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        className={i === index ? "sheet-card on" : "sheet-card"}
                        aria-current={i === index}
                        draggable={i > 0}
                        onDragStart={(e) => e.dataTransfer.setData("text/nc-spread", String(i))}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const from = e.dataTransfer.getData("text/nc-spread");
                          if (from) move(Number(from), i);
                        }}
                        onClick={() => open(i)}
                        onDoubleClick={() => {
                          open(i);
                          setView("spread");
                        }}
                        onKeyDown={(e) => {
                          if (!e.altKey || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
                          e.preventDefault();
                          move(i, i + (e.key === "ArrowLeft" ? -1 : 1));
                        }}
                      >
                        <Mini width={232} spread={s} index={i} book={book} photos={thumbnails} />
                        <span className="row">
                          <b>{i === 0 ? "Cover" : `Pages ${spreadLabel(i)}`}</b>
                          {count ? <span className="warnpill">{count} warning{count > 1 ? "s" : ""}</span> : i > 0 ? <span className="mono grip">⋮⋮</span> : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="strip">
            <div className="sbar">
              <button type="button" className={view === "spread" ? "mini dark" : "mini"} aria-pressed={view === "spread"} onClick={() => setView("spread")}>
                Editor
              </button>
              <button type="button" className={view === "all" ? "mini dark" : "mini"} aria-pressed={view === "all"} onClick={() => setView("all")}>
                All pages
              </button>
              <span className="spacer" />
              <button type="button" className="bare" disabled={cover} onClick={() => open(index - 1)}>
                ‹ Previous
              </button>
              <span className="mono where">{spreadLabel(index)}</span>
              <button type="button" className="bare" disabled={index === book.spreads.length - 1} onClick={() => open(index + 1)}>
                Next ›
              </button>
              <span className="spacer" />
              <button type="button" className={guides ? "mini dark" : "mini"} aria-pressed={guides} disabled={view !== "spread"} title="Show where it is safe to put words" onClick={() => setGuides(!guides)}>
                <Icon name="guides" size={16} />
                Guides
              </button>
              <button type="button" className="mini" onClick={() => setOverlay("check")}>
                <Icon name="check" size={16} />
                Check book
              </button>
              <div className="zoom">
                <button type="button" className="bare" aria-label="Zoom out" disabled={zoom <= 0.5} onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
                  −
                </button>
                <button type="button" className="bare mono" aria-label="Fit to window" onClick={() => setZoom(1)}>
                  {Math.round(zoom * 100)}%
                </button>
                <button type="button" className="bare" aria-label="Zoom in" disabled={zoom >= 2} onClick={() => setZoom((z) => Math.min(2, z + 0.25))}>
                  +
                </button>
              </div>
            </div>
            <div className="sbody">
              <div className="filmstrip" ref={filmstrip}>
                {book.spreads.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    className={i === index ? "th on" : "th"}
                    aria-current={i === index}
                    onClick={() => open(i)}
                  >
                    <Mini width={104} spread={s} index={i} book={book} photos={thumbnails} />
                    <span>{spreadLabel(i)}</span>
                  </button>
                ))}
              </div>
              <div className="page-actions">
                <button type="button" className="mini dark" onClick={() => addPages()}>
                  <Icon name="plus" size={16} />
                  Add pages
                </button>
                <button type="button" className="mini" disabled={cover} onClick={() => duplicate()}>
                  Duplicate
                </button>
                <button type="button" className="mini danger" disabled={cover} onClick={() => removePages()}>
                  <Icon name="trash" size={16} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {overlay === "phone" ? (
        <PhoneDialog
          signedIn={!!account}
          onArrived={async (ids) => {
            await mine.refresh();
            commit("Added photos", (b) => ({ ...b, photoIds: [...ids.filter((id) => !b.photoIds.includes(id)), ...b.photoIds] }));
          }}
          onClose={() => setOverlay(null)}
        />
      ) : null}
      {overlay === "download" ? <DownloadDialog ready={saved} onClose={() => setOverlay(null)} /> : null}
      {overlay === "new" ? (
        <NewBookDialog current={book.template} keeps={!!account} onClose={() => setOverlay(null)} onStart={startBook} />
      ) : null}
      {overlay === "preview" ? <Preview book={book} photos={photos} start={index} onOrder={() => order()} onClose={() => setOverlay(null)} /> : null}
      {checking ? (
        <CheckDialog
          problems={problems}
          onGo={(p) => {
            setOverlay(null);
            setView("spread");
            open(p.spread);
            setSelection({ side: p.side, slot: null });
          }}
          onOrder={
            overlay === "order-check"
              ? () => {
                  setOverlay(null);
                  order(true);
                }
              : undefined
          }
          onClose={() => setOverlay(null)}
        />
      ) : null}
      {offer ? (
        <div className="bring" role="dialog" aria-label="Bring your book into your account">
          <p>
            <b>There’s a book on this computer: “{offer.title}”.</b>
            Copy it into your account? Sample photos are left out.
          </p>
          <button type="button" className="mini dark" disabled={bringing} onClick={bring}>
            {bringing ? "Copying…" : "Copy it in"}
          </button>
          <button type="button" className="mini" disabled={bringing} onClick={answered}>
            Start a fresh one
          </button>
        </div>
      ) : null}
      <div role="status" aria-live="polite" className={notice ? "toast show" : "toast"}>
        {notice}
      </div>
    </div>
    </BookColours.Provider>
  );
}
