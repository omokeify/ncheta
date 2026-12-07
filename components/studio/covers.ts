// Each template drawn as the cover it makes, for choosing between them.
import { type Category, type TemplateId, SAMPLE_PHOTOS, autoFill, emptyBook, templateById } from "./model";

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

const made = new WeakMap<object, ReturnType<typeof emptyBook>>();

/** The cover a template makes, drawn with stand-in photos. */
export function coverOf(id: TemplateId) {
  const t = templateById(id);
  let book = made.get(t);
  if (!book) {
    const [title, photo] = EXAMPLE[t.categories[0]];
    book = autoFill({ ...emptyBook(title, id), kicker: t.categories[0], photoIds: [photo] });
    made.set(t, book);
  }
  return book;
}
