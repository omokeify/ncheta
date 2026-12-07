"use client";

// Where the Studio keeps things. Logged in: the book is saved to the account and photos are
// the account's library. Not logged in: the book stays in localStorage and photos in IndexedDB.

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { myStudioPhotos, saveStudioBook } from "@/app/actions/books";
import { addFiles as queueFiles, uploaded } from "@/components/library/upload-queue";
import { contentTypeOf, ACCEPTED } from "@/lib/library";
import { blankIfEmpty } from "./fresh";
import { type Book, type Photo, emptyBook, newId, sampleBook, upgrade } from "./model";

const BOOK_KEY = "ncheta.studio.book.v1";
/** Set once the person has answered whether to bring this computer’s book into their account. */
const BROUGHT_KEY = "ncheta.studio.brought";

/** What a logged-in person’s Studio is opened with. */
export type Account = { bookId: string | null; book: Book | null; photos: Photo[] };

export type SaveState = { state: "saved" } | { state: "saving" } | { state: "failed"; message: string; signedOut?: boolean };

/* ---------- History ---------- */

export type Step = { book: Book; label: string; at: number };
type History = { past: Step[]; present: Step; future: Step[] };

type Action =
  | { type: "load"; book: Book }
  | { type: "commit"; label: string; change: (b: Book) => Book; merge?: string }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "restore"; index: number };

type State = History & { merge?: string };

const LIMIT = 50;

function reducer(state: State, action: Action): State {
  const { past, present, future } = state;
  switch (action.type) {
    case "load":
      return { past: [], present: { book: action.book, label: "Opened", at: Date.now() }, future: [] };
    case "commit": {
      const book = action.change(present.book);
      if (book === present.book) return state;
      const next = { book, label: action.label, at: Date.now() };
      // Typing counts as one step, not one per letter.
      if (action.merge && action.merge === state.merge) return { ...state, present: next, future: [] };
      return { past: [...past, present].slice(-LIMIT), present: next, future: [], merge: action.merge };
    }
    case "undo":
      return past.length ? { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] } : state;
    case "redo":
      return future.length ? { past: [...past, present], present: future[0], future: future.slice(1) } : state;
    case "restore": {
      const step = past[action.index];
      return step ? { past: [...past, present].slice(-LIMIT), present: { ...step, label: `Went back to “${step.label}”`, at: Date.now() }, future: [] } : state;
    }
  }
}

/** The book on this computer, if there is one the person has worked on. */
function localBook(): Book | null {
  try {
    const book: Book | null = JSON.parse(localStorage.getItem(BOOK_KEY) ?? "null");
    return book?.spreads?.length ? blankIfEmpty(upgrade(book)) : null;
  } catch {
    // Unreadable or blocked storage.
    return null;
  }
}

/** Worth offering to bring into an account: not just the untouched sample. */
function worthBringing(book: Book) {
  try {
    if (localStorage.getItem(BROUGHT_KEY)) return false;
  } catch {
    return false;
  }
  return book.title !== sampleBook().title || book.photoIds.some((id) => id.startsWith("up-"));
}

