"use client";

// The print files, drawn by the same page components the customer designed with.
// Printing this page (or `npm run print`) gives cover.pdf or pages.pdf at the true size.
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { patternImage } from "@/components/studio/assets";
import { lettering } from "@/components/studio/Objects";
import { SinglePage } from "@/components/studio/PageView";
import { type Book, type Photo, type Side, isDark } from "@/components/studio/model";
import { PRINT, coverSheet, dpiAt, pageSheet } from "@/lib/print";
import { pdfOfPictures, type PdfPage } from "@/lib/pdf";

export type PrintProblem = { text: string; /** A file with this fault should not be sent. */ blocks: boolean };

type Props = {
  part: "pages" | "cover";
  book: Book;
  photos: Photo[];
  binding: "soft" | "hard";
  code: string;
  url: string;
  /** Faults the server already knows of. */
  problems: PrintProblem[];
  heading: string;
  /** Set when the person downloading is the book's owner, not the team: words shown to them. */
  customer?: React.ReactNode;
};

const mm = (n: number) => `${n}mm`;
/** CSS pixels in a millimetre. */
const PX = 96 / 25.4;
const { width: W, height: H } = PRINT.trim;

/**
 * A 400 × 300 page placed at true size with its corner at (x, y) of the box around it.
 * `outset` enlarges it about its centre until it covers that much more on every side, which is
 * what fills the bleed: backgrounds and photos run on, while words and codes are left out.
 */
function Placed({ x, y, outset = 0, children }: { x: number; y: number; outset?: number; children: React.ReactNode }) {
  const grow = Math.max((W + outset * 2) / W, (H + outset * 2) / H);
  const style: CSSProperties = {
    left: mm(x - (W * (grow - 1)) / 2),
    top: mm(y - (H * (grow - 1)) / 2),
    transform: `scale(${((W * grow) / 400) * PX})`,
  };
  return (
    <div className={outset ? "placed spill" : "placed"} style={style} aria-hidden={outset ? true : undefined}>
      {children}
    </div>
  );
}

const Clip = ({ x, y, width, height, children }: { x: number; y: number; width: number; height: number; children: React.ReactNode }) => (
  <div className="clip" style={{ left: mm(x), top: mm(y), width: mm(width), height: mm(height) }}>
    {children}
  </div>
);

function Spine({ book, width, height }: { book: Book; width: number; height: number }) {
  const front = book.spreads[0].pages[1];
  const bg = front.spineColour ?? front.bg;
  const style: CSSProperties = {
    width: mm(width),
    height: mm(height),
    backgroundColor: bg,
    backgroundImage: front.pattern ? patternImage(front.pattern, isDark(bg), front.patternColour) : undefined,
    color: isDark(bg) ? "#fff" : "#000",
  };
  // Words need room either side of them, or folding puts them onto a cover.
  const room = width - 2;
  const chosen = lettering(front.styles?.spine, 11);
  const size = Math.min(typeof chosen.fontSize === "number" ? chosen.fontSize * PRINT.unit : 11 * PRINT.unit, room * 0.8);
  return (
    <div className="print-spine" style={style}>
      {room >= 3 ? <span style={{ ...chosen, fontSize: mm(size) }}>{book.spine}</span> : null}
    </div>
  );
}

/**
 * One half of the cover and its outer edge, filled with mirror images of the page. They meet
 * the page exactly, so a wrap that folds a little off its line shows no step.
 */
function Wrap({ x, y, side, children }: { x: number; y: number; side: Side; children: React.ReactNode }) {
  // Nothing is mirrored towards the spine.
  const across = side ? [0, 1] : [-1, 0];
  return across.flatMap((dx) =>
    [-1, 0, 1]
      .filter((dy) => dx || dy)
      .map((dy) => (
        <div key={`${dx} ${dy}`} className="mirror spill" style={{ left: mm(x + dx * W), top: mm(y + dy * H), width: mm(W), height: mm(H), transform: `scale(${dx ? -1 : 1}, ${dy ? -1 : 1})` }} aria-hidden>
          <Placed x={0} y={0}>
            {children}
          </Placed>
        </div>
      )),
  );
}

/** Redraws a photo no larger than the printer needs, with its filter baked in at full sharpness. */
function bake(source: ImageBitmap, filter: string, scale: number, type: string) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(source.width * scale);
  canvas.height = Math.round(source.height * scale);
  const context = canvas.getContext("2d")!;
  context.filter = filter;
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  return new Promise<string>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(URL.createObjectURL(blob)) : reject(new Error("toBlob"))), type, 0.92));
}

