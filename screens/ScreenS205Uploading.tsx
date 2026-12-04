"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppScreen } from "@/components/AppScreen";
import { AddPhotos } from "@/components/library/parts";
import { isBusy, removeFailed, retryFailed, useUploads } from "@/components/library/upload-queue";
import { StatusChip, StorageMeter } from "@/components/ds";
import { gigabytes } from "@/lib/library";

// Design: S2-05 Uploading, with S2-33 Upload failed shown in the same place
export default function ScreenS205Uploading({ used }: { used: number }) {
  const queue = useUploads();
  const router = useRouter();
  const { items, offline } = queue;
  const busy = isBusy(queue);
  const done = items.filter((i) => i.status === "done");
  const failed = items.filter((i) => i.status === "failed");
  const skipped = done.filter((i) => i.skipped).length;
  const total = items.length - failed.length;
  const bytes = items.reduce((sum, i) => sum + (i.status === "failed" ? 0 : i.file.size), 0);
  const sent = items.reduce((sum, i) => sum + (i.status === "failed" ? 0 : i.file.size * i.progress), 0);
  const percent = bytes ? Math.floor((sent / bytes) * 100) : 0;

  // Fetch the new total once files stop saving.
  useEffect(() => {
    if (!busy && done.length) router.refresh();
  }, [busy, done.length, router]);

  return (
    <AppScreen className="s-s2-05" background="#FFFFFF" nav="Library">
      <header className="row" style={{ padding: "16px 16px 8px" }}>
        <h1 className="h1" style={{ fontSize: 32 }}>Your library</h1>
        {busy ? (
          <StatusChip tone="sun" dot>{offline ? "Waiting" : "Saving"}</StatusChip>
        ) : failed.length ? (
          <StatusChip tone="bad">{failed.length} not saved</StatusChip>
        ) : items.length ? (
          <StatusChip tone="good">All saved</StatusChip>
        ) : null}
      </header>

      {failed.length ? (
        <div className="fail-card" role="alert" data-live>
          <p style={{ margin: 0, fontWeight: 700 }}>
            We couldn’t save {failed.length} {failed.length === 1 ? "file" : "files"}
          </p>
          <ul>
            {failed.slice(0, 4).map((i) => (
              <li key={i.key}>
                <b>{i.file.name}</b>: {i.error}
              </li>
            ))}
            {failed.length > 4 ? <li>and {failed.length - 4} more</li> : null}
          </ul>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="chip" style={{ background: "#FFFFFF", borderColor: "#C0281C", color: "#C0281C" }} onClick={retryFailed}>
              Try again
            </button>
            <button type="button" className="text-button" onClick={removeFailed}>
              Remove them
            </button>
          </div>
        </div>
      ) : null}

      {busy ? (
        <div className="progress-card" role="status">
          <div className="row" style={{ alignItems: "baseline" }}>
            <p style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
              Saving {Math.min(done.length + 1, total)} of {total}
            </p>
            <p className="mono" style={{ margin: 0, color: "#B2FA63" }}>{percent}%</p>
          </div>
          <div className="bar">
            <div style={{ width: `${percent}%` }} />
          </div>
          <p>
            {offline
              ? "You’re offline. Saving carries on when you’re back online, with Ncheta open."
              : "Keep Ncheta open while your photos save. If you close it, add them again and the saved ones are skipped."}
          </p>
        </div>
      ) : null}

      {items.length ? (
        <>
          <div className="row" style={{ padding: "20px 16px 0", alignItems: "baseline" }}>
            <h2 className="h2">Just added</h2>
            <p className="mono" style={{ margin: 0, color: "#5B6767" }}>
              {items.length} {items.length === 1 ? "item" : "items"}
              {skipped ? ` · ${skipped} already saved` : ""}
            </p>
          </div>
          <div className="ag3 photo-grid" style={{ padding: "12px 16px 0" }}>
            {items.map((i) => (
              <div key={i.key} className={`cell is-${i.status}`} title={i.file.name}>
                {i.preview ? <img src={i.preview} alt={i.file.name} loading="lazy" decoding="async" /> : <span className="thumb-name mono">{i.file.name.split(".").pop()}</span>}
                {i.status === "done" ? <span className="tick" aria-label="Saved">✓</span> : null}
                {i.status === "saving" ? <span className="mini-bar"><span style={{ width: `${i.progress * 100}%` }} /></span> : null}
                {i.status === "waiting" ? <span className="waiting mono">Waiting</span> : null}
                {i.status === "failed" ? <span className="failed" aria-label="Not saved">!</span> : null}
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="p" style={{ padding: "16px" }}>Nothing is uploading right now.</p>
      )}

      <div style={{ padding: "16px 16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <StorageMeter used={gigabytes(used)} total={5} />
        {busy ? null : (
          <>
            <AddPhotos className={items.length ? "cta2" : "cta"}>Add more</AddPhotos>
            <Link href="/library" className="cta">Go to library</Link>
          </>
        )}
      </div>
    </AppScreen>
  );
}
