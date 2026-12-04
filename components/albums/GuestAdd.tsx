"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { addFiles, isBusy, removeFailed, retryFailed, useUploads } from "@/components/library/upload-queue";
import { GUEST_TYPES } from "@/lib/shares";

const ACCEPT = [...GUEST_TYPES, ".heic", ".heif"].join(",");

/** Picking photos and watching them arrive in someone else's album. */
export function GuestAdd({ code, owner }: { code: string; owner: string }) {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const queue = useUploads();
  const [started, setStarted] = useState(false);
  const base = `/api/albums/${code}/uploads`;
  const items = queue.items.filter((i) => i.base === base);
  const done = items.filter((i) => i.status === "done").length;
  const failed = items.filter((i) => i.status === "failed");
  const busy = isBusy({ ...queue, items });

  // Show the new photos once they have all arrived.
  useEffect(() => {
    if (started && !busy && done) router.refresh();
  }, [started, busy, done, router]);

  return (
    <div className="stack">
      {busy ? (
        <p role="status" className="p">
          {queue.offline ? "You’re offline. Keep this page open and they’ll carry on." : `Adding ${Math.min(done + 1, items.length)} of ${items.length}. Keep this page open.`}
        </p>
      ) : done ? (
        <p role="status" className="p">{done} {done === 1 ? "photo" : "photos"} added. {owner} can see them now.</p>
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
        {busy ? "Adding…" : done ? "Add more photos" : "Add your photos"}
      </button>
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        multiple
        hidden
        onChange={(event) => {
          if (!event.target.files?.length) return;
          setStarted(true);
          addFiles(event.target.files, base);
          event.target.value = "";
        }}
      />
    </div>
  );
}
