import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { SetupForm } from "@/components/shop/forms";
import { CoverArt, Header, Steps, type Cover } from "@/components/shop/parts";
import type { CoverId, Prices, SizeId } from "@/lib/shop";

export type SetupProps = {
  book: { id: string; version?: number; pages: number; cover: Cover } | null;
  choices: { id: string; title: string; pages: number }[];
  prices: Prices;
  start: { size: SizeId; cover: CoverId; copies: number };
};

// Design: S2-17 Order setup
export default function ScreenS217OrderSetup({ book, choices, prices, start }: SetupProps) {
  return (
    <AppScreen className="s-s2-17" background="#FFFFFF">
      <Header back="/books" title="Order your book" sub="1 of 3 · Book" />
      <Steps at={1} />
      {book ? (
        <>
          <div className="shop-pad">
            <div className="card shop-summary">
              <CoverArt cover={book.cover} />
              <div>
                <b>{book.cover.title}</b>
                <p className="mono">{book.version ? `Version ${book.version} · ` : ""}{book.pages} pages</p>
              </div>
            </div>
          </div>
          <SetupForm key={book.id} bookId={book.id} version={book.version} pages={book.pages} prices={prices} start={start} />
        </>
      ) : (
        <div className="shop-body">
          {choices.length ? <p className="p">Which book would you like printed?</p> : <p className="p">You don’t have a book to order yet. Design one first, on a computer.</p>}
          {choices.map((c) => (
            <Link key={c.id} className="card shop-link" href={`/order?book=${encodeURIComponent(c.id)}`}>
              <b>{c.title}</b>
              <span className="mono">{c.pages} pages</span>
            </Link>
          ))}
          {choices.length ? null : <Link className="cta" href="/studio">Open the Studio</Link>}
        </div>
      )}
    </AppScreen>
  );
}
