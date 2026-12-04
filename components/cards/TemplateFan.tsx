"use client";

import { useState } from "react";
import Link from "next/link";
import CardFan from "@/components/ui/card-fan";
import { startCard } from "@/app/actions/cards";
import { TEMPLATES, type TemplateId } from "@/lib/cards";

// A sample photo for each front. A template without one shows a plain arch.
const PHOTOS: Partial<Record<TemplateId, string>> = {
  birthday: "/photos/grandmother.jpg",
  wedding: "/photos/wedding-couple.jpg",
  thankyou: "/photos/headwrap.jpg",
  newmonth: "/photos/family.jpg",
};

const IDS = Object.keys(TEMPLATES) as TemplateId[];

/** Picks the template for a first card: bring one to the front, then use it. */
export function TemplateFan({ signedIn }: { signedIn: boolean }) {
  const [chosen, setChosen] = useState<TemplateId>(IDS[0]);
  // The deck stops turning once someone reaches for the button, so its choice can't change under them.
  const [reached, setReached] = useState(false);
  const words = `Use the ${TEMPLATES[chosen].name} card`;

  const items = IDS.map((id) => {
    const template = TEMPLATES[id];
    return {
      id,
      note: template.name,
      label: `${template.name} card`,
      content: (
        <div className="fan-front" style={{ background: template.colour }}>
          <span className="mono">{template.name}</span>
          <span className="cards-arch" style={{ background: template.accent }}>
            {PHOTOS[id] ? <img src={PHOTOS[id]} alt="" draggable={false} /> : null}
          </span>
          <strong>{template.greeting}</strong>
        </div>
      ),
    };
  });

  return (
    <>
      <div className="template-fan">
        <CardFan items={items} initialIndex={0} autoplay={!reached} label="Card templates" onChange={(i) => setChosen(IDS[i])} />
      </div>
      <p className="p">
        Add photos, short videos and your voice, then send it as a QR code or a link. <Link href="/c/demo">Open the sample card</Link>.
      </p>
      {signedIn ? (
        <form action={startCard} onPointerEnter={() => setReached(true)} onFocus={() => setReached(true)}>
          <input type="hidden" name="template" value={chosen} />
          <button type="submit" className="cta">{words}</button>
        </form>
      ) : (
        // A plain link: it sets a cookie, so it must not be fetched ahead of a click.
        <a className="cta" href="/auth/return?to=/cards" onPointerEnter={() => setReached(true)} onFocus={() => setReached(true)}>
          {words}
        </a>
      )}
    </>
  );
}
