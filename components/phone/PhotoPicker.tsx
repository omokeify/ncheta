"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUploads } from "@/components/library/upload-queue";
import { useAccountPhotos } from "@/components/studio/store";
import type { Photo } from "@/components/studio/model";
import { useDraft } from "./draft";
import { StepHeader, Svg } from "./parts";
import { suggestedPages } from "./book";
import { usePhotoSizes } from "./useLowPhotos";
import { tooSmall } from "@/lib/print";

export const PICK_ACCEPT = "image/jpeg,image/png,image/heic,image/heif,.heic,.heif";

/** Adding from the phone's gallery or camera. Photos are saved to the library first. */
export function useAdding(add: (files: Iterable<File>) => Promise<{ ids: string[] }>, then: (ids: string[]) => void) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(0);
  const [problem, setProblem] = useState("");
  const queue = useUploads();

  async function chosen(list: File[]) {
    setBusy(list.length);
    setProblem("");
    try {
      const { ids } = await add(list);
      if (ids.length < list.length) setProblem(`${list.length - ids.length} couldn’t be added. Use JPG, PNG or HEIC photos, and check your connection and storage.`);
      if (ids.length) then(ids);
    } catch {
      setProblem("The photos couldn’t be added. Check your connection and try again.");
    }
    setBusy(0);
  }

  const saving = queue.items.filter((i) => i.status === "saving" || i.status === "waiting").length;
  return {
    busy,
    problem,
    status: busy ? `Adding photos… ${Math.max(0, busy - saving)} of ${busy}` : "",
    open: () => input.current?.click(),
    field: (
      <input
        ref={input}
        type="file"
        accept={PICK_ACCEPT}
        multiple
        hidden
        onChange={(event) => {
          const list = [...(event.target.files ?? [])];
          event.target.value = "";
          if (list.length) void chosen(list);
        }}
      />
    ),
  };
}

/** A grid of photos to tick. */
export function PhotoGrid({ photos, selected, low, used, onPick }: { photos: Photo[]; selected?: ReadonlySet<string>; low: ReadonlySet<string>; used?: Map<string, number>; onPick: (id: string) => void }) {
  return (
    <ul className="ph-grid">
      {photos.map((p) => (
        <li key={p.id}>
          <button type="button" aria-label={p.name} aria-pressed={selected ? selected.has(p.id) : undefined} onClick={() => onPick(p.id)}>
            <img src={p.thumb ?? p.src} alt="" loading="lazy" />
            {selected ? <span className={selected.has(p.id) ? "ph-tick" : "ph-tick off"}>{selected.has(p.id) ? <Svg name="check" size={14} /> : null}</span> : null}
            {used?.get(p.id) ? <span className="ph-used">Used{used.get(p.id)! > 1 ? ` ×${used.get(p.id)}` : ""}</span> : null}
            {low.has(p.id) ? <span className="ph-low">Low quality</span> : null}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function PhotoPicker({ first, albums }: { first: Photo[]; albums: { id: string; name: string; photoIds: string[] }[] }) {
  const router = useRouter();
  const mine = useAccountPhotos(first);
  const [draft, change] = useDraft();
  const [album, setAlbum] = useState("");
  const have = new Set(mine.photos.map((p) => p.id));
  const selected = new Set((draft?.photoIds ?? []).filter((id) => have.has(id)));
  const inAlbum = albums.find((a) => a.id === album)?.photoIds;
  const shown = inAlbum ? mine.photos.filter((p) => inAlbum.includes(p.id)) : mine.photos;
  const { sizes } = usePhotoSizes(mine.photos, selected);
  const low = new Set([...selected].filter((id) => sizes.has(id) && tooSmall(sizes.get(id)!)));
  const all = shown.length > 0 && shown.every((p) => selected.has(p.id));

  // The order they were chosen in is the order they go into the book.
  const set = (ids: Iterable<string>) => change({ photoIds: [...ids], pages: null });
  const adding = useAdding(mine.add, (ids) => set(new Set([...selected, ...ids])));
  const toggle = (id: string) => set(selected.has(id) ? [...selected].filter((s) => s !== id) : [...selected, id]);

  return (
    <div className="ph" data-live>
      <StepHeader back="/create" title="Select photos" step={2} name="Photos" />
      <div className="ph-bar">
        <select aria-label="Album" value={album} onChange={(e) => setAlbum(e.target.value)}>
          <option value="">All photos</option>
          {albums.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        {shown.length ? (
          <button type="button" className="text-button" onClick={() => set(all ? [...selected].filter((id) => !shown.some((p) => p.id === id)) : new Set([...selected, ...shown.map((p) => p.id)]))}>
            {all ? "Clear" : "Select all"}
          </button>
        ) : null}
      </div>
      <div className="ph-pad">
        <button type="button" className="cta2 ph-add" disabled={!!adding.busy} onClick={adding.open}>
          <Svg name="plus" size={18} /> {adding.status || "Add from this phone"}
        </button>
        {adding.field}
        {adding.problem ? (
          <p className="form-error" role="alert">
            {adding.problem}
          </p>
        ) : null}
      </div>
      {shown.length ? (
        <PhotoGrid photos={shown} selected={selected} low={low} onPick={toggle} />
      ) : (
        <p className="p ph-pad">{album ? "This album has no photos." : "Your library is empty. Add photos from this phone to start."}</p>
      )}
      <div className="ph-foot">
        <div className="row">
          <b>{selected.size} selected</b>
          {selected.size ? <span className="mono">Good for about {suggestedPages(selected.size)} pages</span> : null}
        </div>
        <button type="button" className="cta" disabled={!draft || !!adding.busy} onClick={() => router.push("/create/format")}>
          {selected.size ? "Next: size & cover" : "Start without photos"}
        </button>
      </div>
    </div>
  );
}
