// Memory Cards. Every function that changes a card takes its owner and checks it.
import "server-only";
import { randomBytes } from "node:crypto";
import { LIMITS, MAX_COPY_BYTES, MAX_VOICE_BYTES, TEXT, VOICE_TYPES, cardMedia, isTemplate, templateOf, type Card, type CardWords, type Media, type Slide } from "@/lib/cards";
import { mediaUrl } from "@/lib/library";
import { UserError } from "./config";
import { data, type PhotoRecord } from "./data";
import { putFile, removeFiles, storedSize } from "./storage";
import { isBlocked } from "./shop/blocked";
import { store } from "./shop/store";

/** Where the clean copy of a photo on a card is kept, beside the owner's files. */
export const copyKey = (code: string, photoId: string) => `card-${code}-${photoId}`;

export async function myCards(ownerId: string) {
  return (await store().list<Card>("cards", ownerId)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

const stored = async (code: string) => (/^[\w-]{16}$/.test(code) ? store().get<Card>("cards", code) : null);

/** For anyone holding the link: nothing if the team has taken it down. */
export const cardByCode = async (code: string) => ((await isBlocked("card", code)) ? null : stored(code));

/** Null unless it is theirs. */
export async function myCard(ownerId: string, code: string) {
  const card = await stored(code);
  return card?.ownerId === ownerId ? card : null;
}

async function change(ownerId: string, code: string, edit: (card: Card) => Card) {
  if (!(await myCard(ownerId, code))) throw new UserError("That card couldn’t be found.", 404);
  const next = await store().update<Card>("cards", code, (card) => (card?.ownerId === ownerId ? { ...edit(card), updatedAt: new Date().toISOString() } : null));
  if (!next) throw new UserError("That card couldn’t be found.", 404);
  return next;
}

export async function createCard(ownerId: string, template: unknown, from: string) {
  if (!isTemplate(template)) throw new UserError("That template isn’t available.");
  if ((await myCards(ownerId)).length >= LIMITS.cards) throw new UserError(`You can have up to ${LIMITS.cards} cards. Delete one to start another.`);
  const code = randomBytes(12).toString("base64url");
  const now = new Date().toISOString();
  const card: Card = {
    code, ownerId, template,
    title: `${templateOf(template).name} card`,
    to: "", from: from.slice(0, TEXT.from), message: "", items: [], voice: null,
    on: true, createdAt: now, updatedAt: now,
  };
  await store().update<Card>("cards", code, () => card, ownerId);
  return code;
}

const line = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

const usable = (p: PhotoRecord) => p.ready && (p.kind === "video" ? p.bytes <= LIMITS.videoBytes : p.hasThumb || p.contentType === "image/jpeg" || p.contentType === "image/png");

/** The owner's photos and videos that can go on a card, newest first. */
export async function cardLibrary(ownerId: string): Promise<Media[]> {
  const records = (await data().photoRecords(ownerId)).filter(usable).sort((a, b) => b.takenAt.localeCompare(a.takenAt));
  return records.map((p) => ({
    id: p.id,
    kind: p.kind,
    name: p.fileName,
    bytes: p.bytes,
    thumb: p.hasThumb ? mediaUrl(p, "thumb") : p.kind === "image" ? mediaUrl(p) : null,
  }));
}

export async function saveCard(ownerId: string, code: string, input: CardWords) {
  const records = new Map((await data().photoRecords(ownerId)).filter(usable).map((p) => [p.id, p]));
  const seen = new Set<string>();
  const items = (Array.isArray(input?.items) ? input.items : []).flatMap((item) => {
    const id = String(item?.id ?? "");
    if (!records.has(id) || seen.has(id)) return [];
    seen.add(id);
    return [{ id, caption: line(item.caption, TEXT.caption) }];
  });
  const videos = items.filter((i) => records.get(i.id)!.kind === "video").length;
  if (videos > LIMITS.videos) throw new UserError(`A card can have ${LIMITS.videos} videos.`);
  if (items.length - videos > LIMITS.photos) throw new UserError(`A card can have ${LIMITS.photos} photos.`);

  let before: Card["items"] = [];
  await change(ownerId, code, (card) => {
    before = card.items;
    return {
      ...card,
      title: line(input.title, TEXT.title).trim() || `${templateOf(card.template).name} card`,
      to: line(input.to, TEXT.to),
      from: line(input.from, TEXT.from),
      message: line(input.message, TEXT.message),
      items,
    };
  });
  for (const gone of before.filter((i) => !seen.has(i.id))) await removeFiles(ownerId, copyKey(code, gone.id));
}

export async function setCardOn(ownerId: string, code: string, on: boolean) {
  await change(ownerId, code, (card) => ({ ...card, on }));
}

export async function deleteCard(ownerId: string, code: string) {
  const card = await myCard(ownerId, code);
  if (!card) return;
  // The link stops first; the files only the card used go with it.
  await store().remove("cards", code);
  for (const item of card.items) await removeFiles(ownerId, copyKey(code, item.id));
  if (card.voice) await removeFiles(ownerId, card.voice.key);
}

/** For closing an account: every card they made, with its photo copies and voice note. */
export async function deleteAllCards(ownerId: string) {
  for (const card of await myCards(ownerId)) await deleteCard(ownerId, card.code);
}

/** A deleted photo comes off every card, along with the card's copy of it. */
export async function forgetPhotos(ownerId: string, ids: string[]) {
  for (const card of await myCards(ownerId)) {
    const gone = card.items.filter((i) => ids.includes(i.id));
    if (!gone.length) continue;
    for (const item of gone) await removeFiles(ownerId, copyKey(card.code, item.id));
    await change(ownerId, card.code, (c) => ({ ...c, items: c.items.filter((i) => !ids.includes(i.id)) }));
  }
}

/** Photos on this card that don't have their copy yet. */
export async function missingCopies(card: Card, library: Media[]) {
  const images = card.items.filter((i) => library.find((m) => m.id === i.id)?.kind === "image");
  const sizes = await Promise.all(images.map((i) => storedSize(card.ownerId, copyKey(card.code, i.id), "original")));
  return images.filter((_, n) => sizes[n] === null).map((i) => i.id);
}

/** A copy of one photo, redrawn by the owner's browser: smaller, and without where it was taken. */
export async function saveCopy(ownerId: string, code: string, photoId: string, bytes: Uint8Array) {
  const card = await myCard(ownerId, code);
  if (!card?.items.some((i) => i.id === photoId)) throw new UserError("That photo isn’t on this card.", 404);
  if (bytes.length > MAX_COPY_BYTES || bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new UserError("That copy couldn’t be saved.");
  await putFile(ownerId, copyKey(code, photoId), bytes, "image/jpeg");
}

export async function saveVoice(ownerId: string, code: string, bytes: Uint8Array, contentType: string, seconds: number) {
  const type = contentType.split(";")[0].trim().toLowerCase();
  if (!VOICE_TYPES.includes(type)) throw new UserError("This phone records sound in a format we can’t save.", 415);
  if (!bytes.length || bytes.length > MAX_VOICE_BYTES) throw new UserError("That recording is too long to save.", 413);
  const card = await myCard(ownerId, code);
  if (!card) throw new UserError("That card couldn’t be found.", 404);
  // A new name each time, so nothing plays an old recording from its cache.
  const key = `voice-${code}-${randomBytes(6).toString("base64url")}`;
  await putFile(ownerId, key, bytes, type);
  const voice = { key, type, seconds: Math.min(LIMITS.voiceSeconds, Math.max(1, Math.round(seconds) || 1)) };
  let old = card.voice;
  await change(ownerId, code, (c) => ((old = c.voice), { ...c, voice }));
  if (old) await removeFiles(ownerId, old.key);
  return voice;
}

export async function removeVoice(ownerId: string, code: string) {
  let old: Card["voice"] = null;
  await change(ownerId, code, (c) => ((old = c.voice), { ...c, voice: null }));
  if (old) await removeFiles(ownerId, (old as NonNullable<Card["voice"]>).key);
}

/** The card's photos and videos in order, leaving out any since deleted from the library. */
export async function slides(card: Card): Promise<Slide[]> {
  const records = new Map((await data().photoRecords(card.ownerId)).filter(usable).map((p) => [p.id, p]));
  return card.items.flatMap((item) => {
    const record = records.get(item.id);
    if (!record) return [];
    return [{
      id: item.id,
      kind: record.kind,
      src: cardMedia(card.code, item.id),
      poster: record.kind === "video" && record.hasThumb ? cardMedia(card.code, item.id, true) : undefined,
      caption: item.caption,
    }];
  });
}
