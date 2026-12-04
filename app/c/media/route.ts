// A card's photos, videos and voice note, for whoever holds its link while the link is on.
import { cardByCode, copyKey } from "@/lib/server/cards";
import { UserError } from "@/lib/server/config";
import { currentUser } from "@/lib/server/data";
import { handle } from "@/lib/server/http";
import { findPhoto } from "@/lib/server/library";
import { sendFile, sendPhoto } from "@/lib/server/shop/files";
import { storedSize } from "@/lib/server/storage";

export function GET(request: Request) {
  return handle(async () => {
    const query = new URL(request.url).searchParams;
    const card = await cardByCode(query.get("code") ?? "");
    if (!card || (!card.on && (await currentUser())?.id !== card.ownerId)) throw new UserError("Not found.", 404);
    const id = query.get("id") ?? "";
    const range = request.headers.get("range");

    if (card.voice && id === card.voice.key) return sendFile(card.ownerId, id, "original", card.voice.type, { range });

    // Only what is on this card, never the rest of the library.
    if (!card.items.some((i) => i.id === id)) throw new UserError("Not found.", 404);
    const record = await findPhoto(card.ownerId, id);
    if (!record?.ready) throw new UserError("Not found.", 404);
    if (record.kind === "video") return sendPhoto(card.ownerId, id, query.has("poster") ? "thumb" : "original", false, range);

    // Never the original photo, which can say where it was taken.
    const copy = copyKey(card.code, id);
    if ((await storedSize(card.ownerId, copy, "original")) !== null) return sendFile(card.ownerId, copy, "original", "image/jpeg");
    return sendPhoto(card.ownerId, id, "thumb");
  });
}