/** Loads, checks and prepares every photo on the sheets, and reports what is wrong with them. */
async function prepare(root: HTMLElement, sources: ReadonlySet<string>) {
  const problems: PrintProblem[] = [];
  const files = new Map<string, Promise<ImageBitmap>>();
  const baked = new Map<string, Promise<string>>();
  const types = new Map<string, string>();
  const images = [...root.querySelectorAll("img")].filter((img) => sources.has(img.getAttribute("src") ?? ""));

  for (const img of images) {
    const src = img.getAttribute("src")!;
    const sheet = img.closest("section")!;
    try {
      if (!files.has(src)) files.set(src, fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status))))).then((b) => (types.set(src, b.type === "image/png" ? "image/png" : "image/jpeg"), createImageBitmap(b))));
      const bitmap = await files.get(src)!;
      const box = img.parentElement!;
      const zoom = Number(/scale\(([\d.]+)\)/.exec(img.style.transform)?.[1] ?? 1);
      const space = { width: box.offsetWidth, height: box.offsetHeight };
      const dpi = dpiAt(bitmap, space, zoom);
      if (dpi < PRINT.warnDpi && !img.closest(".spill")) problems.push({ text: `${sheet.dataset.name}: a photo prints at ${Math.round(dpi)} dpi and may look blurry.`, blocks: false });
      const filter = img.style.filter && img.style.filter !== "none" ? img.style.filter : "none";
      const scale = Math.min(1, PRINT.maxDpi / dpi);
      if (filter === "none" && scale > 0.87) continue;
      const key = `${src} ${filter} ${scale.toFixed(2)}`;
      if (!baked.has(key)) baked.set(key, bake(bitmap, filter, scale, types.get(src)!));
      img.src = await baked.get(key)!;
      img.style.filter = "none";
    } catch {
      problems.push({ text: `${sheet.dataset.name}: a photo could not be loaded.`, blocks: true });
    }
  }
  await Promise.all([...root.querySelectorAll("img")].map((img) => img.decode().catch(() => problems.push({ text: "A picture could not be drawn.", blocks: true }))));
  // The same fault is found once for each copy of a photo.
  return [...new Map(problems.map((p) => [p.text, p])).values()];
}

/** Each sheet as a picture at 200 dots per inch, put together as a PDF file the browser saves. */
async function makePdf(root: HTMLElement, onProgress: (done: number, of: number) => void) {
  const { toJpeg } = await import("html-to-image");
  const sheets = [...root.querySelectorAll<HTMLElement>("section")];
  const pages: PdfPage[] = [];
  for (const [n, sheet] of sheets.entries()) {
    onProgress(n, sheets.length);
    const widthMm = sheet.offsetWidth / PX;
    const heightMm = sheet.offsetHeight / PX;
    const ratio = Math.min(200 / 96, 9000 / Math.max(sheet.offsetWidth, sheet.offsetHeight));
    const url = await toJpeg(sheet, { pixelRatio: ratio, quality: 0.92, backgroundColor: "#fff", style: { margin: "0" } });
    const bytes = Uint8Array.from(atob(url.slice(url.indexOf(",") + 1)), (c) => c.charCodeAt(0));
    pages.push({ jpeg: bytes, width: Math.round(sheet.offsetWidth * ratio), height: Math.round(sheet.offsetHeight * ratio), mmWidth: widthMm, mmHeight: heightMm });
    // Lets the screen breathe between big pictures.
    await new Promise((r) => setTimeout(r, 0));
  }
  onProgress(sheets.length, sheets.length);
  return pdfOfPictures(pages);
}

