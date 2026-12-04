// Everything people have shared by link, for the team to review. Callers must check the role first.
import "server-only";
import type { Card } from "@/lib/cards";
import type { EventAlbum } from "../events";
import type { Share } from "../shares";
import { UserError } from "../config";
import { LINK_KINDS, blocks, setBlock, type LinkKind } from "./blocked";
import { notify } from "./notify";
import type { Printed } from "./orders";
import { store } from "./store";

export type Shared = { kind: LinkKind; code: string; ownerId: string; title: string; detail: string; href: string; down: { by: string; reason: string } | null };

export async function sharedContent(): Promise<Shared[]> {
  const [albums, events, cards, books, down] = await Promise.all([
    store().list<Share>("shares"),
    store().list<EventAlbum>("events"),
    store().list<Card>("cards"),
    store().list<Printed>("books"),
    blocks(),
  ]);
  const all: Omit<Shared, "down">[] = [
    ...albums.map((a) => ({ kind: "album" as const, code: a.code, ownerId: a.ownerId, title: `Shared by ${a.ownerName}`, detail: `${a.members.length} joined · ${a.added.length} added by guests`, href: `/a/${a.code}` })),
    ...events.map((e) => ({ kind: "event" as const, code: e.code, ownerId: e.ownerId, title: e.name, detail: `${e.city || "—"} · ${e.date} · ${e.uploads.length} from guests`, href: `/e/${e.code}` })),
    ...cards.filter((c) => c.on || down.has(`card:${c.code}`)).map((c) => ({ kind: "card" as const, code: c.code, ownerId: c.ownerId, title: c.title, detail: `From ${c.from || "—"} · ${c.items.length} photos and videos`, href: `/c/${c.code}` })),
    ...books.filter((b) => b.open || down.has(`book:${b.code}`)).map((b) => ({ kind: "book" as const, code: b.code, ownerId: b.ownerId, title: b.versions.at(-1)?.title ?? b.code, detail: `${b.code} · pages open to anyone with the code`, href: `/book?code=${b.code}` })),
  ];
  return all.map((s) => ({ ...s, down: down.get(`${s.kind}:${s.code}`) ?? null }));
}

/** Takes a link down, or puts it back. The owner is told either way. */
export async function moderate(kind: LinkKind, code: string, on: boolean, by: string, reason: string) {
  const found = (await sharedContent()).find((s) => s.kind === kind && s.code === code);
  if (!found) throw new UserError("That link no longer exists.", 404);
  await setBlock({ kind, code, on, by, reason });
  const what = `Your ${LINK_KINDS[kind].toLowerCase()} link`;
  await notify(found.ownerId, on ? "Link taken down" : "Link restored",
    on ? `${what} “${found.title}” was taken down. ${reason}` : `${what} “${found.title}” is working again.`, "/notifications")
    .catch((error) => console.error("[ncheta]", error));
  return found.title;
}
