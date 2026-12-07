"use client";

// A template as customers get it: its real cover and inside pages, drawn by the Studio's own code
// with stand-in photos.
import { useMemo, useState } from "react";
import { Scaled } from "@/components/phone/Scaled";
import { PAGE_H, PAGE_W, SinglePage } from "@/components/studio/PageView";
import { SAMPLE_PHOTOS, TEMPLATES, autoFill, editPage, emptyBook, setSlot, type Category, type Side, type TemplateId } from "@/components/studio/model";

const SAMPLES = new Map(SAMPLE_PHOTOS.map((p) => [p.id, p]));

const EXAMPLE: Record<Category, [title: string, photo: string]> = {
  Wedding: ["Ada & Emeka", "wedding-couple"],
  Traditional: ["Our day", "wedding-yoruba"],
  Baby: ["Welcome, baby", "mother-baby"],
  Birthday: ["Mama at 70", "grandmother"],
  Graduation: ["Class of 2026", "graduate"],
  Memorial: ["Papa", "grandfather"],
  Travel: ["December", "dance"],
  Everyday: ["Our family", "family"],
  Anniversary: ["25 years", "family-group"],
  Faith: ["Thanksgiving", "headwrap"],
};

/** Inside pages to show: the first few spreads. */
const SHOWN = [1, 2, 3, 4];

function sample(id: TemplateId) {
  const [title, photo] = EXAMPLE[TEMPLATES[id].categories[0]];
  const empty = { ...emptyBook(title, id), kicker: TEMPLATES[id].categories[0] };
  const covered = editPage(empty, 0, [1], (p) => setSlot(p, 0, photo));
  // The same stand-in photos go round again, so every space on the pages shown is filled.
  const ids = SAMPLE_PHOTOS.map((p) => p.id);
  return autoFill({ ...covered, photoIds: ids });
}

function Page({ book, spread, side }: { book: ReturnType<typeof sample>; spread: number; side: Side }) {
  return (
    <Scaled width={PAGE_W} height={PAGE_H}>
      <SinglePage index={spread} side={side} book={book} photos={SAMPLES} />
    </Scaled>
  );
}

export function TemplatePreview({ id }: { id: TemplateId }) {
  const book = useMemo(() => sample(id), [id]);
  const [open, setOpen] = useState(false);
  return (
    <div className="tpl-preview">
      <div className="tpl-page"><Page book={book} spread={0} side={1} /></div>
      <button type="button" className="tpl-more" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide inside pages" : "See inside pages"}
      </button>
      {open ? (
        <div className="tpl-inside">
          {SHOWN.flatMap((spread) =>
            ([0, 1] as Side[]).map((side) => (
              <div className="tpl-page" key={`${spread}-${side}`}><Page book={book} spread={spread} side={side} /></div>
            )),
          )}
        </div>
      ) : null}
    </div>
  );
}
