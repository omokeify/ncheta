"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { myCardLibrary, saveCard } from "@/app/actions/cards";
import { addFiles, uploaded } from "@/components/library/upload-queue";
import { BackArrow, Footer } from "@/components/shop/parts";
import { COPY_PIXELS, LIMITS, TEXT, templateOf, type Card, type CardItem, type CardWords, type Media } from "@/lib/cards";
import { VoiceNote } from "./VoiceNote";

const ACCEPT = "image/jpeg,image/png,image/heic,image/heif,.heic,.heif,video/mp4,video/quicktime";

/** Redraws a photo smaller. The new file has none of the original's hidden details, such as location. */
async function makeCopy(code: string, id: string) {
  const original = await fetch(`/media/${id}`);
  if (!original.ok) throw new Error(String(original.status));
  const bitmap = await createImageBitmap(await original.blob(), { imageOrientation: "from-image" });
  const scale = Math.min(1, COPY_PIXELS / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new Error("toBlob");
  const response = await fetch(`/api/cards/${code}/file?kind=photo&photo=${encodeURIComponent(id)}`, { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob });
  if (!response.ok) throw new Error(String(response.status));
}

export function Builder({ card, library: first, missing }: { card: Card; library: Media[]; missing: string[] }) {
  const router = useRouter();
  const template = templateOf(card.template);
  const [library, setLibrary] = useState(first);
  const byId = new Map(library.map((m) => [m.id, m]));
  const [words, setWords] = useState<CardWords>(() => ({
    title: card.title,
    to: card.to,
    from: card.from,
    message: card.message,
    // Photos deleted from the library have already gone from the card.
    items: card.items.filter((i) => first.some((m) => m.id === i.id)),
  }));
  const [state, setState] = useState<"saved" | "saving" | "failed">("saved");
  const [problem, setProblem] = useState("");
  const [adding, setAdding] = useState("");
  const [picking, setPicking] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  /* ---------- Saving ---------- */

  const latest = useRef(words);
  const dirty = useRef(false);
  const chain = useRef<Promise<boolean>>(Promise.resolve(true));
  const wanted = useRef(new Set(missing));
  const videos = useRef(new Set(first.filter((m) => m.kind === "video").map((m) => m.id)));
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /** Saves what has changed, then makes any photo copies still owed. One run at a time. */
  function flush() {
    clearTimeout(timer.current);
    chain.current = chain.current.then(async () => {
      if (dirty.current) {
        dirty.current = false;
        setState("saving");
        const result = await saveCard(card.code, latest.current).catch(() => ({ error: "Check your connection. Your last changes aren’t saved yet." }));
        if (result.error) {
          dirty.current = true;
          setProblem(result.error);
          setState("failed");
          return false;
        }
        setProblem("");
      }
      const on = new Set(latest.current.items.map((i) => i.id));
      for (const id of [...wanted.current]) {
        // One added since the save above waits for the next run.
        if (!on.has(id) || dirty.current) continue;
        wanted.current.delete(id);
        // Without a copy the card shows the small preview, so this never holds anyone up.
        await makeCopy(card.code, id).catch((error) => console.warn("[ncheta] no copy", id, error));
      }
      if (!dirty.current) setState("saved");
      return true;
    });
    return chain.current;
  }

  const flushRef = useRef(flush);
  flushRef.current = flush;

  function change(next: Partial<CardWords>) {
    latest.current = { ...latest.current, ...next };
    dirty.current = true;
    setWords(latest.current);
    setState("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void flushRef.current(), 800);
  }

  useEffect(() => {
    if (wanted.current.size) void flushRef.current();
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("beforeunload", warn);
      if (dirty.current) void flushRef.current();
    };
  }, []);

  /** Links away wait for the save, so the next page shows it. */
  async function leave(event: MouseEvent, href: string) {
    event.preventDefault();
    setLeaving(true);
    if (await flush()) router.push(href);
    else setLeaving(false);
  }

  /* ---------- Photos and videos ---------- */

  const kindOf = (id: string): Media["kind"] => (videos.current.has(id) ? "video" : "image");
  const count = (items: CardItem[], kind: Media["kind"]) => items.filter((i) => kindOf(i.id) === kind).length;
  const fits = (items: CardItem[], kind: Media["kind"]) => count(items, kind) < (kind === "video" ? LIMITS.videos : LIMITS.photos);

  /** Adds what fits. Returns how many didn't. */
  function add(ids: string[]) {
    let items = latest.current.items;
    let over = 0;
    for (const id of ids) {
      if (items.some((i) => i.id === id)) continue;
      if (!fits(items, kindOf(id))) {
        over++;
        continue;
      }
      items = [...items, { id, caption: "" }];
      if (kindOf(id) === "image") wanted.current.add(id);
    }
    if (items !== latest.current.items) change({ items });
    return over;
  }

  const takeOff = (id: string) => change({ items: latest.current.items.filter((i) => i.id !== id) });
  const full = `A card holds ${LIMITS.photos} photos and ${LIMITS.videos} videos.`;

  async function fromDevice(files: File[]) {
    setProblem("");
    setAdding(`Adding ${files.length}…`);
    try {
      const ids = (await uploaded(addFiles(files))).filter((id): id is string => !!id);
      const next = await myCardLibrary();
      setLibrary(next);
      videos.current = new Set(next.filter((m) => m.kind === "video").map((m) => m.id));
      const good = ids.filter((id) => next.some((m) => m.id === id));
      const over = add(good);
      const lost = files.length - good.length;
      setProblem([lost ? `${lost} couldn’t be added. Use JPG, PNG or HEIC photos, or MP4 or MOV videos under 200 MB.` : "", over ? full : ""].filter(Boolean).join(" "));
    } catch {
      setProblem("They couldn’t be added. Check your connection and try again.");
    }
    setAdding("");
  }

  const move = (at: number, by: number) => {
    const items = [...latest.current.items];
    [items[at], items[at + by]] = [items[at + by], items[at]];
    change({ items });
  };

  const field = (key: "title" | "to" | "from", label: string, placeholder?: string) => (
    <label className="shop-field">
      {label}
      <input value={words[key]} maxLength={TEXT[key]} placeholder={placeholder} onChange={(e) => change({ [key]: e.target.value })} />
    </label>
  );

  const base = `/cards/${card.code}`;
  return (
    <div className="screen plain">
      <div className="screen-col" data-live>
        <header className="shop-head">
          <Link className="back" href="/cards" aria-label="Back to your cards" onClick={(e) => leave(e, "/cards")}>
            <BackArrow />
          </Link>
          <div>
            <h1>{words.title || "Memory Card"}</h1>
            <p className="mono" role="status">
              {template.name} card · {state === "saved" ? "saved" : state === "saving" ? "saving…" : "not saved"}
            </p>
          </div>
          <Link className="chip" href={`${base}/preview`} onClick={(e) => leave(e, `${base}/preview`)}>
            Preview
          </Link>
        </header>

        <div className="shop-body">
          {field("title", "Card name")}
          <div className="shop-two">
            {field("to", "To", "Mama")}
            {field("from", "From", "Your name")}
          </div>
          <label className="shop-field">
            Message
            <textarea rows={4} value={words.message} maxLength={TEXT.message} placeholder={template.hint} onChange={(e) => change({ message: e.target.value })} />
          </label>

          {words.items.length ? (
            <ol className="card-items">
              {words.items.map((item, i) => {
                const media = byId.get(item.id);
                const video = media?.kind === "video";
                return (
                  <li key={item.id} className="card">
                    <span className="card-thumb">
                      {media?.thumb ? <img src={media.thumb} alt="" /> : null}
                      {video ? <i aria-hidden="true">▶</i> : null}
                    </span>
                    <input
                      aria-label={`Words for ${video ? "video" : "photo"} ${i + 1}`}
                      placeholder="Add words"
                      value={item.caption}
                      maxLength={TEXT.caption}
                      onChange={(e) => change({ items: latest.current.items.map((x) => (x.id === item.id ? { ...x, caption: e.target.value } : x)) })}
                    />
                    <span className="card-tools">
                      <button type="button" aria-label="Move up" disabled={!i} onClick={() => move(i, -1)}>↑</button>
                      <button type="button" aria-label="Move down" disabled={i === words.items.length - 1} onClick={() => move(i, 1)}>↓</button>
                      <button type="button" aria-label="Take off the card" onClick={() => takeOff(item.id)}>×</button>
                    </span>
                  </li>
                );
              })}
            </ol>
          ) : null}

          <p className="mono card-muted">
            {count(words.items, "image")} of {LIMITS.photos} photos · {count(words.items, "video")} of {LIMITS.videos} videos
          </p>
          <div className="shop-two">
            <button type="button" className="cta2" disabled={!!adding} onClick={() => input.current?.click()}>
              {adding || "Add from device"}
            </button>
            <button type="button" className="cta2" onClick={() => setPicking(true)}>
              From library
            </button>
          </div>
          <input
            ref={input}
            type="file"
            accept={ACCEPT}
            multiple
            hidden
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = "";
              if (files.length) void fromDevice(files);
            }}
          />
          {problem ? (
            <p className="form-error" role="alert">
              {problem}
            </p>
          ) : null}

          <VoiceNote code={card.code} first={card.voice} />
        </div>

        <Footer>
          <Link className="cta" href={`${base}/share`} aria-disabled={leaving} onClick={(e) => leave(e, `${base}/share`)}>
            {leaving ? "Getting it ready…" : "Finish & share"}
          </Link>
        </Footer>

        {picking ? (
          <>
            <div className="dim live-dim" onClick={() => setPicking(false)} />
            <div className="sheet live-sheet" role="dialog" aria-modal="true" aria-label="Choose from your library">
              <span className="grab" />
              <div className="row">
                <b>Your library</b>
                <button type="button" className="chip" onClick={() => setPicking(false)}>
                  Done
                </button>
              </div>
              {library.length ? (
                <ul className="card-grid">
                  {library.map((m) => {
                    const on = words.items.some((i) => i.id === m.id);
                    return (
                      <li key={m.id}>
                        <button type="button" aria-pressed={on} aria-label={m.name} disabled={!on && !fits(words.items, m.kind)} onClick={() => (on ? takeOff(m.id) : add([m.id]))}>
                          {m.thumb ? <img src={m.thumb} alt="" loading="lazy" /> : <span className="mono">{m.kind === "video" ? "Video" : "Photo"}</span>}
                          {m.kind === "video" ? <i aria-hidden="true">▶</i> : null}
                          {on ? <em aria-hidden="true">✓</em> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="p">Your library is empty. Use “Add from device” to put photos in it.</p>
              )}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
