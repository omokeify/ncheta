// Book templates the team makes in the console. Each book made from one keeps its own copy of the look,
// so changing or deleting a template never changes a book that exists.
import "server-only";
import { randomUUID } from "node:crypto";
import { FONTS, PATTERNS } from "@/components/studio/assets";
import { CATEGORIES, COVER_STYLES, LAYOUTS, type Template } from "@/components/studio/model";
import { UserError } from "../config";
import { getFile, putFile } from "../storage";
import { store } from "./store";

export type TeamTemplate = { id: string; template: Template; on: boolean; by: string; at: string };

export const ART_OWNER = "template-art";
const ART = /^\/api\/template-art\/([0-9a-f-]{36})$/;
export const artId = (src: string) => ART.exec(src)?.[1] ?? null;
export const MAX_ART_BYTES = 4_000_000;

const colour = (v: unknown, what: string) => {
  if (typeof v !== "string" || !/^#[0-9a-f]{6}$/i.test(v)) throw new UserError(`${what}: choose a colour.`);
  return v.toUpperCase();
};
const number = (v: unknown, min: number, max: number) => Math.round(Math.min(max, Math.max(min, Number(v) || 0)));
const art = (v: unknown, what: string) => {
  if (typeof v !== "string" || !ART.test(v)) throw new UserError(`${what}: upload the picture again.`);
  return v;
};

/** The one place a template from the browser is checked. Anything it doesn't know is dropped. */
export function cleanTemplate(input: unknown): Template {
  const t = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const name = String(t.name ?? "").trim().slice(0, 40);
  if (name.length < 2) throw new UserError("Give the template a name.");
  const categories = CATEGORIES.filter((c) => Array.isArray(t.categories) && t.categories.includes(c)).slice(0, 3);
  if (!categories.length) throw new UserError("Choose at least one occasion.");
  const style = COVER_STYLES.find((c) => c.id === t.style)?.id;
  if (!style || typeof t.font !== "string" || !Object.hasOwn(FONTS, t.font)) throw new UserError("Choose a cover shape and a font.");
  const rhythm = (Array.isArray(t.rhythm) ? t.rhythm : []).filter((id): id is keyof typeof LAYOUTS => typeof id === "string" && id !== "blank" && Object.hasOwn(LAYOUTS, id)).slice(0, 8);
  if (!rhythm.length) throw new UserError("Choose at least one page layout.");
  const pattern = (v: unknown) => (typeof v === "string" && Object.hasOwn(PATTERNS, v) ? (v as keyof typeof PATTERNS) : undefined);
  const out: Template = {
    name,
    categories,
    cover: colour(t.cover, "Cover colour"),
    arch: colour(t.arch, "Shape colour"),
    page: colour(t.page, "Page colour"),
    style,
    font: t.font as Template["font"],
    rhythm,
    coverPattern: pattern(t.coverPattern),
    pagePattern: pattern(t.pagePattern),
  };
  const a = (typeof t.art === "object" && t.art !== null ? t.art : null) as Record<string, unknown> | null;
  if (a) {
    const photo = (typeof a.photo === "object" && a.photo !== null ? a.photo : null) as Record<string, unknown> | null;
    const move = (v: unknown) => (typeof v === "object" && v !== null ? { x: number((v as Record<string, unknown>).x, -300, 300), y: number((v as Record<string, unknown>).y, -300, 300) } : undefined);
    const pages = (Array.isArray(a.pages) ? a.pages : []).slice(0, 4).map((p) => art(p, "Page picture"));
    const made = {
      cover: a.cover ? art(a.cover, "Cover picture") : undefined,
      pages: pages.length ? pages : undefined,
      photo: photo
        ? { x: number(photo.x, 0, 380), y: number(photo.y, 0, 280), w: number(photo.w, 20, 400), h: number(photo.h, 20, 300), round: photo.round === "arch" || photo.round === "oval" || photo.round === "rounded" ? (photo.round as "arch" | "oval" | "rounded") : undefined }
        : undefined,
      title: move(a.title),
      kicker: move(a.kicker),
      ink: a.ink ? colour(a.ink, "Cover words") : undefined,
    };
    if (Object.values(made).some((v) => v !== undefined)) out.art = made;
  }
  return JSON.parse(JSON.stringify(out));
}

export const listTeamTemplates = async () => (await store().list<TeamTemplate>("templates")).sort((a, b) => a.at.localeCompare(b.at));

/** The templates customers can choose, by id. */
export async function teamTemplates(): Promise<Record<string, Template>> {
  return Object.fromEntries((await listTeamTemplates()).filter((t) => t.on).map((t) => [t.id, t.template]));
}

export async function saveTeamTemplate(id: string | null, template: Template, by: string) {
  const key = id ?? `team-${randomUUID().slice(0, 8)}`;
  if (id && !(await store().get("templates", id))) throw new UserError("That template no longer exists.", 404);
  await store().update<TeamTemplate>("templates", key, (old) => ({ id: key, template, on: old?.on ?? false, by: old?.by ?? by, at: old?.at ?? new Date().toISOString() }));
  return key;
}

export async function switchTeamTemplate(id: string, on: boolean) {
  const found = await store().update<TeamTemplate>("templates", id, (old) => (old ? { ...old, on } : null));
  if (!found) throw new UserError("That template doesn’t exist.", 404);
  return found;
}

/** Pictures stay: books made from the template still draw them. */
export const removeTeamTemplate = (id: string) => store().remove("templates", id);

/* ---------- Artwork files ---------- */

/** What kind of picture the bytes are, by their first bytes rather than by what the sender says. */
export function pictureType(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  return null;
}

export async function saveArt(bytes: Uint8Array) {
  const type = pictureType(bytes);
  if (!type) throw new UserError("Use a JPEG or PNG picture.");
  if (bytes.length > MAX_ART_BYTES) throw new UserError("That picture is too large.", 413);
  const id = randomUUID();
  await putFile(ART_OWNER, id, bytes, type);
  return `/api/template-art/${id}`;
}

export const readArt = (id: string) => getFile(ART_OWNER, id);
