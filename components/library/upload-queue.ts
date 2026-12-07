"use client";

// Files waiting to be saved. Kept outside React so saving carries on while the person moves between screens.
import { useSyncExternalStore } from "react";
import { ACCEPTED, contentTypeOf } from "@/lib/library";
import type { UploadTicket } from "@/lib/server/library";

export type Item = {
  key: number;
  file: File;
  status: "waiting" | "saving" | "done" | "failed";
  /** 0 to 1 */
  progress: number;
  preview: string | null;
  skipped?: boolean;
  error?: string;
  photoId?: string;
  /** Where to send it: your own library unless it is going into someone else's shared album. */
  base: string;
};

type Queue = { items: Item[]; offline: boolean };

const PARALLEL = 2;
const EMPTY: Queue = { items: [], offline: false };

let queue: Queue = EMPTY;
let nextKey = 1;
let running = 0;
const listeners = new Set<() => void>();
const requests = new Map<number, XMLHttpRequest>();

function set(next: Partial<Queue>) {
  queue = { ...queue, ...next };
  listeners.forEach((l) => l());
}

const patch = (key: number, change: Partial<Item>) => set({ items: queue.items.map((i) => (i.key === key ? { ...i, ...change } : i)) });
const has = (key: number) => queue.items.some((i) => i.key === key);

export const useUploads = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), () => queue, () => EMPTY);

export const isBusy = (q: Queue) => q.items.some((i) => i.status === "waiting" || i.status === "saving");

function release(items: Item[]) {
  for (const i of items) if (i.preview) URL.revokeObjectURL(i.preview);
}

/** Returns a key for each file, to pass to `uploaded`. */
export function addFiles(files: Iterable<File>, base = "/api/uploads") {
  // A finished batch makes way for the new one.
  let items = queue.items;
  if (!isBusy(queue)) {
    release(items.filter((i) => i.status === "done"));
    items = items.filter((i) => i.status !== "done");
  }
  const added = [...files].map((file): Item => {
    const type = contentTypeOf(file.name, file.type);
    const drawable = type === "image/jpeg" || type === "image/png";
    return {
      key: nextKey++,
      base,
      file,
      progress: 0,
      preview: drawable ? URL.createObjectURL(file) : null,
      ...(type ? { status: "waiting" } : { status: "failed", error: "We can’t read that format." }),
    };
  });
  set({ items: [...items, ...added] });
  pump();
  return added.map((i) => i.key);
}

/** Resolves once none of these files is still being saved: a photo id each, or null where it failed. */
export function uploaded(keys: number[]) {
  return new Promise<(string | null)[]>((resolve) => {
    const check = () => {
      const found = keys.map((key) => queue.items.find((i) => i.key === key));
      if (found.some((i) => i && (i.status === "waiting" || i.status === "saving"))) return;
      listeners.delete(check);
      resolve(found.map((i) => (i?.status === "done" ? (i.photoId ?? null) : null)));
    };
    listeners.add(check);
    check();
  });
}

export function retryFailed() {
  set({ items: queue.items.map((i) => (i.status === "failed" ? { ...i, status: "waiting", progress: 0, error: undefined } : i)) });
  pump();
}

export function removeFailed() {
  const failed = queue.items.filter((i) => i.status === "failed");
  for (const i of failed) if (i.photoId) void fetch(`${i.base}/${i.photoId}`, { method: "DELETE" }).catch(() => {});
  release(failed);
  set({ items: queue.items.filter((i) => i.status !== "failed") });
}

/** On log out, so nothing queued can be saved into someone else's account. */
export function resetUploads() {
  const items = queue.items;
  set(EMPTY);
  requests.forEach((xhr) => xhr.abort());
  release(items);
}

function pump() {
  if (typeof navigator !== "undefined" && !navigator.onLine) return set({ offline: true });
  while (running < PARALLEL) {
    const item = queue.items.find((i) => i.status === "waiting");
    if (!item) break;
    running++;
    patch(item.key, { status: "saving" });
    void save(item).finally(() => {
      running--;
      pump();
    });
  }
}

