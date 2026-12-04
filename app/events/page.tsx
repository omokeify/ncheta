import type { Metadata } from "next";
import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import { dotted } from "@/lib/events";
import { requireUser } from "@/lib/server/data";
import { myEvents } from "@/lib/server/events";

export const metadata: Metadata = { title: "Events" };

export default async function Page() {
  const events = await myEvents((await requireUser()).id);
  return (
    <AppScreen className="s-events" background="#FFFFFF">
      <Header back="/library" title="Event QR codes" />
      <div className="shop-body">
        <p className="p">For a wedding or party: put a QR code on the tables and guests’ photos come to you.</p>
        {events.map((e) => (
          <Link key={e.code} className="card shop-link" href={`/events/host?e=${e.code}`}>
            <b>{e.name}</b>
            <span className="mono">{dotted(e.date)} · {e.open ? "Taking photos" : "Closed"}</span>
          </Link>
        ))}
        {events.length ? null : <p className="p">No events yet.</p>}
      </div>
      <div className="shop-foot">
        <Link className="cta" href="/events/new">New event</Link>
      </div>
    </AppScreen>
  );
}
