"use client";

// Making or changing a template: colours, cover, fonts and page layouts, with the team's own artwork if it has any.
import { useState } from "react";
import { saveTemplate } from "@/app/actions/admin";
import { FONT_GROUPS, FONTS, PATTERNS, type FontId, type PatternId } from "@/components/studio/assets";
import { CATEGORIES, COVER_STYLES, LAYOUTS, type Category, type CoverStyle, type LayoutId, type Template, type TemplateArt } from "@/components/studio/model";
import { AdminForm } from "./forms";
import { TemplatePreview } from "./TemplatePreview";

const EMPTY: Template = {
  name: "",
  categories: ["Wedding"],
  cover: "#FAF6EC",
  arch: "#FFFFFF",
  page: "#FFFFFF",
  style: "arch",
  font: "playfair",
  rhythm: ["heroLeft", "captioned", "pair", "full"],
};

/** Designer artwork is 3307 × 2480 px: 28 × 21 cm at 300 dpi. */
const WIDTH = 3307;
const LIMIT = 3_800_000;

/** Shrinks a picture to print size, as small a file as keeps it sharp, and saves it. Returns where it is kept. */
async function upload(file: File, flat: string): Promise<{ src: string; average: string; note?: string } | { error: string }> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { error: "That picture couldn’t be opened. Use a JPEG or PNG." };
  }
  const scale = Math.min(1, WIDTH / Math.max(bitmap.width, (bitmap.height * 4) / 3));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = flat;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  // The picture's main colour, so the page behind it and the words on it start out right.
  const one = document.createElement("canvas").getContext("2d")!;
  one.drawImage(canvas, 0, 0, 1, 1);
  const average = "#" + [...one.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
  let blob: Blob | null = null;
  for (const quality of [0.92, 0.85, 0.78, 0.7, 0.6]) {
    blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size <= LIMIT) break;
  }
  if (!blob || blob.size > LIMIT) return { error: "That picture is too detailed to keep. Try a smaller one." };
  const response = await fetch("/api/admin/template-art", { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob }).catch(() => null);
  const result = (await response?.json().catch(() => null)) as { src?: string; error?: string } | null;
  if (!result?.src) return { error: result?.error ?? "No connection. Try again." };
  const notes = [];
  if (bitmap.width < 2480) notes.push(`it is ${bitmap.width} px wide: it may look soft in print (aim for ${WIDTH} × 2480)`);
  if (Math.abs(bitmap.width / bitmap.height - 4 / 3) > 0.04) notes.push("it isn’t 4:3, so its edges will be cut to fit");
  return { src: result.src, average, note: notes.length ? `Saved, but ${notes.join(", and ")}.` : undefined };
}

function Picture({ label, src, flat, onChange }: { label: string; src?: string; flat: string; onChange: (src: string | undefined, average?: string) => void }) {
  const [state, setState] = useState<{ busy?: boolean; error?: string; note?: string }>({});
  return (
    <div className="adm-field">
      {label}
      {src ? <img src={src} alt="" style={{ width: 120, aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 6, border: "1px solid #D9DDD6" }} /> : null}
      <div className="adm-row">
        <input
          type="file"
          accept="image/jpeg,image/png"
          disabled={state.busy}
          aria-label={`${label}: choose a picture`}
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            setState({ busy: true });
            const result = await upload(file, flat);
            if ("error" in result) return setState({ error: result.error });
            onChange(result.src, result.average);
            setState({ note: result.note });
          }}
        />
        {src ? <button type="button" className="btn2" onClick={() => onChange(undefined)}>Remove</button> : null}
      </div>
      {state.busy ? <span className="p" role="status">Saving the picture…</span> : null}
      {state.error ? <span className="form-error" role="alert">{state.error}</span> : null}
      {state.note ? <span className="p" role="status">{state.note}</span> : null}
    </div>
  );
}

