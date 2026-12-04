// Library rules that need the database and storage together.
import "server-only";
import { ACCEPTED, MAX_IMAGE_BYTES, MAX_THUMB_BYTES, MAX_VIDEO_BYTES, QUOTA_BYTES, type Photo } from "@/lib/library";
import { UserError, storageReady } from "./config";
import { forgetPhotos } from "./cards";
import { currentUser, data, type PhotoRecord } from "./data";
import { storageNearlyFull } from "./mail/templates";
import { notify } from "./shop/notify";
import { removeFiles, storedSize, uploadUrl } from "./storage";

const STALE_MS = 24 * 3600 * 1000;

const publicPhoto = ({ id, kind, contentType, bytes, fileName, takenAt, hasThumb }: PhotoRecord): Photo =>
  ({ id, kind, contentType, bytes, fileName, takenAt, hasThumb });

/** Saved photos (newest first), albums and space used. */
export async function library(ownerId: string) {
  const [records, albums] = await Promise.all([data().photoRecords(ownerId), data().albums(ownerId)]);
  const photos = records.filter((p) => p.ready).sort((a, b) => b.takenAt.localeCompare(a.takenAt)).map(publicPhoto);
  return { photos, albums, used: photos.reduce((sum, p) => sum + p.bytes, 0) };
}

export function findPhoto(ownerId: string, id: string) {
  return data().photoRecord(ownerId, id);
}

export type UploadRequest = { name: string; contentType: string; bytes: number; takenAt: string; fingerprint: string; thumbBytes: number };

export type UploadTicket =
  | { duplicate: true; id: string }
  | { duplicate: false; id: string; url: string; thumbUrl: string | null; contentType: string };

export async function startUpload(ownerId: string, input: UploadRequest): Promise<UploadTicket> {
  if (!storageReady) throw new UserError("Photo storage isn’t set up on this site yet.", 503);
  const { contentType, bytes, thumbBytes } = input;
  const kind = ACCEPTED[contentType];
  if (!kind) throw new UserError("We can’t read that format. Use JPG, PNG, HEIC, MP4 or MOV.", 415);
  if (!Number.isSafeInteger(bytes) || bytes <= 0) throw new UserError("That file is empty or damaged.");
  if (bytes > (kind === "image" ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES)) {
    throw new UserError(kind === "image" ? "Photos must be under 50 MB." : "Videos must be under 1 GB.", 413);
  }
  const fingerprint = String(input.fingerprint ?? "").slice(0, 500);
  if (!fingerprint) throw new UserError("That file is empty or damaged.");

  let records = await data().photoRecords(ownerId);

  // Clear out uploads that were abandoned, so they stop counting against the person's space.
  const stale = records.filter((p) => !p.ready && Date.now() - Date.parse(p.createdAt) > STALE_MS);
  if (stale.length) {
    for (const p of stale) await removeFiles(ownerId, p.id);
    await data().removePhotos(ownerId, stale.map((p) => p.id));
    records = records.filter((p) => !stale.includes(p));
  }

  const existing = records.find((p) => p.fingerprint === fingerprint);
  if (existing?.ready) return { duplicate: true, id: existing.id };

  let id = existing?.id;
  if (!id) {
    const used = records.reduce((sum, p) => sum + p.bytes, 0);
    if (used + bytes > QUOTA_BYTES) throw new UserError("Your library is full.", 413);
    const takenAt = Number.isNaN(Date.parse(input.takenAt)) ? new Date() : new Date(input.takenAt);
    id = (await data().addPhoto(ownerId, {
      kind, contentType, bytes, fingerprint,
      fileName: String(input.name ?? "").slice(0, 200) || "Untitled",
      takenAt: takenAt.toISOString(),
    })).id;
  }

  const wantsThumb = Number.isSafeInteger(thumbBytes) && thumbBytes > 0 && thumbBytes <= MAX_THUMB_BYTES;
  return {
    duplicate: false,
    id,
    contentType,
    url: await uploadUrl(ownerId, id, "original", contentType, bytes),
    thumbUrl: wantsThumb ? await uploadUrl(ownerId, id, "thumb", "image/jpeg", thumbBytes) : null,
  };
}

/** Mark a photo saved only after the file is really in storage at the size that was promised. */
export async function finishUpload(ownerId: string, id: string) {
  const photo = await findPhoto(ownerId, id);
  if (!photo) throw new UserError("That upload has expired. Add the photo again.", 404);
  if (photo.ready) return;
  const size = await storedSize(ownerId, id, "original");
  if (size === null || size !== photo.bytes) throw new UserError("The file didn’t arrive in full. Try again.", 409);
  const thumb = await storedSize(ownerId, id, "thumb");
  await data().finishPhoto(ownerId, id, { bytes: size, hasThumb: thumb !== null && thumb <= MAX_THUMB_BYTES });
  await warnWhenNearlyFull(ownerId, size).catch((error) => console.error("[ncheta]", error));
}

/** Once, as this file takes the library past 80% of its space. */
async function warnWhenNearlyFull(ownerId: string, added: number) {
  const used = (await data().photoRecords(ownerId)).filter((p) => p.ready).reduce((sum, p) => sum + p.bytes, 0);
  const mark = QUOTA_BYTES * 0.8;
  if (used < mark || used - added >= mark) return;
  // The person uploading may be a guest of a shared album, who mustn't be sent the owner's notice.
  const user = await currentUser();
  await notify(ownerId, "Storage", "You’ve used 80% of your free storage.", "/account", user?.id === ownerId ? user.email : null,
    () => storageNearlyFull(used, QUOTA_BYTES));
}

export async function deletePhotos(ownerId: string, ids: string[]) {
  const owned = (await data().photoRecords(ownerId)).filter((p) => ids.includes(p.id));
  // Files first: if that fails the record stays, and deleting can be tried again.
  for (const p of owned) await removeFiles(ownerId, p.id);
  if (!owned.length) return;
  await data().removePhotos(ownerId, owned.map((p) => p.id));
  // Cards leave out photos that are gone, so failing to tidy them isn't failing to delete.
  await forgetPhotos(ownerId, owned.map((p) => p.id)).catch((error) => console.error("[ncheta]", error));
}
