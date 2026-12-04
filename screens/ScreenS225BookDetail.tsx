import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { BookPages, BookQR, DeleteBook, OpenToggle, ShareButton } from "@/components/shop/book";
import { CoverArt, Header, type Cover } from "@/components/shop/parts";
import { BookId } from "@/components/ds";
import type { Book, Photo } from "@/components/studio/model";

export type DetailProps = {
  id: string;
  cover: Cover;
  book: Book;
  photos: Photo[];
  /** Null until the book has been paid for. */
  printed: { code: string; version: number; orderedOn: string; open: boolean; url: string; changed: boolean } | null;
};

// Design: S2-25 Book detail
export default function ScreenS225BookDetail({ id, cover, book, photos, printed }: DetailProps) {
  const encoded = encodeURIComponent(id);
  return (
    <AppScreen className="s-s2-25" background="#FFFFFF">
      <Header back="/books" title={cover.title} />
      <div className="shop-body">
        <div className="cover-stage"><CoverArt cover={cover} size="large" /></div>
        {printed ? <BookId id={printed.code} meta={`Version ${printed.version} · ordered ${printed.orderedOn}`} /> : <p className="p">A draft. It gets its book ID and QR code when you first order it.</p>}
        <BookPages book={book} photos={photos} layout="strip" code={printed?.code} />
        {printed ? (
          <>
            {printed.changed ? <p className="tip">You’ve edited this book since that order. <Link href={`/order?book=${encoded}`}>Order the new version</Link>.</p> : null}
            <OpenToggle code={printed.code} open={printed.open} />
            <div className="qr-row">
              <BookQR url={printed.url} />
              <p className="p small">Scanning this opens the book’s page.</p>
            </div>
            <ShareButton path={`/book?code=${printed.code}`} title={cover.title} />
          </>
        ) : null}
      </div>
      <div className="shop-foot">
        {printed ? (
          <>
            <Link className="cta" href={`/order?book=${encoded}&version=${printed.version}`}>Reprint this book</Link>
            <Link className="cta2" href={`/design?book=${encoded}`}>Edit as a new version</Link>
          </>
        ) : (
          <>
            <Link className="cta" href={`/order?book=${encoded}`}>Order this book</Link>
            <Link className="cta2" href={`/design?book=${encoded}`}>Keep editing</Link>
            <DeleteBook id={id} title={cover.title} />
          </>
        )}
      </div>
    </AppScreen>
  );
}
