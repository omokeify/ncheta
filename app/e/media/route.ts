// A photo from an event, for guests who may see the album. Small copies only.
import { UserError } from "@/lib/server/config";
import { eventByCode, eventPhotos } from "@/lib/server/events";
import { handle } from "@/lib/server/http";
import { sendPhoto } from "@/lib/server/shop/files";

export function GET(request: Request) {
  return handle(async () => {
    const query = new URL(request.url).searchParams;
    const event = await eventByCode(query.get("code") ?? "");
    const id = query.get("id") ?? "";
    if (!event?.guestsSee || !(await eventPhotos(event)).some((p) => p.id === id && p.state === "shown")) throw new UserError("Not found.", 404);
    return sendPhoto(event.ownerId, id, "thumb");
  });
}
