// A photo from a book, for people who have its code. Small copies only.
import { UserError } from "@/lib/server/config";
import { handle } from "@/lib/server/http";
import { sendPhoto } from "@/lib/server/shop/files";
import { photoIdsIn } from "@/lib/server/shop/orders";
import { bookByCode } from "@/lib/server/shop/public";

export function GET(request: Request) {
  return handle(async () => {
    const query = new URL(request.url).searchParams;
    const found = await bookByCode(query.get("code") ?? "");
    const id = query.get("id") ?? "";
    if (!found) throw new UserError("Not found.", 404);
    // A private book shows its cover photo and nothing else.
    const allowed = found.inside ? photoIdsIn(found.version.book) : [found.version.book.spreads[0].pages[1].photos[0]];
    if (!allowed.includes(id)) throw new UserError("Not found.", 404);
    return sendPhoto(found.record.ownerId, id, "thumb");
  });
}
