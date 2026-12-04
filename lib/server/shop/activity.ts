// Who did what in the team console. Written after the thing has happened; never shown to customers.
import "server-only";
import { randomUUID } from "node:crypto";
import { store } from "./store";

export type Activity = { at: string; by: string; what: string; href: string };

/** A log that can't be written must not undo or hide what was just done. */
export async function log(by: string, what: string, href = "") {
  await store()
    .update<Activity>("activity", randomUUID(), () => ({ at: new Date().toISOString(), by, what, href }))
    .catch((error) => console.error("[ncheta] activity not recorded:", error));
}

export const activity = async () => (await store().list<Activity>("activity")).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 300);
