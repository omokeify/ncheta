"use client";

import { useState } from "react";
import Link from "next/link";
import { DropPhotos, useDrop } from "@/components/events/DropPhotos";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { eventMedia } from "@/lib/events";
import ScreenG13GuestDone from "./ScreenG13GuestDone";

type Props = {
  code: string;
  name: string;
  /** The photos guests may see; empty when they only add. */
  photos: string[];
  guestsSee: boolean;
  approve: boolean;
};

// Design: G-12 Guest upload (no app), then G-13 once the photos are in
export default function ScreenG12GuestUpload({ code, name, photos, guestsSee, approve }: Props) {
  const [guest, setGuest] = useState("");
  const [adding, setAdding] = useState(true);
  const drop = useDrop("e", code);
  const finished = drop.done > 0 && !drop.busy && !drop.failed.length;

  if (finished && !adding) {
    return <ScreenG13GuestDone guest={guest} event={name} count={drop.done} waiting={approve && guestsSee} onMore={() => setAdding(true)} />;
  }
  return (
    <AppScreen className="s-g-12" background="#FFFFFF">
      <div className="event-top">
        <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
      </div>
      <div className="shop-body">
        <p className="mono">You’re at</p>
        <h1 className="h1" style={{ fontSize: 32 }}>{name}</h1>
        <p className="p">Add the photos you took today. They’ll be kept in the event’s album.</p>
        <label className="shop-field">Your name (optional)<input value={guest} maxLength={40} onChange={(e) => setGuest(e.target.value)} placeholder="So they know who took it" /></label>
        <DropPhotos drop={drop} name={guest} />
        {finished ? <button type="button" className="cta2" onClick={() => setAdding(false)}>I’m done</button> : null}
        {photos.length ? (
          <>
            <h2 className="h2">The album so far</h2>
            <div className="shared-grid">
              {photos.map((id, i) => (
                <div key={id}><img src={eventMedia(code, id)} alt={`Photo ${i + 1}`} loading="lazy" /></div>
              ))}
            </div>
          </>
        ) : null}
        <p className="mono centre">By adding photos you agree to the <Link href="/terms">terms</Link></p>
      </div>
    </AppScreen>
  );
}
