"use client";

// The desktop editor, designs D-01 to D-07.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveStudioBook } from "@/app/actions/books";
import { type DragEvent, useEffect, useMemo, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { type Problem, FOLD, SAFE, checkBook, extent } from "./checks";
import { type Size, blurryPhotos } from "@/lib/print";
import { BookColours, scans } from "./colours";
import { type Element, EDGES, elementsByIds } from "./elements";
import { ELEMENT_DRAG, ElementsPanel } from "./ElementsPanel";
import { Handles } from "./Handles";
import { Icon, type IconName } from "./icons";
import {
  type Crop, type FilterId, type GraphicId, type Item, type ItemKind, type Page, type Photo, type Side, FILTERS, MAX_SPREADS, MIN_SPREADS, NO_CROP, SAMPLE_PHOTOS, TEMPLATES,
  LAYOUTS, applyTemplate, autoFill, blankPage, bookColours, editPage, emptyBook, isDark, isFront, markItem, newId, newItem, pageCount, setLayout, setSlot, slotCount, spreadLabel, warnings,
} from "./model";
import { CheckDialog, NewBookDialog, PhoneDialog, Preview } from "./Overlays";
import { Mini, PAGE_H, PAGE_W, SPINE_W, SpreadView, spreadWidth, type Editing, type SlotRef } from "./PageView";
import { BackgroundsPanel, type ColourPart, LayoutsPanel, PhotosPanel, TemplatesPanel, TextPanel, type Target } from "./Panels";
import { type Account, localFiles, renamePhotos, useAccountPhotos, useBook, useUploads } from "./store";
import { type AlignTo, type ColourButton, Toolbar } from "./Toolbar";
import { useCanvas } from "./useCanvas";

const TOOLS = [
  { id: "photos", name: "Photos", icon: "photos" },
  { id: "templates", name: "Templates", icon: "templates" },
  { id: "elements", name: "Elements", icon: "elements" },
  { id: "layouts", name: "Layouts", icon: "layouts" },
  { id: "backgrounds", name: "Backgrounds", icon: "background" },
  { id: "text", name: "Text", icon: "text" },
] as const satisfies readonly { id: string; name: string; icon: IconName }[];

type Tool = (typeof TOOLS)[number]["id"];

export function Studio({ account, canLogIn }: { account: Account | null; canLogIn: boolean }) {
  const { ready, save, book, past, canRedo, offer, answered, load, flush, bookId, commit, undo, redo, restore } = useBook(account);
  const router = useRouter();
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

  async function startBook(title: string, template: Parameters<typeof emptyBook>[1]) {
    if (account) {
      await flush();
      const result = await saveStudioBook(null, emptyBook(title, template)).catch(() => ({ error: "No connection. Try again." }));
      if ("error" in result) return say(result.error);
      window.location.assign(`/studio?book=${result.saved.id}`);
      return;
    }
    commit("Started a new book", () => emptyBook(title, template));
    setOverlay(null);
    setTool("photos");
    setView("spread");
    setIndex(0);
    setSelection({ side: 1, slot: null });
    canvas.clear();
  }

  const [tool, setTool] = useState<Tool>("photos");
  const [view, setView] = useState<"spread" | "all">("spread");
  const [chosen, setIndex] = useState(0);
  const [selection, setSelection] = useState<{ side: Side; slot: number | null }>({ side: 1, slot: null });
  const [both, setBoth] = useState(false);
  const [allPages, setAllPages] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [overlay, setOverlay] = useState<"phone" | "preview" | "history" | "new" | "check" | "order-check" | null>(null);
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
      const count = isFront(index, side) ? 1 : slotCount(p);
      for (let i = 0; i < count; i++) if (!p.photos[i]) return place({ side, slot: i }, id);
    }
    say("These pages are full. Click a photo on the page, then choose its replacement.");
  }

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

  /** Lines and words are drawn in whichever ink shows up on the page. */
  function inkFor(element: Element, side: Side) {
    if (!isDark(spread.pages[side].bg)) return {};
    return element.kind === "line" ? { fill: "#FFFFFF" } : element.kind === "text" ? { style: { ...element.extra.style, colour: "#FFFFFF" } } : {};
  }

  function addElement(element: Element) {
    const side = selection.side;
    const ink = inkFor(element, side);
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
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / scale;
    const y = (event.clientY - rect.top) / scale;
    const side: Side = x < spreadWidth(index) / 2 ? 0 : 1;
    const size = newItem(element.kind, 0, element.extra);
    const within = (n: number, max: number) => Math.min(max, Math.max(0, n));
    const at = {
      x: within(x - (side ? spreadWidth(index) - PAGE_W : 0), PAGE_W) - size.w / 2,
      y: within(y, PAGE_H) - size.h / 2,
    };
    setReplacing(null);
    addItem(side, element.kind, { ...element.extra, ...inkFor(element, side), ...at });
    if (element.kind === "photo") chooseTool("photos");
  }

  /** Lines up the picked item with the safe area of its page. */
  function align(to: AlignTo) {
    if (!item || !canvas.picked) return;
    // A text box is as tall as its words, which only the page knows.
    const h = canvas.target?.offsetHeight || item.h;
    const size = extent(item.w, h, item.turn);
    const next = { ...canvas.box };
    if (to === "left") next.x = SAFE + (size.w - item.w) / 2;
    if (to === "centre") next.x = (PAGE_W - item.w) / 2;
    if (to === "right") next.x = PAGE_W - SAFE - (size.w + item.w) / 2;
    if (to === "top") next.y = SAFE + (size.h - h) / 2;
    if (to === "middle") next.y = (PAGE_H - h) / 2;
    if (to === "bottom") next.y = PAGE_H - SAFE - (size.h + h) / 2;
    canvas.place(next);
  }

  /* ---------- Pages ---------- */

  function addPages() {
    if (book.spreads.length >= MAX_SPREADS) return say("A book holds up to 80 pages.");
    const bg = TEMPLATES[book.template].page;
    commit("Added 2 pages", (b) => {
      const spreads = [...b.spreads];
      spreads.splice(index + 1, 0, { id: newId(), pages: [blankPage("pair", bg), blankPage("full", bg)] });
      return { ...b, spreads };
    });
    setIndex(index + 1);
    setSelection({ side: 0, slot: null });
    canvas.clear();
  }

  function duplicate() {
    if (cover) return say("The cover can’t be duplicated. Choose a pair of pages.");
    if (book.spreads.length >= MAX_SPREADS) return say("A book holds up to 80 pages.");
    commit("Duplicated pages", (b) => {
      const spreads = [...b.spreads];
      spreads.splice(index + 1, 0, { ...structuredClone(b.spreads[index]), id: newId() });
      return { ...b, spreads };
    });
    setIndex(index + 1);
  }

  function removePages() {
    if (cover) return say("A book needs its cover.");
    if (book.spreads.length <= MIN_SPREADS) return say("A book needs at least 20 pages.");
    commit(`Removed pages ${spreadLabel(index)}`, (b) => ({ ...b, spreads: b.spreads.filter((_, i) => i !== index) }));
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

  /* ---------- Tools ---------- */

  function chooseTool(id: Tool) {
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

  /** Photo corners sit on the layout's photos; the other decorations are items. */
  function graphic(id: GraphicId) {
    commit("Changed graphics", (b) =>
      editPage(b, index, [selection.side], (p) => {
        if (id === "corners") return { ...p, graphics: p.graphics.includes(id) ? [] : [id] };
        const there = p.items?.some((i) => i.kind === "mark" && i.name === id);
        return { ...p, items: there ? p.items!.filter((i) => !(i.kind === "mark" && i.name === id)) : [...(p.items ?? []), markItem(id, isDark(p.bg))] };
      }),
    );
  }

  /* ---------- Colours ---------- */

  /** The other colours of the open page, for the Backgrounds panel. */
  function pageParts(): ColourPart[] {
    const p = spread.pages[selection.side];
    const front = isFront(index, selection.side);
    const part = (name: string, key: "patternColour" | "mountColour" | "cornerColour" | "accent" | "spineColour", fallback?: string): ColourPart => ({
      name,
      value: p[key] ?? fallback,
      onChange: (colour, merge) => (key === "patternColour" ? background({ [key]: colour }, merge && `${merge}-${key}`) : onPage("Changed a colour", (old) => ({ ...old, [key]: colour }), selection.side, merge && `${merge}-${key}`)),
    });
    const shape = LAYOUTS[p.layout].shape;
    return [
      ...(p.pattern ? [part("Pattern", "patternColour")] : []),
      ...(front ? [part("Cover shape", "accent", TEMPLATES[book.template].arch), part("Spine", "spineColour", p.bg)] : []),
      ...(!front && (shape === "polaroid" || shape === "matted") ? [part("Photo borders", "mountColour", "#FFFFFF")] : []),
      ...(!front && p.graphics.includes("corners") ? [part("Photo corners", "cornerColour", "#000000")] : []),
    ];
  }

  /** The colour buttons for whatever is picked, apart from its words. */
  function pickedColours(): ColourButton[] {
    if (!canvas.picked) return [];
    const side = canvas.picked.side;
    const unscannable = "Too faint to scan. The code must be much darker than its background.";
    const code = (ink: string | undefined, back: string | undefined, set: (change: { ink?: string; back?: string }, merge?: string) => void): ColourButton[] => [
      { label: "Code colour", value: ink ?? "#000000", onChange: (c, merge) => set({ ink: c }, merge), onClear: () => set({ ink: undefined, back: undefined }), refuse: (c) => (scans(c, back ?? "#FFFFFF") ? undefined : unscannable) },
      { label: "Code background", value: back ?? "#FFFFFF", onChange: (c, merge) => set({ back: c }, merge), onClear: () => set({ ink: undefined, back: undefined }), refuse: (c) => (scans(ink ?? "#000000", c) ? undefined : unscannable) },
    ];
    if (canvas.picked.id === "qr") {
      const p = spread.pages[side];
      return code(p.qrColours?.ink, p.qrColours?.back, (change, merge) => onPage("Changed a colour", (old) => ({ ...old, qrColours: { ...old.qrColours, ...change } }), side, merge && `${merge}-qr`));
    }
    if (!item) return [];
    const set = (change: Partial<Item>, merge?: string) => canvas.changeItem(side, item.key, change, merge && `${merge}-${Object.keys(change)[0]}`, "Changed a colour");
    const fill = (label: string, fallback?: string): ColourButton => ({ label, value: item.fill ?? fallback, onChange: (c, merge) => set({ fill: c }, merge) });
    const back = (label: string): ColourButton => ({ label, value: item.back, onChange: (c, merge) => set({ back: c }, merge) });
    if (item.kind === "rect" || item.kind === "ellipse" || item.kind === "shape") return [fill("Shape colour")];
    if (item.kind === "line") return [fill("Line colour")];
    if (item.kind === "qr") return code(item.fill, item.back, (change, merge) => set({ ...("ink" in change ? { fill: change.ink } : {}), ...("back" in change ? { back: change.back } : {}) }, merge));
    if (item.kind === "photo" && item.edge && item.edge in EDGES) {
      const drawn = { white: "#FFFFFF", polaroid: "#FFFFFF", gold: "#C99A2E", double: "#243838", shadow: "#000000", tape: "#F6D77A", film: "#111111", corners: "#243838", mat: "#FFFFFF", soft: "#FFFFFF" }[item.edge as keyof typeof EDGES];
      return [{ ...fill("Border colour", drawn), onClear: () => set({ fill: undefined }) }];
    }
    if (item.kind !== "mark") return [];
    if (item.name === "word") return [fill("Border colour"), back("Background colour")];
    if (item.name === "uli")
      return [["Dot colour", "#FF7833"], ["Arch colour", "#000000"], ["Bars colour", "#243838"]].map(([label, drawn]) => ({
        label,
        value: item.colours?.[drawn] ?? drawn,
        onChange: (c, merge) => set({ colours: { ...item.colours, [drawn]: c } }, merge && `${merge}-${drawn}`),
      }));
    return [fill("Colour")];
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
      if (overlay === "preview" || overlay === "phone" || overlay === "new" || overlay === "check" || overlay === "order-check") return;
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
  const fit = Math.max(0.3, Math.min((room.width - 168) / spreadWidth(index), (room.height - 40) / PAGE_H, 1.5));
  const scale = fit * zoom;

  // Keep the open spread in sight in the bottom strip.
  const filmstrip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    filmstrip.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index, ready]);

  if (!ready) return <p className="studio-loading">Opening your book…</p>;

  const choose = (side: Side, s: number | null) => {
    setSelection({ side, slot: s });
    canvas.clear();
  };

  const editing: Editing = {
    side: selection.side,
    slot,
    select: choose,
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

  const resize = !item ? "none" : item.kind === "text" || item.kind === "line" || (item.kind === "mark" && item.name === "word") ? "width" : item.kind === "sticker" || item.kind === "qr" || (item.kind === "mark" && item.name === "dot") || (item.kind === "photo" && item.name) ? "ratio" : "free";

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
    <div className="studio" onDragOver={(e) => e.preventDefault()} onDrop={(e: DragEvent) => e.preventDefault()} onLoadCapture={(e) => measure(e.target)}>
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
        <button type="button" className="cta" onClick={() => order()}>
          Order
        </button>
      </header>

      <div className="work">
        <nav className="rail" aria-label="Studio tools">
          {TOOLS.map((t) => (
            <button key={t.id} type="button" className={tool === t.id && view === "spread" ? "ri on" : "ri"} aria-pressed={tool === t.id && view === "spread"} onClick={() => chooseTool(t.id)}>
              <Icon name={t.icon} size={22} />
              {t.name}
            </button>
          ))}
        </nav>

        {view === "spread" ? (
          <aside className="panel" aria-label={TOOLS.find((t) => t.id === tool)!.name}>
            {tool === "photos" ? <PhotosPanel book={book} library={library} onFiles={(files) => addFiles(files)} onPhone={() => setOverlay("phone")} onPick={pick} onFill={() => commit("Filled empty spaces", autoFill)} /> : null}
            {tool === "templates" ? (
              <TemplatesPanel
                current={book.template}
                coverStyle={book.spreads[0].pages[1].coverStyle ?? TEMPLATES[book.template].style}
                onApply={(id) => id !== book.template && commit(`Template: ${TEMPLATES[id].name}`, (b) => applyTemplate(b, id))}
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
            {tool === "backgrounds" ? (
              <BackgroundsPanel
                page={spread.pages[selection.side]}
                all={allPages}
                onAll={() => setAllPages(!allPages)}
                onBackground={(bg, merge) => background({ bg }, merge)}
                onPattern={(pattern) => background({ pattern })}
                parts={pageParts()}
              />
            ) : null}
            {tool === "elements" ? (
              <ElementsPanel
                page={spread.pages[selection.side]}
                occasion={TEMPLATES[book.template].categories[0]}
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
                <div className="canvas-inner">
                  {insertColumn(0)}
                  <div>
                    <div
                      className="board"
                      ref={canvas.board}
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
                  colours={pickedColours()}
                  sticker={
                    item?.kind === "sticker"
                      ? { name: item.name!, colours: item.colours, onColours: (colours, merge) => canvas.changeItem(canvas.picked!.side, item.key, { colours }, merge && `${merge}-sticker`, "Changed a colour") }
                      : undefined
                  }
                  opacity={item && item.kind !== "text" && item.kind !== "photo" && item.kind !== "qr" ? { value: item.opacity ?? 1, onChange: (opacity) => canvas.changeItem(canvas.picked!.side, item.key, { opacity }, "opacity") } : undefined}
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
                  <button type="button" className="mini" onClick={duplicate}>
                    Duplicate
                  </button>
                  <button type="button" className="mini dark" onClick={addPages}>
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
                One spread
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
                <button type="button" className="mini dark" onClick={addPages}>
                  <Icon name="plus" size={16} />
                  Add pages
                </button>
                <button type="button" className="mini" disabled={cover} onClick={duplicate}>
                  Duplicate
                </button>
                <button type="button" className="mini danger" disabled={cover} onClick={removePages}>
                  <Icon name="trash" size={16} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {overlay === "phone" ? <PhoneDialog onClose={() => setOverlay(null)} /> : null}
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
