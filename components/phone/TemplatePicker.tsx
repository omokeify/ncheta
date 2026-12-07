"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Scaled } from "./Scaled";
import { useDraft } from "./draft";
import { StepHeader, Svg } from "./parts";
import { useOfferedTemplates } from "@/components/studio/templates-context";
import { PAGE_H, PAGE_W, SinglePage } from "@/components/studio/PageView";
import { coverOf, SAMPLES } from "@/components/studio/covers";
import { templateById, CATEGORIES, type Category } from "@/components/studio/model";

export function TemplatePicker() {
  const router = useRouter();
  const [draft, change] = useDraft();
  const [category, setCategory] = useState<Category | "All">("All");
  const offered = useOfferedTemplates();
  // A draft may hold a template that has since been switched off.
  const chosen = draft?.template && offered.includes(draft.template) ? draft.template : offered[0];
  const shown = offered.filter((id) => category === "All" || templateById(id).categories.includes(category));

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
                <SinglePage index={0} side={1} book={coverOf(id)} photos={SAMPLES} />
              </Scaled>
              {chosen === id ? (
                <span className="ph-tick">
                  <Svg name="check" size={14} />
                </span>
              ) : null}
              <b>{templateById(id).name}</b>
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
          Use {templateById(chosen).name}
        </button>
      </div>
    </div>
  );
}