export function PrintSheets({ part, book, photos, binding, code, url, problems, heading, customer }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<PrintProblem[] | null>(null);
  const byId = new Map(photos.map((p) => [p.id, p]));
  const pages = (book.spreads.length - 1) * 2;
  const cover = coverSheet(pages, binding);
  const sheet = part === "pages" ? pageSheet : cover;

  const [making, setMaking] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  async function download() {
    setFailed(false);
    setMaking("Making your PDF…");
    try {
      const blob = await makePdf(root.current!, (done, of) => setMaking(`Making your PDF… page ${Math.min(done + 1, of)} of ${of}`));
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${heading.replace(/[^\w ·-]+/g, "").replace(/\s*·\s*/g, " - ").trim() || "book"}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    } catch (error) {
      console.error("[ncheta] pdf:", error);
      setFailed(true);
    } finally {
      setMaking(null);
    }
  }

  const started = useRef(false);
  useEffect(() => {
    // Once only: preparing replaces the pictures it reads.
    if (started.current) return;
    started.current = true;
    document.fonts.ready.then(() => prepare(root.current!, new Set(photos.map((p) => p.src)))).then(setFound);
  }, [photos]);

  const page = (index: number, side: Side) => <SinglePage index={index} side={side} book={book} photos={byId} bookCode={code} bookUrl={url} />;
  const all = [...problems, ...(found ?? [])];

  return (
    <div className="print-root" ref={root} data-print-ready={found ? "" : undefined} data-problems={found ? JSON.stringify(all) : undefined}>
      {/* The paper is the sheet itself, with nothing round it. */}
      <style>{`@page { size: ${sheet.width}mm ${sheet.height}mm; margin: 0; }`}</style>
      <aside className="print-note">
        <h1>{heading}</h1>
        <p>
          {part === "pages" ? `${pages} pages, each ` : "One sheet, "}
          {sheet.width} × {sheet.height} mm{part === "pages" ? ` with ${PRINT.bleed} mm bleed` : `: back, ${cover.spine} mm spine, front, ${cover.edge} mm outer edge`}. Colour is RGB.
        </p>
        {customer}
        {all.length ? (
          <ul>
            {all.map((p) => (
              <li key={p.text} className={p.blocks ? "blocks" : undefined}>
                {p.blocks && !customer ? "Do not send: " : ""}
                {p.text}
              </li>
            ))}
          </ul>
        ) : null}
        {customer ? (
          <>
            <button type="button" disabled={!found || making !== null} onClick={download}>
              {making ?? (found ? "Download PDF" : "Preparing photos…")}
            </button>
            {failed ? (
              <p className="blocks" role="alert">
                The PDF couldn’t be made here. Use “Save with the print window” below instead.
              </p>
            ) : null}
            <p>
              <button type="button" className="plain" disabled={!found} onClick={() => window.print()}>
                Save with the print window
              </button>{" "}
              (choose “Save as PDF”, margins “None”, and turn on “Background graphics”).
            </p>
          </>
        ) : (
          <>
            <button type="button" disabled={!found} onClick={() => window.print()}>
              {found ? "Save as PDF" : "Preparing photos…"}
            </button>
            <p>In the print window choose “Save as PDF”, margins “None”, and turn on “Background graphics”.</p>
          </>
        )}
      </aside>

      {part === "pages" ? (
        book.spreads.slice(1).flatMap((s, i) =>
          ([0, 1] as const).map((side) => (
            <section key={`${s.id}-${side}`} data-name={`Page ${i * 2 + side + 1}`} style={{ width: mm(pageSheet.width), height: mm(pageSheet.height) }}>
              <Placed x={PRINT.bleed} y={PRINT.bleed} outset={PRINT.bleed}>
                {page(i + 1, side)}
              </Placed>
              <Clip x={PRINT.bleed} y={PRINT.bleed} width={W} height={H}>
                <Placed x={0} y={0}>
                  {page(i + 1, side)}
                </Placed>
              </Clip>
            </section>
          )),
        )
      ) : (
        <section data-name="Cover" style={{ width: mm(cover.width), height: mm(cover.height) }}>
          {([0, 1] as const).map((side) => {
            const x = cover.edge + (side ? W + cover.spine : 0);
            const half = cover.edge + W + cover.spine / 2;
            return (
              <Clip key={`spill-${side}`} x={side ? half : 0} y={0} width={half} height={cover.height}>
                <Wrap x={x - (side ? half : 0)} y={cover.edge} side={side}>
                  {page(0, side)}
                </Wrap>
              </Clip>
            );
          })}
          <Clip x={cover.edge + W} y={0} width={cover.spine} height={cover.height}>
            <Spine book={book} width={cover.spine} height={cover.height} />
          </Clip>
          {([0, 1] as const).map((side) => (
            <Clip key={side} x={cover.edge + (side ? W + cover.spine : 0)} y={cover.edge} width={W} height={H}>
              <Placed x={0} y={0}>
                {page(0, side)}
              </Placed>
            </Clip>
          ))}
        </section>
      )}
    </div>
  );
}
