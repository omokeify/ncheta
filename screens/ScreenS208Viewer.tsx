"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { removePhotos } from "@/app/actions/library";
import { AppScreen } from "@/components/AppScreen";
import { AlbumPicker } from "@/components/library/AlbumPicker";
import { Sheet } from "@/components/library/parts";
import { dayOf, mediaUrl, timeOf, type Album, type Photo } from "@/lib/library";

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

type Props = { photo: Photo; albums: Album[]; closeHref: string; previousHref: string | null; nextHref: string | null };

// Design: S2-08 Photo viewer
export default function ScreenS208Viewer({ photo, albums, closeHref, previousHref, nextHref }: Props) {
  const [sheet, setSheet] = useState<"album" | "delete" | null>(null);
  const [note, setNote] = useState("");
  const [busy, start] = useTransition();
  const router = useRouter();
  const unreadable = photo.contentType.startsWith("image/hei");

  async function share() {
    setNote("");
    try {
      const blob = await (await fetch(mediaUrl(photo))).blob();
      const file = new File([blob], photo.fileName, { type: photo.contentType });
      if (!navigator.canShare?.({ files: [file] })) return setNote("This browser can’t share files. Use Download instead.");
      await navigator.share({ files: [file] });
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote("Sharing didn’t work. Use Download instead.");
    }
  }

  return (
    <AppScreen className="s-s2-08" background="#000000">
      <header style={{ padding: 16, display: "flex", alignItems: "center", gap: 12, color: "#FFFFFF" }}>
        <Link className="back viewer-close" href={closeHref} aria-label="Close">
          <Icon d="M6 6l12 12M18 6L6 18" />
        </Link>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontWeight: 700 }}>{dayOf(photo.takenAt)}</p>
          <p className="mono" style={{ margin: "2px 0 0", color: "#C3CCC6" }}>{timeOf(photo.takenAt)} · Saved</p>
        </div>
        <a className="viewer-link" href={mediaUrl(photo)} download={photo.fileName}>Download</a>
      </header>
      <div className="viewer-stage">
        {photo.kind === "video" ? (
          <video key={photo.id} src={mediaUrl(photo)} controls playsInline preload="metadata" />
        ) : (
          <img key={photo.id} src={mediaUrl(photo)} alt={photo.fileName} />
        )}
        {unreadable ? <p className="viewer-note">Some browsers can’t show HEIC photos. The file is saved safely.</p> : null}
        {previousHref ? <Link className="step prev" href={previousHref} replace aria-label="Previous">‹</Link> : null}
        {nextHref ? <Link className="step next" href={nextHref} replace aria-label="Next">›</Link> : null}
      </div>
      <p className="viewer-note" role="status">{note}</p>
      <div className="viewer-actions">
        <button type="button" onClick={() => setSheet("album")}>
          <Icon d="M4 4h16v16H4zM8 4v16" />
          Add to album
        </button>
        <Link href="/create">
          <Icon d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11" />
          Use in a book
        </Link>
        <button type="button" onClick={share}>
          <Icon d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          Share
        </button>
        <button type="button" onClick={() => setSheet("delete")}>
          <Icon d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
          Delete
        </button>
      </div>
      {sheet === "album" ? (
        <AlbumPicker
          albums={albums}
          photoIds={[photo.id]}
          onClose={() => setSheet(null)}
          onDone={() => {
            setSheet(null);
            setNote("Added to the album.");
          }}
        />
      ) : null}
      {sheet === "delete" ? (
        <Sheet title="Delete this item?" onClose={() => setSheet(null)}>
          <p className="p">This removes it from your library and every album. It can’t be undone.</p>
          <button
            type="button"
            className="cta danger-fill"
            disabled={busy}
            onClick={() =>
              start(async () => {
                const result = await removePhotos([photo.id]);
                if (result.error) {
                  setSheet(null);
                  setNote(result.error);
                } else router.replace(closeHref);
              })
            }
          >
            {busy ? "Deleting…" : "Delete for good"}
          </button>
        </Sheet>
      ) : null}
    </AppScreen>
  );
}