export function useBook(account: Account | null, fresh: () => Book = () => emptyBook("Our book", "classic")) {
  const [state, dispatch] = useReducer(reducer, null, () => ({ past: [], present: { book: sampleBook(), label: "Opened", at: 0 }, future: [] }) as State);
  const [ready, setReady] = useState(false);
  const [save, setSave] = useState<SaveState>({ state: "saved" });
  /** This computer’s book, while the person decides whether to bring it in. */
  const [offer, setOffer] = useState<Book | null>(null);
  const opened = useRef(account);
  const signedIn = !!account;

  // What has reached the account, and what is waiting to.
  const id = useRef(account?.bookId ?? null);
  const stored = useRef<Book | null>(null);
  const latest = useRef<Book | null>(null);
  /** The save in progress, if any. */
  const sending = useRef<Promise<boolean> | null>(null);
  const [bookId, setBookId] = useState(account?.bookId ?? null);
  const retry = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const from = opened.current;
    let book: Book;
    if (!from) book = localBook() ?? sampleBook();
    else if (from.book) {
      book = blankIfEmpty(upgrade(from.book));
      stored.current = book;
    } else {
      book = fresh();
      const here = localBook();
      if (here && worthBringing(here)) setOffer(here);
    }
    dispatch({ type: "load", book });
    setReady(true);
  }, []);

  /** Sends the newest book to the account, one save at a time. Resolves to whether all of it got there. */
  const flush = useCallback(() => {
    clearTimeout(retry.current);
    if (sending.current) return sending.current;
    const send = async (): Promise<boolean> => {
      try {
        while (latest.current && latest.current !== stored.current) {
          const book = latest.current;
          setSave({ state: "saving" });
          const result = await saveStudioBook(id.current, book);
          if ("error" in result) {
            setSave({ state: "failed", message: result.error, signedOut: result.signedOut });
            return false;
          }
          stored.current = book;
          if (id.current !== result.saved.id) {
            id.current = result.saved.id;
            setBookId(result.saved.id);
            window.history.replaceState(null, "", `/studio?book=${result.saved.id}`);
          }
        }
        setSave({ state: "saved" });
        return true;
      } catch {
        // No connection: try again shortly.
        setSave({ state: "failed", message: "No connection. We’ll keep trying." });
        retry.current = setTimeout(() => void flush(), 8000);
        return false;
      }
    };
    sending.current = send().finally(() => (sending.current = null));
    return sending.current;
  }, []);

  const book = state.present.book;

  useEffect(() => {
    if (!ready) return;
    if (!signedIn) {
      try {
        localStorage.setItem(BOOK_KEY, JSON.stringify(book));
        setSave({ state: "saved" });
      } catch {
        setSave({ state: "failed", message: "This browser couldn’t save the book." });
      }
      return;
    }
    // Nothing is saved while the question about this computer’s book is open.
    if (offer) return;
    latest.current = book;
    // Undone back to what is already saved.
    if (book === stored.current) {
      if (!sending.current) setSave({ state: "saved" });
      return;
    }
    setSave({ state: "saving" });
    const timer = setTimeout(() => void flush(), 1200);
    return () => clearTimeout(timer);
  }, [ready, signedIn, offer, book, flush]);

  const unsaved = signedIn && save.state !== "saved";
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  // Leaving for another page of the app saves what is waiting.
  useEffect(() => () => void (signedIn && flush()), [signedIn, flush]);

  const answered = useCallback(() => {
    try {
      localStorage.setItem(BROUGHT_KEY, "1");
    } catch {
      // Asking again next time does no harm.
    }
    setOffer(null);
  }, []);

  return {
    ready,
    save,
    book,
    past: state.past,
    canRedo: state.future.length > 0,
    offer,
    answered,
    /** Replaces what is open, with nothing to undo back to. */
    load: useCallback((next: Book) => dispatch({ type: "load", book: next }), []),
    /** Saves now. */
    flush,
    /** The account’s id for this book, once it has been saved there. */
    bookId,
    commit: useCallback((label: string, change: (b: Book) => Book, merge?: string) => dispatch({ type: "commit", label, change, merge }), []),
    undo: useCallback(() => dispatch({ type: "undo" }), []),
    redo: useCallback(() => dispatch({ type: "redo" }), []),
    restore: useCallback((index: number) => dispatch({ type: "restore", index }), []),
  };
}

/* ---------- Photos added from the computer ---------- */

type Stored = { id: string; name: string; low: boolean; blob: Blob };

/** Below this on its long side, a photo may print blurry on a 28 cm page. */
const LOW_PIXELS = 1500;

