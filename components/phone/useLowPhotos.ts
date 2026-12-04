"use client";

// The pixel size of photos. The library does not record it, so each one is loaded and
// measured, two at a time. What counts as blurry is decided in lib/print.
import { useEffect, useMemo, useState } from "react";
import type { Photo } from "@/components/studio/model";
import type { Size } from "@/lib/print";

/** What has been measured so far, by address. Kept for the visit. */
const measured = new Map<string, Size>();

function measure(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => {
      measured.set(src, { width: image.naturalWidth, height: image.naturalHeight });
      resolve();
    };
    // Not measured, so not claimed to be either way.
    image.onerror = () => resolve();
    image.src = src;
  });
}

/** `sizes` is by photo id; `checking` is true until all of `ids` have been looked at. */
export function usePhotoSizes(photos: Photo[], ids: Iterable<string>) {
  const wanted = new Set(ids);
  // A photo shown only by its small copy (HEIC) cannot be measured.
  const waiting = photos.filter((p) => wanted.has(p.id) && p.thumb !== p.src && !measured.has(p.src)).map((p) => p.src);
  const key = waiting.join(" ");
  const [done, setDone] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!key) return;
    let live = true;
    const queue = key.split(" ");
    const next = async (): Promise<void> => {
      const src = queue.shift();
      if (!src || !live) return;
      await measure(src);
      if (live) setCount((n) => n + 1);
      return next();
    };
    void Promise.all([next(), next()]).then(() => live && setDone(key));
    return () => {
      live = false;
    };
  }, [key]);

  // `count` changes as each photo is measured.
  const sizes = useMemo(() => new Map(photos.flatMap((p) => (measured.has(p.src) ? [[p.id, measured.get(p.src)!] as const] : []))), [photos, count]); // eslint-disable-line react-hooks/exhaustive-deps
  return { sizes, checking: !!key && key !== done };
}
