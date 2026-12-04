// A photo in a shared album, for people who have its link. Small copies only.
import { UserError } from "@/lib/server/config";
import { handle } from "@/lib/server/http";
import { shared } from "@/lib/server/shares";
import { sendPhoto } from "@/lib/server/shop/files";

export function GET(request: Request) {
  return handle(async () => {
    const query = new URL(request.url).searchParams;
    const found = await shared(query.get("code") ?? "");
    const id = query.get("id") ?? "";
    if (!found?.photos.some((p) => p.id === id)) throw new UserError("Not found.", 404);
    return sendPhoto(found.share.ownerId, id, "thumb");
  });
}
