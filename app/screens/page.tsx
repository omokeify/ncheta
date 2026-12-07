import type { Metadata } from "next";
import Link from "next/link";
import { SCREENS } from "@/lib/screens";
import { requireStaff } from "@/lib/server/shop/staff";

export const metadata: Metadata = { title: "All screens", robots: { index: false } };

const STAGES = [
  ["1", "Stage 1: waitlist"],
  ["2", "Stage 2: core app"],
  ["studio", "Desktop editor"],
  ["2.5", "Stage 2.5: sharing"],
  ["admin", "Team console"],
  ["3", "Stage 3: growth"],
];

export default async function Page() {
  await requireStaff();
  return (
    <main className="screen-index">
      <h1>All screens</h1>
      <p>Every designed screen and its address. For the team, not for customers.</p>
      {STAGES.map(([id, name]) => (
        <section key={id}>
          <h2>{name}</h2>
          <ul>
            {SCREENS.filter((s) => s.stage === id).map((s) => (
              <li key={s.route + s.title}>
                <Link href={s.route}><strong>{s.title}</strong><span className="mono">{s.code} · {s.route}</span></Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