function database() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("ncheta-studio", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("photos", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const toPhoto = (s: Stored): Photo => ({ id: s.id, name: s.name, low: s.low, src: URL.createObjectURL(s.blob) });

/** The photos kept on this computer under these ids, as files again. */
export async function localFiles(ids: string[]) {
  const db = await database();
  const all = await new Promise<Stored[]>((resolve, reject) => {
    const request = db.transaction("photos").objectStore("photos").getAll();
    request.onsuccess = () => resolve(request.result as Stored[]);
    request.onerror = () => reject(request.error);
  });
  return all.filter((s) => ids.includes(s.id)).map((s) => ({ id: s.id, file: new File([s.blob], s.name, { type: s.blob.type }) }));
}

/** The book with each photo id swapped for another; photos with no match are left out. */
export function renamePhotos(book: Book, names: Map<string, string>): Book {
  const swap = (id: string | null | undefined) => (id ? (names.get(id) ?? null) : null);
  return {
    ...book,
    photoIds: book.photoIds.flatMap((id) => names.get(id) ?? []),
    crops: Object.fromEntries(Object.entries(book.crops ?? {}).flatMap(([id, crop]) => (names.has(id) ? [[names.get(id)!, crop]] : []))),
    spreads: book.spreads.map((s) => ({
      ...s,
      pages: s.pages.map((p) => ({
        ...p,
        photos: p.photos.map(swap),
        ...(p.items ? { items: p.items.map((i) => (i.kind === "photo" ? { ...i, photo: swap(i.photo) } : i)) } : {}),
      })) as typeof s.pages,
    })),
  };
}

/** The account’s photos, and adding to them. */
export function useAccountPhotos(first: Photo[]) {
  const [photos, setPhotos] = useState(first);

  /** `each` has one entry per file: its photo id, or null if it could not be saved. */
  const add = useCallback(async (files: Iterable<File>) => {
    const list = [...files];
    const image = (f: File) => ACCEPTED[contentTypeOf(f.name, f.type) ?? ""] === "image";
    const keys = queueFiles(list.filter(image));
    const done = await uploaded(keys);
    let next = 0;
    const each = list.map((f) => (image(f) ? done[next++] : null));
    if (each.some(Boolean)) setPhotos(await myStudioPhotos());
    return { each, ids: each.flatMap((id) => id ?? []), kept: true };
  }, []);

  /** For photos that arrived some other way, such as from a phone. */
  const refresh = useCallback(async () => setPhotos(await myStudioPhotos()), []);

  return { photos, add, refresh };
}

/** Photos added on this computer by someone who is not logged in. */
export function useUploads() {
  const [uploads, setUploads] = useState<Photo[]>([]);
  const urls = useRef<string[]>([]);

  const show = useCallback((stored: Stored[]) => {
    const photos = stored.map(toPhoto);
    urls.current.push(...photos.map((p) => p.src));
    setUploads((old) => [...old, ...photos]);
  }, []);

  useEffect(() => {
    let live = true;
    database()
      .then((db) => {
        const request = db.transaction("photos").objectStore("photos").getAll();
        request.onsuccess = () => live && show(request.result as Stored[]);
      })
      .catch(() => {});
    const made = urls.current;
    return () => {
      live = false;
      made.splice(0).forEach((url) => URL.revokeObjectURL(url));
      setUploads([]);
    };
  }, [show]);

  /** Adds image files and returns their ids. `kept` is false when the browser would not store them. */
  const add = useCallback(
    async (files: Iterable<File>) => {
      const stored: Stored[] = [];
      for (const file of files) {
        if (!file.type.startsWith("image/")) continue;
        try {
          const bitmap = await createImageBitmap(file);
          stored.push({ id: `up-${newId()}`, name: file.name, low: Math.max(bitmap.width, bitmap.height) < LOW_PIXELS, blob: file });
          bitmap.close();
        } catch {
          // A format this browser cannot read, such as HEIC.
        }
      }
      let kept = true;
      try {
        const db = await database();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction("photos", "readwrite");
          stored.forEach((s) => tx.objectStore("photos").put(s));
          tx.oncomplete = () => resolve();
          tx.onerror = tx.onabort = () => reject(tx.error);
        });
      } catch {
        kept = false;
      }
      show(stored);
      return { ids: stored.map((s) => s.id), kept };
    },
    [show],
  );

  return { uploads, add };
}