const Colour = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <label className="adm-field">{label}<input className="inp" type="color" value={value} onChange={(e) => onChange(e.target.value.toUpperCase())} style={{ padding: 2, height: 40 }} /></label>
);

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="adm-field">{label}: {value}
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function TemplateEditor({ id, initial }: { id?: string; initial?: Template }) {
  const [t, setT] = useState<Template>(initial ?? EMPTY);
  const set = (change: Partial<Template>) => setT((old) => ({ ...old, ...change }));
  const art: TemplateArt = t.art ?? {};
  const setArt = (change: Partial<TemplateArt>) => setT((old) => {
    const next = { ...old.art, ...change };
    const keep = Object.values(next).some((v) => v !== undefined && !(Array.isArray(v) && !v.length));
    return { ...old, art: keep ? next : undefined };
  });
  const box = art.photo;
  const pages = art.pages ?? [];
  const patterns = Object.keys(PATTERNS) as PatternId[];
  const layouts = Object.keys(LAYOUTS).filter((l) => l !== "blank") as LayoutId[];

  return (
    <div className="tpl-editor">
      <AdminForm action={saveTemplate} className="adm-form wide">
        <input type="hidden" name="id" value={id ?? ""} />
        <input type="hidden" name="json" value={JSON.stringify(t)} />

        <h2 className="h2">Name and occasion</h2>
        <label className="adm-field">Name<input className="inp" value={t.name} maxLength={40} required onChange={(e) => set({ name: e.target.value })} /></label>
        <div className="adm-row" role="group" aria-label="Occasions (up to three)">
          {CATEGORIES.map((c) => (
            <label key={c}>
              <input
                type="checkbox"
                checked={t.categories.includes(c)}
                onChange={(e) => set({ categories: e.target.checked ? [...t.categories, c].slice(0, 3) as Category[] : t.categories.filter((x) => x !== c) })}
              /> {c}
            </label>
          ))}
        </div>

        <h2 className="h2">Colours and lettering</h2>
        <div className="adm-row">
          <Colour label="Cover" value={t.cover} onChange={(cover) => set({ cover })} />
          <Colour label="Cover shape" value={t.arch} onChange={(arch) => set({ arch })} />
          <Colour label="Pages" value={t.page} onChange={(page) => set({ page })} />
        </div>
        <div className="adm-row">
          <label className="adm-field">Cover shape
            <select className="inp" value={t.style} onChange={(e) => set({ style: e.target.value as CoverStyle })}>
              {COVER_STYLES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="adm-field">Cover lettering
            <select className="inp" value={t.font} onChange={(e) => set({ font: e.target.value as FontId })}>
              {FONT_GROUPS.map((g) => (
                <optgroup key={g} label={g}>
                  {(Object.keys(FONTS) as FontId[]).filter((f) => FONTS[f].group === g).map((f) => <option key={f} value={f}>{FONTS[f].name}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <div className="adm-row">
          <label className="adm-field">Cover pattern
            <select className="inp" value={t.coverPattern ?? ""} onChange={(e) => set({ coverPattern: (e.target.value || undefined) as PatternId | undefined })}>
              <option value="">None</option>
              {patterns.map((p) => <option key={p} value={p}>{PATTERNS[p].name}</option>)}
            </select>
          </label>
          <label className="adm-field">Page pattern
            <select className="inp" value={t.pagePattern ?? ""} onChange={(e) => set({ pagePattern: (e.target.value || undefined) as PatternId | undefined })}>
              <option value="">None</option>
              {patterns.map((p) => <option key={p} value={p}>{PATTERNS[p].name}</option>)}
            </select>
          </label>
        </div>

        <h2 className="h2">Page layouts</h2>
        <p className="p">Inside pages take these in turn, then start again.</p>
        <ol className="tpl-rhythm">
          {t.rhythm.map((layout, i) => (
            <li key={`${layout}-${i}`}>
              <span>{layout} · {LAYOUTS[layout].cells.length} photo{LAYOUTS[layout].cells.length === 1 ? "" : "s"}</span>
              <button type="button" className="btn2" aria-label={`Remove ${layout}`} disabled={t.rhythm.length < 2} onClick={() => set({ rhythm: t.rhythm.filter((_, j) => j !== i) })}>Remove</button>
            </li>
          ))}
        </ol>
        <label className="adm-field">Add a layout
          <select className="inp" value="" onChange={(e) => e.target.value && set({ rhythm: [...t.rhythm, e.target.value as LayoutId].slice(0, 8) })}>
            <option value="">Choose…</option>
            {layouts.map((l) => <option key={l} value={l}>{l} · {LAYOUTS[l].cells.length} photo{LAYOUTS[l].cells.length === 1 ? "" : "s"}</option>)}
          </select>
        </label>

        <h2 className="h2">Your own artwork (optional)</h2>
        <p className="p">
          Draw it at 3307 × 2480 px (28 × 21 cm at 300 dpi) and keep anything important away from the edges, which are trimmed. Customers’ photos and words go on top of it.
        </p>
        <Picture label="Cover picture" src={art.cover} flat={t.cover} onChange={(cover, average) => (setArt({ cover }), average && set({ cover: average }))} />
        {pages.map((src, i) => (
          <Picture key={src} label={`Page picture ${i + 1}`} src={src} flat={t.page} onChange={(next) => setArt({ pages: next ? pages.map((p, j) => (j === i ? next : p)) : pages.filter((_, j) => j !== i) })} />
        ))}
        {pages.length < 4 ? <Picture key={`new-${pages.length}`} label={pages.length ? "Another page picture" : "Page picture"} flat={t.page} onChange={(src, average) => src && (setArt({ pages: [...pages, src] }), !pages.length && average && set({ page: average }))} />: null}
        {pages.length > 1 ? <p className="p">Pages use these in turn.</p> : null}

        {art.cover ? (
          <>
            <label>
              <input type="checkbox" checked={!!box} onChange={(e) => setArt({ photo: e.target.checked ? { x: 100, y: 40, w: 200, h: 150, round: "rounded" } : undefined })} /> Place the cover photo myself
            </label>
            {box ? (
              <div className="adm-row">
                <Slider label="Left" value={box.x} min={0} max={380} onChange={(x) => setArt({ photo: { ...box, x } })} />
                <Slider label="Top" value={box.y} min={0} max={280} onChange={(y) => setArt({ photo: { ...box, y } })} />
                <Slider label="Width" value={box.w} min={20} max={400} onChange={(w) => setArt({ photo: { ...box, w } })} />
                <Slider label="Height" value={box.h} min={20} max={300} onChange={(h) => setArt({ photo: { ...box, h } })} />
                <label className="adm-field">Photo shape
                  <select className="inp" value={box.round ?? ""} onChange={(e) => setArt({ photo: { ...box, round: (e.target.value || undefined) as typeof box.round } })}>
                    <option value="">Square</option>
                    <option value="rounded">Rounded</option>
                    <option value="arch">Arch</option>
                    <option value="oval">Oval</option>
                  </select>
                </label>
              </div>
            ) : null}
            <div className="adm-row">
              <Slider label="Title across" value={art.title?.x ?? 0} min={-200} max={200} onChange={(x) => setArt({ title: { x, y: art.title?.y ?? 0 } })} />
              <Slider label="Title down" value={art.title?.y ?? 0} min={-200} max={200} onChange={(y) => setArt({ title: { x: art.title?.x ?? 0, y } })} />
              <Slider label="Date line across" value={art.kicker?.x ?? 0} min={-200} max={200} onChange={(x) => setArt({ kicker: { x, y: art.kicker?.y ?? 0 } })} />
              <Slider label="Date line down" value={art.kicker?.y ?? 0} min={-200} max={200} onChange={(y) => setArt({ kicker: { x: art.kicker?.x ?? 0, y } })} />
            </div>
            <div className="adm-row">
              <Colour label="Cover words colour" value={art.ink ?? "#000000"} onChange={(ink) => setArt({ ink })} />
              {art.ink ? <button type="button" className="btn2" onClick={() => setArt({ ink: undefined })}>Use the usual colour</button> : null}
            </div>
          </>
        ) : null}

        <div className="adm-row">
          <button type="submit" className="btn">{id ? "Save changes" : "Save template"}</button>
          <a className="btn2" href="/admin/templates">Cancel</a>
        </div>
        {!id ? <p className="p">A new template stays off until you switch it on in the list. Customers can’t see it before then.</p> : null}
      </AdminForm>

      <aside className="tpl-side" aria-label="Preview">
        <h2 className="h2">Preview</h2>
        <TemplatePreview id={id ?? "team-preview"} template={t} />
      </aside>
    </div>
  );
}
