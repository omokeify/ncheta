"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteAlbum, removeFromAlbum, removePhotos, type Result } from "@/app/actions/library";
import { AppScreen } from "@/components/AppScreen";
import { AlbumPicker } from "@/components/library/AlbumPicker";
import { AddPhotos, Sheet, Thumb, UploadNotice } from "@/components/library/parts";
import { countLabel, monthOf, type Album, type Photo } from "@/lib/library";

type Props = { photos: Photo[]; albums: Album[]; album?: Album };

// Design: S2-07 Library — by date. Also used to show one album.
export default function ScreenS207LibraryDate({ photos, albums, album }: Props) {
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [sheet, setSheet] = useState<"album" | "delete" | "delete-album" | null>(null);
  const [error, setError] = useState("");
  const [busy, start] = useTransition();
  const router = useRouter();

  const months = new Map<string, Photo[]>();
  for (const p of photos) months.set(monthOf(p.takenAt), [...(months.get(monthOf(p.takenAt)) ?? []), p]);

  const stop = () => {
    setSelecting(false);
    setSelected([]);
    setSheet(null);
  };
  const run = (work: () => Promise<Result>, then: () => void = stop) =>
    start(async () => {
      const result = await work();
      setError(result.error ?? "");
      if (!result.error) then();
    });
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const here = album ? `?album=${album.id}` : "";

  return (
    <AppScreen className="s-s2-07" background="#FFFFFF" nav="Library">
      <header className="row" style={{ padding: "16px 16px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          {album ? (
            <Link className="back" href="/library" aria-label="Back to albums">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
          ) : null}
          <h1 className="h1" style={{ fontSize: album ? 24 : 32, overflowWrap: "anywhere" }}>{album ? album.name : "Your library"}</h1>
        </div>
        {photos.length ? (
          <button type="button" className={selecting ? "back is-on" : "back"} aria-label="Select photos" aria-pressed={selecting} onClick={() => (selecting ? stop() : setSelecting(true))}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </button>
        ) : null}
      </header>
      {album ? (
        <p className="mono" style={{ margin: 0, padding: "0 16px", color: "#5B6767" }}>{countLabel(photos)}</p>
      ) : (
        <nav className="seg view-switch" aria-label="Library view">
          <Link href="/library">Albums</Link>
          <span className="on" aria-current="page">By date</span>
        </nav>
      )}
      <UploadNotice />

      {[...months].map(([month, list]) => (
        <section key={month}>
          <div className="row" style={{ padding: "20px 16px 0" }}>
            <h2 className="h2">{month}</h2>
            <p className="mono" style={{ margin: 0, color: "#5B6767" }}>{list.length} {list.length === 1 ? "item" : "items"}</p>
          </div>
          <div className="date-grid">
            {list.map((p) =>
              selecting ? (
                <button key={p.id} type="button" className={selected.includes(p.id) ? "cell picked" : "cell"} aria-pressed={selected.includes(p.id)} onClick={() => toggle(p.id)}>
                  <Thumb photo={p} />
                  {selected.includes(p.id) ? <span className="tick">✓</span> : null}
                </button>
              ) : (
                <Link key={p.id} href={`/library/photo?id=${p.id}${here.replace("?", "&")}`} className="cell">
                  <Thumb photo={p} />
                </Link>
              ),
            )}
          </div>
        </section>
      ))}

      {!photos.length ? (
        <p className="p" style={{ padding: "24px 16px" }}>
          {album ? "This album is empty. Open All photos, select some and add them here." : "No photos yet."}
        </p>
      ) : null}

      <div style={{ padding: "20px 16px 24px", display: "flex", flexDirection: "column", gap: 12, alignItems: "stretch" }}>
        {!selecting && !album ? <AddPhotos className="cta2" /> : null}
        {!selecting && album ? (
          <>
            <Link href={`/albums/invite?album=${album.id}`} className="cta2">Invite family</Link>
            {!photos.length ? <Link href="/library/date" className="cta">Open all photos</Link> : null}
            <button type="button" className="text-button danger" onClick={() => setSheet("delete-album")}>Delete album</button>
          </>
        ) : null}
        <p className="form-error" role="alert">{error}</p>
      </div>

      {selecting ? (
        <div className="select-bar" data-live>
          <b>{selected.length} selected</b>
          <button type="button" disabled={!selected.length || busy} onClick={() => setSheet("album")}>Add to album</button>
          {album ? (
            <button type="button" disabled={!selected.length || busy} onClick={() => run(() => removeFromAlbum(album.id, selected))}>Remove</button>
          ) : null}
          <button type="button" className="danger" disabled={!selected.length || busy} onClick={() => setSheet("delete")}>Delete</button>
        </div>
      ) : null}

      {sheet === "album" ? <AlbumPicker albums={albums} photoIds={selected} onClose={() => setSheet(null)} onDone={stop} /> : null}
      {sheet === "delete" ? (
        <Sheet title={`Delete ${selected.length} ${selected.length === 1 ? "item" : "items"}?`} onClose={() => setSheet(null)}>
          <p className="p">This removes them from your library and every album. It can’t be undone.</p>
          <button type="button" className="cta danger-fill" disabled={busy} onClick={() => run(() => removePhotos(selected))}>
            {busy ? "Deleting…" : "Delete for good"}
          </button>
        </Sheet>
      ) : null}
      {sheet === "delete-album" && album ? (
        <Sheet title="Delete this album?" onClose={() => setSheet(null)}>
          <p className="p">The photos stay in your library. Only the album is removed.</p>
          <button type="button" className="cta danger-fill" disabled={busy} onClick={() => run(() => deleteAlbum(album.id), () => router.push("/library"))}>
            Delete album
          </button>
        </Sheet>
      ) : null}
    </AppScreen>
  );
}
