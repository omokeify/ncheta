import type { Metadata } from "next";
import { TemplatesOff } from "@/components/studio/templates-off";
import { hiddenTemplates } from "@/lib/server/shop/settings";
import { redirect } from "next/navigation";
import { DesktopRedirect } from "@/components/DesktopRedirect";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import { getBook, listBooks } from "@/lib/server/books";
import { requireUser } from "@/lib/server/data";
import { one, type Query } from "@/lib/server/shop/pages";
import { studioPhotos } from "@/lib/server/studio";
import Screen from "@/screens/ScreenS212Designer";

export const metadata: Metadata = { title: "Designer" };

const SHEETS = ["photos", "layout", "text", "background", "preview"] as const;

export default async function Page({ searchParams }: { searchParams: Query }) {
  const user = await requireUser();
  const [asked, sheet] = [await one(searchParams, "book"), await one(searchParams, "sheet")];
  // The book asked for, or the one worked on last.
  const id = asked || (await listBooks(user.id))[0]?.id;
  if (!id) redirect("/create");
  const saved = await getBook(user.id, id);
  if (!saved) redirect("/books");
  return (
    <>
      <DesktopRedirect to={`/studio?book=${encodeURIComponent(saved.id)}`} />
      <PhoneStyles />
      <TemplatesOff off={await hiddenTemplates().catch(() => [])}>
        <Screen account={{ bookId: saved.id, book: saved.book, photos: await studioPhotos(user.id) }} first={SHEETS.find((s) => s === sheet)} />
      </TemplatesOff>
    </>
  );
}
