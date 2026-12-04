// Local development only: receives the file that would otherwise go straight to R2.
import { MAX_THUMB_BYTES } from "@/lib/library";
import { UserError, r2Config } from "@/lib/server/config";
import { requireApiUser } from "@/lib/server/data";
import { handle, sameOrigin } from "@/lib/server/http";
import { findPhoto } from "@/lib/server/library";
import { theirs } from "@/lib/server/shares";
import { writeLocal } from "@/lib/server/storage";

export function PUT(request: Request, { params }: { params: Promise<{ code: string; id: string }> }) {
  return handle(async () => {
    if (r2Config) throw new UserError("Not found.", 404);
    sameOrigin(request);
    const user = await requireApiUser();
    const { code, id } = await params;
    const { share } = await theirs(user, code, id);
    const photo = await findPhoto(share.ownerId, id);
    if (!photo || photo.ready || !request.body) throw new UserError("Not found.", 404);
    const thumb = new URL(request.url).searchParams.get("variant") === "thumb";
    await writeLocal(share.ownerId, photo.id, thumb ? "thumb" : "original", request.body, thumb ? MAX_THUMB_BYTES : photo.bytes);
    return Response.json({ ok: true });
  });
}
