import type { Metadata } from "next";
import { TemplatesOff } from "@/components/studio/templates-off";
import { hiddenTemplates } from "@/lib/server/shop/settings";
import Link from "next/link";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { Studio } from "@/components/studio/Studio";
import { getBook, listBooks } from "@/lib/server/books";
import { accountsReady } from "@/lib/server/config";
import { currentUser } from "@/lib/server/data";
import { studioPhotos } from "@/lib/server/studio";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Studio" };

/** The book asked for, or the one worked on last. */
async function account(ownerId: string, asked: string | undefined) {
  const [books, photos] = await Promise.all([listBooks(ownerId), studioPhotos(ownerId)]);
  const id = books.find((b) => b.id === asked)?.id ?? books[0]?.id;
  const saved = id ? await getBook(ownerId, id) : null;
  return { bookId: saved?.id ?? null, book: saved?.book ?? null, photos };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ book?: string }> }) {
  const user = await currentUser();
  const opened = user ? await account(user.id, (await searchParams).book) : null;
  const off = await hiddenTemplates().catch(() => []);
  return (
    <>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <div className="studio-wide">
        <TemplatesOff off={off}>
          <Studio account={opened} canLogIn={accountsReady} />
        </TemplatesOff>
      </div>
      <main className="studio-narrow">
        <h1 className="h1">The Studio needs a bigger screen</h1>
        <p className="p">On a phone or small tablet, use the phone designer.</p>
        <Link href={opened?.bookId ? `/design?book=${opened.bookId}` : "/create"} className="cta">
          Open the phone designer
        </Link>
      </main>
    </>
  );
}
