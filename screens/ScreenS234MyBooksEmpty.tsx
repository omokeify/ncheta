import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { SampleShelf } from "@/components/shop/SampleShelf";

export const ScanLink = () => (
  <Link className="back" href="/scan" aria-label="Scan a book">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z" />
    </svg>
  </Link>
);

// Design: S2-34 My books — empty
export default function ScreenS234MyBooksEmpty() {
  return (
    <AppScreen className="s-s2-34" background="#FFFFFF" nav="Books">
      <header className="row shop-title">
        <h1 className="title">My books</h1>
        <ScanLink />
      </header>
      <div className="shop-empty shelf-empty">
        <h2>
          Your first book,
          <br />
          <em>waiting to be made.</em>
        </h2>
        <SampleShelf />
        <p className="p">That one is a sample. Pick an occasion and we’ll lay out yours in minutes.</p>
        <Link className="cta" href="/create">Create your first book</Link>
      </div>
    </AppScreen>
  );
}
