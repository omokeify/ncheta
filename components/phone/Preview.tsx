"use client";

import { useRef, useState } from "react";
import { Scaled } from "./Scaled";
import { Svg } from "./parts";
import { PAGE_H, SpreadView, spreadWidth } from "@/components/studio/PageView";
import { pageCount, spreadLabel, type Book, type Photo } from "@/components/studio/model";

/** Calls `go` with -1 or 1 when a finger sweeps sideways. */
export function useSwipe(go: (by: -1 | 1) => void) {
  const from = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      from.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!from.current) return;
      const dx = e.changedTouches[0].clientX - from.current.x;
      const dy = e.changedTouches[0].clientY - from.current.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) go(dx < 0 ? 1 : -1);
    },
  };
}

export function Preview({
  book, photos, low, checking, empty, busy, error, onOrder, onDownload, onClose,
}: {
  book: Book;
  photos: Map<string, Photo>;
  /** How many spaces hold a photo that may print blurry, and whether all have been looked at. */
  low: number;
  checking: boolean;
  /** Photo spaces with nothing in them. */
  empty: number;
  busy: boolean;
  error: string;
  onOrder: () => void;
  /** Pay to download the book as PDF files. */
  onDownload?: () => void;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const go = (by: -1 | 1) => setIndex((i) => Math.min(book.spreads.length - 1, Math.max(0, i + by)));
  const swipe = useSwipe(go);
  return (
    <div className="ph-preview" role="dialog" aria-modal="true" aria-label="Preview">
      <div className="ph-preview-col">
        <header className="ph-head">
          <button type="button" className="back" aria-label="Back to editing" onClick={onClose}>
            <Svg name="back" />
          </button>
          <div>
            <h1>Preview</h1>
            <p className="mono">
              Step 4 of 4 · {pageCount(book)} pages{book.binding ? ` · ${book.binding === "soft" ? "Softcover" : "Hardcover"}` : ""}
            </p>
          </div>
        </header>
        <div className="ph-preview-stage" {...swipe}>
          <Scaled width={spreadWidth(index)} height={PAGE_H} className="ph-paper">
            <SpreadView key={index} spread={book.spreads[index]} index={index} book={book} photos={photos} />
          </Scaled>
          <p className="mono" aria-live="polite">
            {index === 0 ? "Cover" : `Pages ${spreadLabel(index)} of ${pageCount(book)}`}
          </p>
          <div className="ph-turn">
            <button type="button" className="back" aria-label="Previous pages" disabled={index === 0} onClick={() => go(-1)}>
              <Svg name="back" />
            </button>
            <button type="button" className="back" aria-label="Next pages" disabled={index === book.spreads.length - 1} onClick={() => go(1)}>
              <Svg name="next" />
            </button>
          </div>
        </div>
        <div className="ph-pad ph-stack">
          {checking ? (
            <p className="ph-note">Checking that your photos are sharp enough…</p>
          ) : low ? (
            <p className="ph-warn">
              <Svg name="warn" size={18} />
              <span>
                {low} {low === 1 ? "photo" : "photos"} may print blurry
              </span>
            </p>
          ) : (
            <p className="ph-note good">
              <Svg name="check" size={18} /> No photo looks too small to print
            </p>
          )}
          {empty ? (
            <p className="ph-warn">
              <Svg name="warn" size={18} />
              <span>
                {empty} photo {empty === 1 ? "space is" : "spaces are"} still empty
              </span>
            </p>
          ) : null}
          {error ? (
            <p className="form-error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="button" className="ctal" disabled={busy} onClick={onOrder}>
            {busy ? "Saving…" : "Order this book"}
          </button>
          {onDownload ? (
            <button type="button" className="text-button" disabled={busy} onClick={onDownload}>
              Download as PDF
            </button>
          ) : null}
          <button type="button" className="text-button ph-light" onClick={onClose}>
            Back to editing
          </button>
        </div>
      </div>
    </div>
  );
}
