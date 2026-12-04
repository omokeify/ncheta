"use client";

import { useState, useTransition } from "react";
import { addToAlbum, createAlbum, type Result } from "@/app/actions/library";
import type { Album } from "@/lib/library";
import { Sheet } from "./parts";

/** Put photos in an existing album or a new one. With no photos it just creates an album. */
export function AlbumPicker({ albums, photoIds, onClose, onDone }: { albums: Album[]; photoIds: string[]; onClose: () => void; onDone: (albumId: string) => void }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, start] = useTransition();

  const run = (work: () => Promise<Result>, albumId?: string) =>
    start(async () => {
      const result = await work();
      if (result.error) setError(result.error);
      else onDone(albumId ?? result.id!);
    });

  return (
    <Sheet title={photoIds.length ? "Add to album" : "New album"} onClose={onClose}>
      {photoIds.length && albums.length ? (
        <div className="pick-list">
          {albums.map((album) => (
            <button key={album.id} type="button" disabled={busy} onClick={() => run(() => addToAlbum(album.id, photoIds), album.id)}>
              {album.name}
              <span className="mono">{album.photoIds.length}</span>
            </button>
          ))}
        </div>
      ) : null}
      <form
        className="pick-new"
        onSubmit={(event) => {
          event.preventDefault();
          run(() => createAlbum(name, photoIds));
        }}
      >
        <label className="nc-field">
          <span className="nc-field-label">{photoIds.length && albums.length ? "Or start a new album" : "Album name"}</span>
          <span className="nc-field-box">
            <input className="nc-field-input" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="Ada & Emeka — Wedding" />
          </span>
        </label>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button type="submit" className="cta" disabled={busy || !name.trim()}>
          {busy ? "Saving…" : "Create album"}
        </button>
      </form>
    </Sheet>
  );
}
