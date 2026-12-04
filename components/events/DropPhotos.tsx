"use client";

// Choosing photos and watching them arrive, for a visitor who is not logged in.
import { useRef } from "react";
import { addFiles, isBusy, removeFailed, retryFailed, useUploads } from "@/components/library/upload-queue";
import { DROP_TYPES, GUEST_ID, GUEST_NAME, dropBase } from "@/lib/events";

const ACCEPT = [...DROP_TYPES, ".heic", ".heif"].join(",");
const YEAR = 365 * 86400;

const cookie = (name: string, value: string) => {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${YEAR}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
};

/** So this browser can carry on its own uploads. Set just before the first one. */
function identify(name: string) {
  if (!new RegExp(`(?:^|; )${GUEST_ID}=[\\w-]{20,}`).test(document.cookie)) {
    const bytes = crypto.getRandomValues(new Uint8Array(24));
    cookie(GUEST_ID, [...bytes].map((b) => b.toString(16).padStart(2, "0")).join(""));
  }
  cookie(GUEST_NAME, name.trim().slice(0, 40));
}

export function useDrop(kind: "e" | "p", code: string) {
  const queue = useUploads();
  const base = dropBase(kind, code);
  const items = queue.items.filter((i) => i.base === base);
  return {
    items,
    base,
    offline: queue.offline,
    busy: isBusy({ ...queue, items }),
    done: items.filter((i) => i.status === "done").length,
    failed: items.filter((i) => i.status === "failed"),
  };
}

export function DropPhotos({ drop, name = "", label = "Add photos" }: { drop: ReturnType<typeof useDrop>; name?: string; label?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const { items, base, busy, done, failed, offline } = drop;
  return (
    <div className="stack">
      {items.length ? (
        <>
          <div className="shared-grid">
            {items.map((i) => (
              <div key={i.key}>
                {i.preview ? <img src={i.preview} alt={i.file.name} /> : null}
                <span aria-label={i.status}>{i.status === "done" ? "✓" : i.status === "failed" ? "!" : "…"}</span>
              </div>
            ))}
          </div>
          <p className="mono" role="status">{done} of {items.length} uploaded{offline ? " · waiting for a connection" : ""}</p>
        </>
      ) : null}
      {failed.length ? (
        <div role="alert">
          <p className="form-error">{failed.length} couldn’t be added: {failed[0].error}</p>
          <div className="row">
            <button type="button" className="text-button" onClick={retryFailed}>Try again</button>
            <button type="button" className="text-button" onClick={removeFailed}>Leave them out</button>
          </div>
        </div>
      ) : null}
      <button type="button" className="cta" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? "Adding… keep this page open" : done ? "Add more photos" : label}
      </button>
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        multiple
        hidden
        onChange={(event) => {
          if (!event.target.files?.length) return;
          identify(name);
          addFiles(event.target.files, base);
          event.target.value = "";
        }}
      />
    </div>
  );
}
