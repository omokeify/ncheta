import { requireApiUser } from "@/lib/server/data";
import { handle, sameOrigin } from "@/lib/server/http";
import { deletePhotos, finishUpload } from "@/lib/server/library";

type Context = { params: Promise<{ id: string }> };

/** The file has been sent: check it arrived and mark it saved. */
export function POST(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    await finishUpload(user.id, (await params).id);
    return Response.json({ ok: true });
  });
}

/** Give up on an upload (or delete a photo). */
export function DELETE(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    await deletePhotos(user.id, [(await params).id]);
    return Response.json({ ok: true });
  });
}
