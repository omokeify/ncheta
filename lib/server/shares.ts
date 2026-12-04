// Shared albums. A link opens one album; guests who log in can be allowed to add photos to it.
// What a guest adds is saved in the owner's library, so it can go into the owner's books.
// Every function that changes a share takes the person doing it and checks them.
import "server-only";
import { randomBytes } from "node:crypto";
import type { User } from "@/lib/library";
import { GUEST_LIMIT, GUEST_TYPES, type ShareMode } from "@/lib/shares";
import { UserError } from "./config";
import { data } from "./data";
import { deletePhotos, finishUpload, startUpload, type UploadRequest } from "./library";
import { isBlocked } from "./shop/blocked";
import { tally } from "./shop/notify";
import { store } from "./shop/store";

export type Member = { id: string; name: string; joinedAt: string };
export type Share = {
  code: string;
  ownerId: string;
  ownerName: string;
  albumId: string;
  mode: ShareMode;
  members: Member[];
  /** People the owner has removed. The link doesn't let them back in. */
  removed: string[];
  /** Who added which photo. `done` is false while it is still arriving. */
  added: { photoId: string; by: string; done: boolean }[];
};

const albumOf = async (ownerId: string, albumId: string) => (await data().albums(ownerId)).find((a) => a.id === albumId) ?? null;

const stored = async (code: string) => (/^[\w-]{16}$/.test(code) ? store().get<Share>("shares", code) : null);

/** For anyone holding the link: nothing if the team has taken it down. */
export const shareByCode = async (code: string) => ((await isBlocked("album", code)) ? null : stored(code));

/** The album's link, made the first time it is asked for. Null if it isn't their album. */
export async function shareFor(owner: User, albumId: string) {
  const album = await albumOf(owner.id, albumId);
  if (!album) return null;
  let share = (await store().list<Share>("shares", owner.id)).find((s) => s.albumId === albumId);
  if (!share) {
    const created: Share = {
      code: randomBytes(12).toString("base64url"), ownerId: owner.id, ownerName: owner.name || "A friend",
      albumId, mode: "add", members: [], removed: [], added: [],
    };
    await store().update<Share>("shares", created.code, () => created, owner.id);
    share = created;
  }
  return { share, album };
}

async function change(code: string, edit: (share: Share) => Share) {
  const next = await store().update<Share>("shares", code, (s) => (s ? edit(s) : null));
  if (!next) throw new UserError("That album is no longer shared.", 404);
  return next;
}

async function owned(ownerId: string, code: string) {
  const share = await stored(code);
  if (share?.ownerId !== ownerId) throw new UserError("That album is no longer shared.", 404);
  return share;
}

export async function setMode(ownerId: string, code: string, mode: ShareMode) {
  await owned(ownerId, code);
  await change(code, (s) => ({ ...s, mode }));
}

export async function removeMember(ownerId: string, code: string, memberId: string) {
  await owned(ownerId, code);
  await change(code, (s) => ({ ...s, members: s.members.filter((m) => m.id !== memberId), removed: [...new Set([...s.removed, memberId])] }));
}

/** The old link stops working. Photos already added stay in the album. */
export async function stopSharing(ownerId: string, code: string) {
  await owned(ownerId, code);
  await store().remove("shares", code);
}

/** What anyone holding the link sees. Small copies only, which carry no camera location data. */
export async function shared(code: string) {
  const share = await shareByCode(code);
  const album = share && (await albumOf(share.ownerId, share.albumId));
  if (!share || !album) return null;
  const inAlbum = new Set(album.photoIds);
  const photos = (await data().photoRecords(share.ownerId))
    .filter((p) => p.ready && p.hasThumb && inAlbum.has(p.id))
    .sort((a, b) => b.takenAt.localeCompare(a.takenAt));
  const adding = new Set(share.added.filter((a) => a.done).map((a) => a.by)).size;
  return { share, name: album.name, photos: photos.map((p) => ({ id: p.id, video: p.kind === "video" })), adding };
}

export const canAdd = (share: Share, userId: string) => share.mode === "add" && userId !== share.ownerId && !share.removed.includes(userId);

