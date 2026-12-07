// Each template drawn as the cover it makes, for choosing between them.
import { type Category, type TemplateId, SAMPLE_PHOTOS, TEMPLATES, editPage, emptyBook, setSlot } from "./model";

export const SAMPLES = new Map(SAMPLE_PHOTOS.map((p) => [p.id, p]));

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

export const COVERS = Object.fromEntries(
  (Object.keys(TEMPLATES) as TemplateId[]).map((id) => {
    const [title, photo] = EXAMPLE[TEMPLATES[id].categories[0]];
    return [id, editPage({ ...emptyBook(title, id), kicker: TEMPLATES[id].categories[0] }, 0, [1], (p) => setSlot(p, 0, photo))];
  }),
) as Record<TemplateId, ReturnType<typeof emptyBook>>;
