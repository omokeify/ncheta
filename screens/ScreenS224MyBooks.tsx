import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { CoverArt, type Cover } from "@/components/shop/parts";
import { StatusChip } from "@/components/ds";
import { STATUS, type Status } from "@/lib/shop";
import ScreenS234MyBooksEmpty, { ScanLink } from "./ScreenS234MyBooksEmpty";

export type ShelfBook = { id: string; cover: Cover; pages: number; edited: string; status: Status | null };

const TABS = [["", "All"], ["drafts", "Drafts"], ["ordered", "Ordered"]] as const;

// Design: S2-24 My books
export default function ScreenS224MyBooks({ books, tab }: { books: ShelfBook[]; tab: string }) {
  if (!books.length) return <ScreenS234MyBooksEmpty />;
  const shown = books.filter((b) => (tab === "drafts" ? !b.status : tab === "ordered" ? !!b.status : true));
  return (
    <AppScreen className="s-s2-24" background="#FFFFFF" nav="Books">
      <header className="row shop-title">
        <h1 className="title">My books</h1>
        <ScanLink />
      </header>
      <nav className="seg shop-seg" aria-label="Filter books" data-live>
        {TABS.map(([key, label]) => (
          <Link key={label} href={key ? `/books?tab=${key}` : "/books"} className={tab === key ? "on" : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="shop-body">
        {shown.map((b) => (
          <Link key={b.id} className="card shelf-item" href={`/books/detail?book=${encodeURIComponent(b.id)}`}>
            <CoverArt cover={b.cover} />
            <span>
              <b>{b.cover.title}</b>
              <span className="mono">{b.pages} pages · edited {b.edited}</span>
              <StatusChip tone={b.status ? STATUS[b.status].tone : "neutral"}>{b.status ? STATUS[b.status].label : "Draft"}</StatusChip>
            </span>
          </Link>
        ))}
        {shown.length ? null : <p className="p">Nothing here yet.</p>}
      </div>
    </AppScreen>
  );
}
