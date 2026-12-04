// A customer's photo, for the staff who fulfil their order. Only photos in that order can be fetched.
import { UserError } from "@/lib/server/config";
import { handle } from "@/lib/server/http";
import { sendPhoto } from "@/lib/server/shop/files";
import { anyOrder, photoIdsIn, printedByCode } from "@/lib/server/shop/orders";
import { requirePrintAccess } from "@/lib/server/shop/print-access";

export function GET(request: Request) {
  return handle(async () => {
    await requirePrintAccess();
    const query = new URL(request.url).searchParams;
    const order = await anyOrder(query.get("order") ?? "");
    const version = order && (await printedByCode(order.bookCode))?.versions.find((v) => v.version === order.version);
    const id = query.get("id") ?? "";
    if (!order || !version || !photoIdsIn(version.book).includes(id)) throw new UserError("Not found.", 404);
    const thumb = query.get("size") === "thumb";
    return sendPhoto(order.ownerId, id, thumb ? "thumb" : "original", !thumb);
  });
}
