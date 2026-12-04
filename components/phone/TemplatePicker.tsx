"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Scaled } from "./Scaled";
import { useDraft } from "./draft";
import { StepHeader, Svg } from "./parts";
import { useOfferedTemplates } from "@/components/studio/templates-off";
import { PAGE_H, PAGE_W, SinglePage } from "@/components/studio/PageView";
import { CATEGORIES, SAMPLE_PHOTOS, TEMPLATES, emptyBook, setSlot, editPage, type Category, type TemplateId } from "@/components/studio/model";

const SAMPLES = new Map(SAMPLE_PHOTOS.map((p) => [p.id, p]));

/** What each kind of cover shows before there are photos of one's own. */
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

const IDS = Object.keys(TEMPLATES) as TemplateId[];

/** Each template drawn as the cover it makes. */
const COVERS = Object.fromEntries(
  IDS.map((id) => {
    const [title, photo] = EXAMPLE[TEMPLATES[id].categories[0]];
    return [id, editPage({ ...emptyBook(title, id), kicker: TEMPLATES[id].categories[0] }, 0, [1], (p) => setSlot(p, 0, photo))];
  }),
) as Record<TemplateId, ReturnType<typeof emptyBook>>;

export function TemplatePicker() {
  const router = useRouter();
  const [draft, change] = useDraft();
  const [category, setCategory] = useState<Category | "All">("All");
  const offered = useOfferedTemplates();
  // A draft may hold a template that has since been switched off.
  const chosen = draft?.template && offered.includes(draft.template) ? draft.template : offered[0];
  const shown = offered.filter((id) => category === "All" || TEMPLATES[id].categories.includes(category));

  return (
    <div className="ph" data-live>
      <StepHeader back="/library" title="Create a book" step={1} name="Template" />
      <div className="ph-chips" role="group" aria-label="Occasion">
        {(["All", ...CATEGORIES] as const).map((name) => (
          <button key={name} type="button" className={category === name ? "chip on" : "chip"} aria-pressed={category === name} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>
      <ul className="ph-templates">
        {shown.map((id) => (
          <li key={id}>
            <button type="button" aria-pressed={chosen === id} onClick={() => change({ template: id })}>
              <Scaled width={PAGE_W} height={PAGE_H} className="ph-cover">
                <SinglePage index={0} side={1} book={COVERS[id]} photos={SAMPLES} />
              </Scaled>
              {chosen === id ? (
                <span className="ph-tick">
                  <Svg name="check" size={14} />
                </span>
              ) : null}
              <b>{TEMPLATES[id].name}</b>
            </button>
          </li>
        ))}
      </ul>
      <div className="ph-foot">
        <button
          type="button"
          className="cta"
          onClick={() => {
            change({ template: chosen });
            router.push("/create/photos");
          }}
        >
          Use {TEMPLATES[chosen].name}
        </button>
      </div>
    </div>
  );
}
