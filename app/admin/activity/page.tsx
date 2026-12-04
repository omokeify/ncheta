import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/admin/Shell";
import { when } from "@/lib/shop";
import { activity } from "@/lib/server/shop/activity";
import { requireStaff } from "@/lib/server/shop/staff";

export const metadata: Metadata = { title: "Activity" };

export default async function Page() {
  const staff = await requireStaff("staff");
  const entries = await activity();
  return (
    <Shell screen="s-a-08" active="Activity" staff={staff} title="Activity">
      <p className="p">What the team has done, newest first. The latest 300 are shown.</p>
      {entries.length ? (
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>When</th><th>Who</th><th>What</th></tr>
              {entries.map((e, i) => (
                <tr key={i}>
                  <td className="mono" style={{ color: "#5B6767", whiteSpace: "nowrap" }}>{when(e.at)}</td>
                  <td>{e.by}</td>
                  <td>{e.href ? <Link href={e.href}>{e.what}</Link> : e.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="p">Nothing recorded yet.</p>}
    </Shell>
  );
}
