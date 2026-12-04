import type { Metadata } from "next";
import Link from "next/link";
import { unsubscribe } from "@/app/actions/messages";
import { one, type Query } from "@/lib/server/shop/pages";
import { validUnsubscribe } from "@/lib/server/shop/optouts";

export const metadata: Metadata = { title: "Stop emails", robots: { index: false } };

// A button, not the link itself, does the work: mail scanners open links on their own.
export default async function Page({ searchParams }: { searchParams: Query }) {
  const done = await one(searchParams, "done");
  const e = await one(searchParams, "e");
  const t = await one(searchParams, "t");
  return (
    <main className="unsubscribe">
      {done ? (
        <>
          <h1>You’re unsubscribed.</h1>
          <p>We won’t send you news or offers again. Messages about your orders still arrive.</p>
        </>
      ) : e && validUnsubscribe(e, t) ? (
        <>
          <h1>Stop news and offers?</h1>
          <p>We’ll stop sending them to {e}.</p>
          <form action={unsubscribe}>
            <input type="hidden" name="e" value={e} />
            <input type="hidden" name="t" value={t} />
            <button type="submit">Unsubscribe</button>
          </form>
        </>
      ) : (
        <>
          <h1>That link doesn’t work.</h1>
          <p>Open the link from your most recent email.</p>
        </>
      )}
      <p><Link href="/">Back to Ncheta</Link></p>
    </main>
  );
}