async function api<T>(url: string, init: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "We couldn’t save this one.");
  return body as T;
}

function send(key: number, url: string, body: Blob, type: string, onProgress?: (share: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    requests.set(key, xhr);
    xhr.open("PUT", url);
    xhr.setRequestHeader("content-type", type);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error("We couldn’t save this one.")));
    xhr.onerror = () => reject(new Error("The connection dropped."));
    xhr.onabort = () => reject(new Error("Stopped."));
    xhr.send(body);
  });
}

async function save(item: Item) {
  const { key, file } = item;
  try {
    const contentType = contentTypeOf(file.name, file.type)!;
    const [thumb, takenAt] = await Promise.all([makeThumb(file, ACCEPTED[contentType]), takenDate(file)]);
    if (!has(key)) return;
    const ticket = await api<UploadTicket>(item.base, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: file.name,
        contentType,
        bytes: file.size,
        takenAt,
        fingerprint: `${file.name}|${file.size}|${file.lastModified}`,
        thumbBytes: thumb?.size ?? 0,
      }),
    });
    if (ticket.duplicate) return patch(key, { status: "done", progress: 1, skipped: true, photoId: ticket.id });
    if (!has(key)) return;
    patch(key, { photoId: ticket.id });
    await send(key, ticket.url, file, ticket.contentType, (share) => patch(key, { progress: share * 0.95 }));
    // A missing thumbnail only means a plainer grid, so it never fails the upload.
    if (thumb && ticket.thumbUrl) await send(key, ticket.thumbUrl, thumb, "image/jpeg").catch(() => {});
    if (!has(key)) return;
    await api(`${item.base}/${ticket.id}`, { method: "POST" });
    patch(key, { status: "done", progress: 1 });
  } catch (error) {
    if (!has(key)) return;
    // Lost signal isn't a failure: wait and carry on when it returns.
    if (!navigator.onLine) {
      patch(key, { status: "waiting", progress: 0 });
      set({ offline: true });
    } else {
      patch(key, { status: "failed", error: error instanceof TypeError ? "The connection dropped." : (error as Error).message });
    }
  } finally {
    requests.delete(key);
  }
}

/** When the photo was taken, so the library sorts by the moment rather than the day it was added. */
async function takenDate(file: File) {
  try {
    const { default: exifr } = await import("exifr");
    const date = (await exifr.parse(file, ["DateTimeOriginal"]))?.DateTimeOriginal;
    if (date instanceof Date && !Number.isNaN(date.getTime())) return date.toISOString();
  } catch {
    // Videos and screenshots have no camera date.
  }
  return new Date(file.lastModified || Date.now()).toISOString();
}

function shrink(source: CanvasImageSource, width: number, height: number) {
  const scale = Math.min(1, 480 / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext("2d")!;
  // See-through parts would otherwise come out black in a JPEG.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
}

/** A small preview for grids, where the browser can read the file (most can't read HEIC). */
async function makeThumb(file: File, kind: "image" | "video"): Promise<Blob | null> {
  try {
    if (kind === "image") {
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      try {
        return await shrink(bitmap, bitmap.width, bitmap.height);
      } finally {
        bitmap.close();
      }
    }
    const url = URL.createObjectURL(file);
    try {
      return await new Promise<Blob | null>((resolve) => {
        const video = document.createElement("video");
        const timer = setTimeout(() => resolve(null), 8000);
        const done = (blob: Blob | null) => (clearTimeout(timer), resolve(blob));
        video.muted = true;
        video.playsInline = true;
        video.preload = "auto";
        video.onloadeddata = () => (video.currentTime = Math.min(0.5, video.duration / 2 || 0));
        video.onseeked = () => void shrink(video, video.videoWidth, video.videoHeight).then(done, () => done(null));
        video.onerror = () => done(null);
        video.src = url;
      });
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return null;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    set({ offline: false });
    pump();
  });
  window.addEventListener("offline", () => set({ offline: true }));
  window.addEventListener("beforeunload", (event) => {
    if (isBusy(queue)) event.preventDefault();
  });
}
