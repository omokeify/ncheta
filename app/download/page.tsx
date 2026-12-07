import type { Metadata } from "next";
import Link from "next/link";
import { PrintSheets, type PrintProblem } from "@/components/print/PrintSheets";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import type { Book } from "@/components/studio/model";
import { UserError } from "@/lib/server/config";
import { requireUser } from "@/lib/server/data";
import { paidDownload } from "@/lib/server/download";
import { photoIdsIn } from "@/lib/server/shop/orders";
import { studioPhotos } from "@/lib/server/studio";
import "@/components/studio/studio.css";
import "@/components/print/print.css";

export const metadata: Metadata = { title: "Download your book" };

/** A downloaded copy has no online book behind it, so it carries no codes pointing to one. */
const withoutCodes = (book: Book): Book => ({
  ...book,
  spreads: book.spreads.map((s) => ({
    ...s,
    pages: s.pages.map((p) => ({ ...p, qr: false, items: p.items?.filter((i) => i.kind !== "qr") })) as typeof s.pages,
  })),
});

export default async function Page({ searchParams }: { searchParams: Promise<{ reference?: string; part?: string }> }) {
  const user = await requireUser();
  const { reference = "", part: asked } = await searchParams;
  let saved;
  try {
    saved = await paidDownload(user.id, String(reference));
  } catch (error) {
    if (!(error instanceof UserError)) throw error;
    return (
      <main style={{ maxWidth: 520, margin: "80px auto", padding: 24 }}>
        <h1 className="h1">We can’t open this download</h1>
        <p className="p">{error.message}</p>
        <Link href="/books" className="cta">
          Back to my books
        </Link>
      </main>
    );
  }

  const part = asked === "cover" ? "cover" : "pages";
  const used = new Set(photoIdsIn(saved.book));
  const photos = (await studioPhotos(user.id)).filter((p) => used.has(p.id));
  const problems: PrintProblem[] = used.size > photos.length ? [{ text: "A photo in this book is missing from your library.", blocks: false }] : [];
  const other = part === "pages" ? "cover" : "pages";

  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <PrintSheets
        key={part}
        part={part}
        book={withoutCodes(saved.book)}
        photos={photos}
        binding={saved.book.binding ?? "hard"}
        code=""
        url=""
        problems={problems}
        heading={`${saved.title} · ${part}`}
        customer={
          <p>
            Your book has two files.{" "}
            <a href={`/download?reference=${encodeURIComponent(String(reference))}&part=${other}`}>{other === "cover" ? "Now get the cover" : "Back to the pages"}</a>. Keep this page’s address to come back to it.
          </p>
        }
      />
    </>
  );
}