/** Called when someone who is logged in opens the link. */
export async function join(user: User, share: Share) {
  if (user.id === share.ownerId || share.removed.includes(user.id) || share.members.some((m) => m.id === user.id)) return;
  await change(share.code, (s) =>
    s.members.some((m) => m.id === user.id) || s.removed.includes(user.id)
      ? s
      : { ...s, members: [...s.members, { id: user.id, name: user.name || "Guest", joinedAt: new Date().toISOString() }] });
}

/* ---------- A guest's uploads ---------- */

async function forAdding(user: User, code: string) {
  const share = await shareByCode(code);
  if (!share || !(await albumOf(share.ownerId, share.albumId))) throw new UserError("That album is no longer shared.", 404);
  if (!canAdd(share, user.id)) throw new UserError("You can’t add photos to this album.", 403);
  return share;
}

/** Only the guest who started an upload may continue or cancel it. */
export async function theirs(user: User, code: string, photoId: string) {
  const share = await forAdding(user, code);
  const entry = share.added.find((a) => a.photoId === photoId && a.by === user.id);
  if (!entry) throw new UserError("That upload has expired. Add the photo again.", 404);
  return { share, entry };
}

export async function startGuestUpload(user: User, code: string, input: UploadRequest) {
  const share = await forAdding(user, code);
  if (!GUEST_TYPES.includes(input?.contentType)) throw new UserError("Only photos can be added to a shared album.", 415);
  if (share.added.filter((a) => a.by === user.id).length >= GUEST_LIMIT) throw new UserError(`You can add up to ${GUEST_LIMIT} photos to this album.`, 413);
  await join(user, share);
  // Marked as this guest's, so it can never be matched with one of the owner's own files.
  const ticket = await startUpload(share.ownerId, { ...input, fingerprint: `guest:${user.id}:${String(input.fingerprint ?? "")}` }).catch((error) => {
    if (error instanceof UserError && error.status === 413) throw new UserError(`${share.ownerName}’s library is full.`, 413);
    throw error;
  });
  if (ticket.duplicate) {
    await data().addToAlbum(share.ownerId, share.albumId, [ticket.id]);
    return ticket;
  }
  await change(code, (s) => ({ ...s, added: [...s.added.filter((a) => a.photoId !== ticket.id), { photoId: ticket.id, by: user.id, done: false }] }));
  // The development upload address checks for the owner's log-in, so send guests to their own.
  const local = (url: string) => url.replace(/^\/api\/uploads\//, `/api/albums/${code}/uploads/`);
  return { ...ticket, url: local(ticket.url), thumbUrl: ticket.thumbUrl && local(ticket.thumbUrl) };
}

export async function finishGuestUpload(user: User, code: string, photoId: string) {
  const { share, entry } = await theirs(user, code, photoId);
  if (entry.done) return;
  await finishUpload(share.ownerId, photoId);
  await data().addToAlbum(share.ownerId, share.albumId, [photoId]);
  await change(code, (s) => ({ ...s, added: s.added.map((a) => (a.photoId === photoId ? { ...a, done: true } : a)) }));
  const name = user.name || "A guest";
  const album = (await albumOf(share.ownerId, share.albumId))!.name;
  // One line per guest per day, however many photos arrive.
  const day = new Date().toISOString().slice(0, 10);
  await tally(share.ownerId, `album-${code}-${user.id}-${day}`, 1,
    (total) => ({ title: "Album", text: `${name} added ${total} ${total === 1 ? "photo" : "photos"} to “${album}”.` }),
    `/library/album?id=${share.albumId}`).catch((error) => console.error("[ncheta]", error));
}

/** Give up on an upload that never finished. A photo that arrived is the owner's to delete. */
export async function cancelGuestUpload(user: User, code: string, photoId: string) {
  const { share, entry } = await theirs(user, code, photoId);
  if (entry.done) return;
  await deletePhotos(share.ownerId, [photoId]);
  await change(code, (s) => ({ ...s, added: s.added.filter((a) => a.photoId !== photoId) }));
}

/** For closing an account: their own links go, and their name comes off other people's. */
export async function leaveAll(userId: string) {
  for (const s of await store().list<Share>("shares")) {
    if (s.ownerId === userId) await store().remove("shares", s.code);
    else if (s.members.some((m) => m.id === userId)) {
      await store().update<Share>("shares", s.code, (c) => c && { ...c, members: c.members.filter((m) => m.id !== userId) });
    }
  }
}
