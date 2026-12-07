import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { BookPages } from "@/components/shop/book";
import { CoverArt, type Cover } from "@/components/shop/parts";
import type { Book, Photo } from "@/components/studio/model";

export type PublicBook = {
  code: string;
  title: string;
  pages: number;
  cover: Cover;
  /** Present only when the viewer is allowed to see inside. */
  inside: { book: Book; photos: Photo[] } | null;
  ownerHref: string | null;
};

// Design: S2-23 Public book page
export default function ScreenS223PublicBook({ found }: { found: PublicBook | null }) {
  return (
    <AppScreen className="s-s2-23" background="#243838">
      <div className="public-top">
        <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
        <Link className="mono" href="/scan">Find another</Link>
      </div>
      <div className="public-body">
        {found ? (
          <>
            <CoverArt cover={found.cover} size="large" />
            <h1 className="sr-only">{found.title}</h1>
            <p className="mono code">{found.code} · {found.pages} pages</p>
            {found.inside ? (
              <BookPages book={found.inside.book} photos={found.inside.photos} layout="stack" code={found.code} animate />
            ) : (
              <p className="private">This book is private. Only its owner can see the pages or reprint it.</p>
            )}
          </>
        ) : (
          <>
            <h1 className="h1">We can’t find that book</h1>
            <p className="private">Check the ID on the back cover and try again.</p>
          </>
        )}
      </div>
      <div className="public-foot">
        <Link className="ctal" href={found?.ownerHref ?? "/signin"}>{found?.ownerHref ? "Open in My books" : "I own this book · Log in"}</Link>
        <Link href="/signin" className="text-button">Make your own book</Link>
      </div>
    </AppScreen>
  );
}
