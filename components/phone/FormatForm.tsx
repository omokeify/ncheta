"use client";

import { useState } from "react";
import { saveStudioBook } from "@/app/actions/books";
import { SIZES, naira, type SizeId } from "@/lib/shop";
import { MAX_PAGES, MIN_PAGES, newBook, suggestedPages } from "./book";
import { clearDraft, useDraft } from "./draft";
import { StepHeader, Svg } from "./parts";

/** `from` is the lowest price of each size, or null where none is set. */
export function FormatForm({ from }: { from: Record<SizeId, number | null> }) {
  const [draft, change] = useDraft();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pages = draft?.pages ?? suggestedPages(draft?.photoIds.length ?? 0);

  async function make() {
    if (!draft) return;
    setBusy(true);
    setError("");
    const book = newBook({ title: draft.title.trim() || "Our book", template: draft.template, pages, photoIds: draft.photoIds, binding: draft.binding });
    const result = await saveStudioBook(null, book).catch(() => ({ error: "No connection. Try again." }));
    if ("error" in result) {
      setError(result.error);
      setBusy(false);
      return;
    }
    clearDraft();
    // A full load, so the designer opens with the library as it now is.
    window.location.assign(`/design?book=${result.saved.id}`);
  }

  return (
    <div className="ph" data-live>
      <StepHeader back="/create/photos" title="Size & cover" step={3} name="Format" />
      <div className="ph-pad ph-stack">
        <label className="ph-field">
          <span>Book title</span>
          <input value={draft?.title ?? ""} maxLength={40} placeholder="Our book" onChange={(e) => change({ title: e.target.value })} />
        </label>
        <h2 className="h2">Size</h2>
        <div className="card ph-size sel">
          <span className="radio on" />
          <div>
            <b>Medium landscape</b>
            <p className="mono">28 × 21 cm{from.medium ? ` · from ${naira(from.medium)}` : ""}</p>
          </div>
          <span className="ph-shape" style={{ width: 76, height: 57 }} />
        </div>
        {(["small", "large"] as const).map((size) => (
          <div key={size} className="card ph-size off" aria-disabled="true">
            <span className="radio" />
            <div>
              <b>{SIZES[size].split(" · ")[0]}</b>
              <p className="mono">Not available yet</p>
            </div>
            <span className="ph-shape" style={{ width: 56, height: 56 }} />
          </div>
        ))}
        <h2 className="h2">Cover</h2>
        <div className="seg">
          {(["soft", "hard"] as const).map((binding) => (
            <button key={binding} type="button" className={draft?.binding === binding ? "on" : undefined} aria-pressed={draft?.binding === binding} onClick={() => change({ binding })}>
              {binding === "soft" ? "Softcover" : "Hardcover"}
            </button>
          ))}
        </div>
        <div className="row">
          <div>
            <h2 className="h2">Pages</h2>
            <p className="mono">
              {MIN_PAGES} to {MAX_PAGES}, in steps of 2
            </p>
          </div>
          <div className="ph-stepper">
            <button type="button" className="back" aria-label="Fewer pages" disabled={pages <= MIN_PAGES} onClick={() => change({ pages: pages - 2 })}>
              −
            </button>
            <output>{pages}</output>
            <button type="button" className="back" aria-label="More pages" disabled={pages >= MAX_PAGES} onClick={() => change({ pages: pages + 2 })}>
              <Svg name="plus" />
            </button>
          </div>
        </div>
        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <div className="ph-foot">
        <button type="button" className="cta" disabled={!draft || busy} onClick={make}>
          {busy ? "Making your book…" : "Make my book"}
        </button>
      </div>
    </div>
  );
}
