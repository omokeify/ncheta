"use client";

// A template as customers get it: its real cover and inside pages, drawn by the Studio's own code
// with stand-in photos.
import { useMemo, useState } from "react";
import { Scaled } from "@/components/phone/Scaled";
import { PAGE_H, PAGE_W, SinglePage } from "@/components/studio/PageView";
import { SAMPLE_PHOTOS, addTemplate, autoFill, emptyBook, templateById, type Category, type Side, type Template, type TemplateId } from "@/components/studio/model";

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

function sample(id: TemplateId, template?: Template) {
  if (template) addTemplate(id, template);
  const t = templateById(id);
  const [title, photo] = EXAMPLE[t.categories[0]];
  // The first photo is the cover's; the same stand-ins go round again, so every space shown is filled.
  const ids = [photo, ...SAMPLE_PHOTOS.map((p) => p.id).filter((p) => p !== photo)];
  return autoFill({ ...emptyBook(title, id), kicker: t.categories[0], photoIds: ids });
}

function Page({ book, spread, side }: { book: ReturnType<typeof sample>; spread: number; side: Side }) {
  return (
    <Scaled width={PAGE_W} height={PAGE_H}>
      <SinglePage index={spread} side={side} book={book} photos={SAMPLES} />
    </Scaled>
  );
}

/** Pass `template` for one that isn't saved yet, such as while it is being made. */
export function TemplatePreview({ id, template }: { id: TemplateId; template?: Template }) {
  const key = template ? JSON.stringify(template) : "";
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const book = useMemo(() => sample(id, template), [id, key]);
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
