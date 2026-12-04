import type { Metadata } from "next";
import Link from "next/link";
import { moderateLink } from "@/app/actions/console";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { LINK_KINDS } from "@/lib/server/shop/blocked";
import { sharedContent } from "@/lib/server/shop/content";
import { one, type Query } from "@/lib/server/shop/pages";
import { requireStaff } from "@/lib/server/shop/staff";

export const metadata: Metadata = { title: "Shared links" };

export default async function Page({ searchParams }: { searchParams: Query }) {
  const staff = await requireStaff("orders.update");
  const q = (await one(searchParams, "q")).trim();
  // A whole reported link can be pasted in; only its code matters.
  const needle = (/(?:\/[ace]\/|code=)([\w-]+)/.exec(q)?.[1] ?? q).toLowerCase();
  const found = (await sharedContent()).filter((s) => !needle || s.code.toLowerCase().includes(needle) || s.title.toLowerCase().includes(needle));
  // Taken-down ones first, so they are easy to restore.
  found.sort((a, b) => Number(!!b.down) - Number(!!a.down));
  return (
    <Shell screen="s-a-08" active="Shared links" staff={staff} title="Shared links">
      <p className="p">Albums, events, cards and books that anyone with the link can open. Taking one down stops the link; nothing is deleted.</p>
      <form className="adm-row" role="search" action="/admin/shared">
        <input className="inp" name="q" defaultValue={q} aria-label="Search shared links" placeholder="Paste a reported link, or search by title" style={{ width: "340px", maxWidth: "100%" }} />
        <button type="submit" className="btn2">Search</button>
      </form>
      <div className="wrapbox">
        <table className="tbl">
          <tbody>
            <tr><th>What</th><th>Title</th><th>Details</th><th>Action</th></tr>
            {found.slice(0, 100).map((s) => (
              <tr key={s.kind + s.code}>
                <td>{LINK_KINDS[s.kind]}</td>
                <td>{s.down ? <b>{s.title}</b> : <Link href={s.href} target="_blank" prefetch={false}>{s.title}</Link>}</td>
                <td>{s.down ? `Taken down by ${s.down.by}: ${s.down.reason}` : s.detail}</td>
                <td>
                  <AdminForm action={moderateLink} className="adm-row" confirmText={s.down ? undefined : "Take this link down? The owner will be told."}>
                    <input type="hidden" name="kind" value={s.kind} />
                    <input type="hidden" name="code" value={s.code} />
                    <input type="hidden" name="down" value={s.down ? "no" : "yes"} />
                    {s.down ? null : <input className="inp" name="reason" aria-label={`Reason for taking down ${s.title}`} placeholder="Reason" maxLength={200} />}
                    <button type="submit" className="btn2">{s.down ? "Restore" : "Take down"}</button>
                  </AdminForm>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="p">{found.length === 0 ? "Nothing matches." : found.length > 100 ? `Showing 100 of ${found.length}. Search to narrow it down.` : `${found.length} shown.`}</p>
    </Shell>
  );
}
