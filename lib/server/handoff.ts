// "Add from phone": a link, good for a few minutes, that sends photos from a phone into the
// library of the person who made it, without logging in on the phone.
import "server-only";
import { randomBytes } from "node:crypto";
import { PHONE_LIMIT, PHONE_MINUTES } from "@/lib/events";
import { UserError } from "./config";
import { isCode, type Box, type Opener } from "./drop";
import { store } from "./shop/store";

export type Handoff = Box & { expires: number };

export async function createHandoff(ownerId: string) {
  // Old links are cleared as new ones are made.
  for (const old of await store().list<Handoff>("handoffs", ownerId)) {
    if (old.expires < Date.now()) await store().remove("handoffs", old.code);
  }
  const handoff: Handoff = { code: randomBytes(12).toString("base64url"), ownerId, albumId: null, uploads: [], expires: Date.now() + PHONE_MINUTES * 60_000 };
  await store().update<Handoff>("handoffs", handoff.code, () => handoff, ownerId);
  return handoff;
}

export async function liveHandoff(code: string) {
  const found = isCode(code) ? await store().get<Handoff>("handoffs", code) : null;
  return found && found.expires > Date.now() ? found : null;
}

/** The photos that have arrived through this link, for the person who made it. */
export async function arrivedBy(ownerId: string, code: string) {
  const found = await liveHandoff(code);
  return found?.ownerId === ownerId ? found.uploads.filter((u) => u.done).map((u) => u.photoId) : [];
}

export const openHandoff: Opener = async (code) => {
  const box = await liveHandoff(code);
  if (!box) throw new UserError("This code has expired. Make a new one on your computer.", 404);
  return { box, limitEach: PHONE_LIMIT, limitAll: PHONE_LIMIT, state: "shown" };
};
