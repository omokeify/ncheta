// Photos sent into someone's library by a visitor who is not logged in: guests at an event, or the
// owner's own phone. The visitor holds a secret link; what they send counts against the owner's space.
import "server-only";
import { cookies } from "next/headers";
import { DROP_MAX_BYTES, DROP_TYPES, GUEST_ID, GUEST_NAME, dropBase, type PhotoState } from "@/lib/events";
import { UserError } from "./config";
import { data } from "./data";
import { patiently, takeAddressTurn, takeLinkTurn } from "./drop-limit";
import { deletePhotos, finishUpload, startUpload, type UploadRequest } from "./library";
import { store } from "./shop/store";

export type Entry = { photoId: string; by: string; name: string; done: boolean; state: PhotoState };
export type Box = { code: string; ownerId: string; albumId: string | null; uploads: Entry[] };

export type DropKind = "e" | "p";
const COLLECTION = { e: "events", p: "handoffs" } as const;

/** What the link of this kind allows right now; throws if it has closed. */
export type Rules<B extends Box> = { box: B; limitEach: number; limitAll: number; state: PhotoState; arrived?: (entry: Entry) => Promise<void> };
export type Opener = (code: string) => Promise<Rules<Box>>;

export const isCode = (code: string) => /^[\w-]{16}$/.test(code);

/** Who the visitor says they are. The id is a long random string only their browser knows. */
export async function visitor() {
  const jar = await cookies();
  const id = jar.get(GUEST_ID)?.value ?? "";
  if (!/^[\w-]{20,64}$/.test(id)) throw new UserError("Reload the page and try again.", 400);
  let name = "";
  try {
    name = decodeURIComponent(jar.get(GUEST_NAME)?.value ?? "").trim().slice(0, 40);
  } catch {
    // A damaged cookie only means no name.
  }
  return { id, name };
}

async function change(kind: DropKind, code: string, edit: (uploads: Entry[]) => Entry[]) {
  const next = await patiently(() => store().update<Box>(COLLECTION[kind], code, (b) => (b ? { ...b, uploads: edit(b.uploads) } : null)));
  if (!next) throw new UserError("This link has closed.", 404);
}

/** Only the visitor who started an upload may continue or cancel it. */
export async function theirs(open: Opener, code: string, photoId: string) {
  const rules = await open(code);
  const who = await visitor();
  const entry = rules.box.uploads.find((u) => u.photoId === photoId && u.by === who.id);
  if (!entry) throw new UserError("That upload has expired. Add the photo again.", 404);
  return { ...rules, entry };
}

export async function startDrop(kind: DropKind, open: Opener, code: string, input: UploadRequest) {
  // Before anything is looked up, so guessing at links is limited too.
  await takeAddressTurn();
  const { box, limitEach, limitAll, state } = await open(code);
  const who = await visitor();
  if (!DROP_TYPES.includes(input?.contentType)) throw new UserError("Only photos can be added here.", 415);
  if (input.bytes > DROP_MAX_BYTES) throw new UserError("Photos must be under 25 MB.", 413);
  const mine = box.uploads.filter((u) => u.by === who.id).length;
  if (mine >= limitEach || box.uploads.length >= limitAll) throw new UserError("No more photos can be added with this link.", 413);
  await takeLinkTurn(code);

  // Marked as this visitor's, so it can never be matched with one of the owner's own files.
  const ticket = await startUpload(box.ownerId, { ...input, fingerprint: `guest:${who.id}:${String(input.fingerprint ?? "")}` }).catch((error) => {
    if (error instanceof UserError && error.status === 413) throw new UserError("The album’s owner has run out of space.", 413);
    throw error;
  });
  if (ticket.duplicate) return ticket;
  await change(kind, code, (all) => [...all.filter((u) => u.photoId !== ticket.id), { photoId: ticket.id, by: who.id, name: who.name, done: false, state }]);
  // The development upload address checks for the owner's log-in, so send visitors to their own.
  const local = (url: string) => url.replace(/^\/api\/uploads\//, `${dropBase(kind, code)}/`);
  return { ...ticket, url: local(ticket.url), thumbUrl: ticket.thumbUrl && local(ticket.thumbUrl) };
}

export async function finishDrop(kind: DropKind, open: Opener, code: string, photoId: string) {
  const { box, entry, arrived } = await theirs(open, code, photoId);
  if (entry.done) return;
  await finishUpload(box.ownerId, photoId);
  if (box.albumId) await data().addToAlbum(box.ownerId, box.albumId, [photoId]);
  await change(kind, code, (all) => all.map((u) => (u.photoId === photoId ? { ...u, done: true } : u)));
  await arrived?.(entry).catch((error) => console.error("[ncheta]", error));
}

/** Give up on an upload that never finished. A photo that arrived is the owner's to delete. */
export async function cancelDrop(kind: DropKind, open: Opener, code: string, photoId: string) {
  const { box, entry } = await theirs(open, code, photoId);
  if (entry.done) return;
  await deletePhotos(box.ownerId, [photoId]);
  await change(kind, code, (all) => all.filter((u) => u.photoId !== photoId));
}
