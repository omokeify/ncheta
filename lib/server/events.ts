// Event albums: guests scan a QR code and add photos with no account.
// Every function that changes an event takes its host and checks them.
import "server-only";
import { randomBytes } from "node:crypto";
import { EVENT_LIMIT, GUEST_LIMIT, type PhotoState } from "@/lib/events";
import { UserError } from "./config";
import { data } from "./data";
import { isCode, type Box, type Opener } from "./drop";
import { isBlocked } from "./shop/blocked";
import { tally } from "./shop/notify";
import { store } from "./shop/store";

export type EventAlbum = Box & {
  albumId: string;
  name: string;
  /** yyyy-mm-dd */
  date: string;
  city: string;
  /** Whether guests see the photos, or only add them. */
  guestsSee: boolean;
  approve: boolean;
  open: boolean;
  createdAt: string;
};

const MAX_EVENTS = 20;

const stored = async (code: string) => (isCode(code) ? store().get<EventAlbum>("events", code) : null);

/** For anyone holding the link: nothing if the team has taken it down. */
export const eventByCode = async (code: string) => ((await isBlocked("event", code)) ? null : stored(code));

export const myEvents = async (ownerId: string) =>
  (await store().list<EventAlbum>("events", ownerId)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export async function myEvent(ownerId: string, code: string) {
  const event = await stored(code);
  return event?.ownerId === ownerId ? event : null;
}

type NewEvent = { name: string; date: string; city: string; guestsSee: boolean; approve: boolean };

export async function createEvent(ownerId: string, input: NewEvent) {
  const name = input.name.trim().slice(0, 60);
  const city = input.city.trim().slice(0, 40);
  if (!name) throw new UserError("Name your event.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || Number.isNaN(Date.parse(input.date))) throw new UserError("Choose the date.");
  if ((await myEvents(ownerId)).length >= MAX_EVENTS) throw new UserError(`You can have up to ${MAX_EVENTS} events. Delete one to make another.`);
  const albumId = await data().createAlbum(ownerId, name);
  const event: EventAlbum = {
    code: randomBytes(12).toString("base64url"), ownerId, albumId, name, date: input.date, city,
    guestsSee: input.guestsSee,
    // Nothing to approve if guests never see the album.
    approve: input.guestsSee && input.approve,
    open: true, uploads: [], createdAt: new Date().toISOString(),
  };
  await store().update<EventAlbum>("events", event.code, () => event, ownerId);
  return event.code;
}

async function change(ownerId: string, code: string, edit: (event: EventAlbum) => EventAlbum) {
  if (!(await myEvent(ownerId, code))) throw new UserError("That event couldn’t be found.", 404);
  await store().update<EventAlbum>("events", code, (e) => (e ? edit(e) : null));
}

export const setOpen = (ownerId: string, code: string, open: boolean) => change(ownerId, code, (e) => ({ ...e, open }));

/** `photoId` of null means every photo still waiting. */
export const decide = (ownerId: string, code: string, photoId: string | null, state: PhotoState) =>
  change(ownerId, code, (e) => ({
    ...e,
    uploads: e.uploads.map((u) => ((photoId ? u.photoId === photoId : u.state === "pending") ? { ...u, state } : u)),
  }));

/** The link stops working. The photos and their album stay. */
export async function removeEvent(ownerId: string, code: string) {
  if (!(await myEvent(ownerId, code))) return;
  await store().remove("events", code);
}

/** The event's photos that still exist, newest first, with what the guests may see of each. */
export async function eventPhotos(event: EventAlbum) {
  const album = (await data().albums(event.ownerId)).find((a) => a.id === event.albumId);
  if (!album) return [];
  const inAlbum = new Set(album.photoIds);
  const entries = new Map(event.uploads.map((u) => [u.photoId, u]));
  return (await data().photoRecords(event.ownerId))
    .filter((p) => p.ready && p.hasThumb && inAlbum.has(p.id))
    .sort((a, b) => b.takenAt.localeCompare(a.takenAt))
    .map((p) => ({ id: p.id, by: entries.get(p.id)?.name ?? "", state: entries.get(p.id)?.state ?? ("shown" as PhotoState) }));
}

/** What the guests' uploads are allowed to do. */
export const openEvent: Opener = async (code) => {
  const event = await eventByCode(code);
  if (!event?.open || !(await data().albums(event.ownerId)).some((a) => a.id === event.albumId)) {
    throw new UserError("This event isn’t taking photos any more.", 404);
  }
  return {
    box: event,
    limitEach: GUEST_LIMIT,
    limitAll: EVENT_LIMIT,
    state: event.approve ? "pending" : "shown",
    // One line per guest per day, however many photos arrive.
    arrived: async (entry) => {
      const who = entry.name || "A guest";
      await tally(event.ownerId, `event-${code}-${entry.by}-${new Date().toISOString().slice(0, 10)}`, 1,
        (total) => ({ title: "Event", text: `${who} added ${total} ${total === 1 ? "photo" : "photos"} to “${event.name}”.` }),
        `/events/host?e=${code}`);
    },
  };
};

export async function removeEvents(ownerId: string) {
  for (const event of await myEvents(ownerId)) await store().remove("events", event.code);
}
