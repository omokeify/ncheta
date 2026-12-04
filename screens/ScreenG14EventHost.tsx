import Link from "next/link";
import { decidePhoto, deleteEvent, takingPhotos } from "@/app/actions/events";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import { dotted, type PhotoState } from "@/lib/events";

type Props = {
  event: { code: string; name: string; date: string; albumId: string; open: boolean; guestsSee: boolean };
  guests: number;
  photos: { id: string; by: string; state: PhotoState }[];
};

function Decide({ code, photo, state, label, className }: { code: string; photo: string; state: "shown" | "hidden"; label: string; className?: string }) {
  return (
    <form action={decidePhoto}>
      <input type="hidden" name="code" value={code} />
      <input type="hidden" name="photo" value={photo} />
      <input type="hidden" name="state" value={state} />
      <button type="submit" className={className}>{label}</button>
    </form>
  );
}

// Design: G-14 Event dashboard (host)
export default function ScreenG14EventHost({ event, guests, photos }: Props) {
  const waiting = photos.filter((p) => p.state === "pending");
  const decided = photos.filter((p) => p.state !== "pending");
  const tile = (p: Props["photos"][number], buttons: React.ReactNode) => (
    <div key={p.id} className={p.state === "hidden" ? "hidden-photo" : undefined}>
      <img src={`/media/${p.id}?size=thumb`} alt={p.by ? `Photo from ${p.by}` : "Photo"} loading="lazy" />
      {buttons ? <div className="decide">{buttons}</div> : null}
    </div>
  );
  return (
    <AppScreen className="s-g-14" background="#FFFFFF">
      <Header back="/events" title={event.name} sub={`${event.open ? "Taking photos" : "Closed"} · ${dotted(event.date)}`}>
        <Link className="back" href={`/events/card?e=${event.code}`} aria-label="Show the QR card">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z" /></svg>
        </Link>
      </Header>
      <div className="shop-body">
        <div className="event-counts">
          <div><b>{photos.length}</b><span className="mono">Photos</span></div>
          <div><b>{guests}</b><span className="mono">Guests</span></div>
          <div><b>{waiting.length}</b><span className="mono">To approve</span></div>
        </div>
        {waiting.length ? (
          <>
            <div className="row">
              <h2 className="h2">Waiting for approval</h2>
              <Decide code={event.code} photo="" state="shown" label="Show all" className="text-button" />
            </div>
            <div className="shared-grid">
              {waiting.map((p) => tile(p, (
                <>
                  <Decide code={event.code} photo={p.id} state="shown" label="Show" />
                  <Decide code={event.code} photo={p.id} state="hidden" label="Hide" />
                </>
              )))}
            </div>
          </>
        ) : null}
        {decided.length ? (
          <>
            <h2 className="h2">In the album</h2>
            <div className="shared-grid">
              {decided.map((p) => tile(p, event.guestsSee ? (
                p.state === "hidden" ? <Decide code={event.code} photo={p.id} state="shown" label="Show" /> : <Decide code={event.code} photo={p.id} state="hidden" label="Hide" />
              ) : null))}
            </div>
          </>
        ) : null}
        {photos.length ? null : <p className="p">No photos yet. Put the table card out and they’ll appear here.</p>}
        <p className="p small">Guests’ photos are saved in your library and use your storage.</p>
        <form action={takingPhotos}>
          <input type="hidden" name="code" value={event.code} />
          <input type="hidden" name="open" value={event.open ? "no" : "yes"} />
          <button type="submit" className="text-button">{event.open ? "Stop taking photos" : "Take photos again"}</button>
        </form>
        <form action={deleteEvent}>
          <input type="hidden" name="code" value={event.code} />
          <button type="submit" className="text-button danger">Delete event</button>
          <p className="p small">The QR code stops working. The photos and their album stay.</p>
        </form>
      </div>
      <div className="shop-foot">
        <Link className="cta2" href={`/library/album?id=${event.albumId}`}>Open the album</Link>
        <Link className="cta" href="/create">Make a book</Link>
      </div>
    </AppScreen>
  );
}
