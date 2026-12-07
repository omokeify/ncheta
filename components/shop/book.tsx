"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { deleteBook } from "@/app/actions/books";
import { setBookOpen } from "@/app/actions/shop";
import { PAGE_H, PAGE_W, SinglePage } from "@/components/studio/PageView";
import { isFront, type Book, type Photo, type Side } from "@/components/studio/model";
import { parseBookCode } from "@/lib/shop";

/** Marks the page once it scrolls into view, which is when its things start to move. */
function Seen({ children, label }: { children: React.ReactNode; label: string }) {
  const li = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = li.current!;
    const watch = new IntersectionObserver(([hit]) => hit.isIntersecting && (setSeen(true), watch.disconnect()), { threshold: 0.4 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return <li ref={li} className={seen ? "seen" : undefined} aria-label={label}>{children}</li>;
}

/** Draws a page at its designed size and shrinks it to fit. */
function Fit({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current!;
    const watch = new ResizeObserver(() => setScale(el.clientWidth / PAGE_W));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <span ref={box} className="fit-page">
      <span style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${scale})` }}>{children}</span>
    </span>
  );
}

/** The pages of a saved book, front cover first and back cover last. */
export function BookPages({ book, photos, layout, code, animate }: { book: Book; photos: Photo[]; layout: "strip" | "stack"; code?: string; animate?: boolean }) {
  const byId = new Map(photos.map((p) => [p.id, p]));
  // The printed QR code holds the full address, which only the browser knows here.
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(location.origin), []);
  const url = code && origin ? `${origin}/book?code=${code}` : undefined;
  const all = book.spreads.flatMap((_, index) => ([0, 1] as Side[]).map((side) => ({ index, side })));
  const front = all.filter((p) => isFront(p.index, p.side));
  const inside = all.filter((p) => p.index > 0);
  const back = all.filter((p) => p.index === 0 && !isFront(p.index, p.side));
  return (
    <ol className={`book-pages ${layout}${code ? "" : " no-code"}${animate ? " live" : ""}`} aria-label="Pages">
      {[...front, ...inside, ...back].map(({ index, side }, n) => {
        const page = <Fit><SinglePage index={index} side={side} book={book} photos={byId} bookCode={code} bookUrl={url} /></Fit>;
        return animate ? <Seen key={n} label={`Page ${n + 1}`}>{page}</Seen> : <li key={n} aria-label={`Page ${n + 1}`}>{page}</li>;
      })}
    </ol>
  );
}

export function OpenToggle({ code, open }: { code: string; open: boolean }) {
  const [busy, start] = useTransition();
  return (
    <div className="row" data-live>
      <div>
        <p style={{ margin: 0, fontWeight: 700 }}>Anyone with the code can view</p>
        <p className="mono" style={{ margin: "2px 0 0", color: "#5B6767" }}>{open ? "On · the pages show" : "Off · only the cover shows"}</p>
      </div>
      <button type="button" className={open ? "toggle on" : "toggle"} role="switch" aria-checked={open} aria-label="Public viewing" disabled={busy}
        onClick={() => start(() => setBookOpen(code, !open))} />
    </div>
  );
}

/** Asks once more before the book goes. */
export function DeleteBook({ id, title }: { id: string; title: string }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [busy, start] = useTransition();
  const remove = () =>
    start(async () => {
      // Success moves to My books, so only a refusal comes back.
      const result = await deleteBook(id);
      if (result) setError(result.error);
    });
  if (!asking) {
    return (
      <button type="button" className="text-button danger" onClick={() => setAsking(true)}>Delete this book</button>
    );
  }
  return (
    <div role="group" aria-label="Delete this book" data-live>
      <p className="p small">Delete “{title}” for good? Your photos stay in your library.</p>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <div className="row">
        <button type="button" className="text-button" disabled={busy} onClick={() => (setAsking(false), setError(""))}>Keep it</button>
        <button type="button" className="text-button danger" disabled={busy} onClick={remove}>{busy ? "Deleting…" : "Yes, delete"}</button>
      </div>
    </div>
  );
}

export function ShareButton({ path, title }: { path: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = new URL(path, location.origin).href;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Closing the share sheet is not a problem.
    }
  };
  return (
    <button type="button" className="text-button" onClick={share}>{copied ? "Link copied" : "Share the book’s link"}</button>
  );
}

/** The same code that is printed on the book. */
export function BookQR({ url }: { url: string }) {
  return (
    <div className="book-qr">
      <QRCodeSVG value={url} size={112} marginSize={2} title="QR code that opens this book" />
    </div>
  );
}

/** Reads a book's QR code with the camera. */
export function Scanner() {
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [note, setNote] = useState("Point at the QR code on the back cover");

  useEffect(() => {
    if (!on) return;
    let scanner: { destroy: () => void } | null = null;
    let stopped = false;
    (async () => {
      try {
        // Loaded only when asked for: it carries its own decoder, for browsers without one.
        const { default: QrScanner } = await import("qr-scanner");
        if (stopped) return;
        const reader = new QrScanner(
          video.current!,
          ({ data }) => {
            const code = parseBookCode(data);
            if (!code || stopped) return setNote("That isn’t a book’s QR code.");
            stopped = true;
            reader.destroy();
            router.push(`/book?code=${code}`);
          },
          { returnDetailedScanResult: true, preferredCamera: "environment" },
        );
        scanner = reader;
        await reader.start();
        if (stopped) reader.destroy();
      } catch {
        if (stopped) return;
        setNote("We couldn’t open the camera. Use your phone’s camera app, or type the book ID.");
        setOn(false);
      }
    })();
    return () => {
      stopped = true;
      scanner?.destroy();
    };
  }, [on, router]);

  return (
    <div className="scanner">
      {on ? <video ref={video} muted playsInline /> : <button type="button" className="ctal" onClick={() => setOn(true)}>Scan with camera</button>}
      <p className="mono" role="status">{note}</p>
    </div>
  );
}
