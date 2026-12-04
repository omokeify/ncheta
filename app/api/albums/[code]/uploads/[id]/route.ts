import { requireApiUser } from "@/lib/server/data";
import { handle, sameOrigin } from "@/lib/server/http";
import { cancelGuestUpload, finishGuestUpload } from "@/lib/server/shares";

type Context = { params: Promise<{ code: string; id: string }> };

export function POST(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    const { code, id } = await params;
    await finishGuestUpload(user, code, id);
    return Response.json({ ok: true });
  });
}

export function DELETE(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    const { code, id } = await params;
    await cancelGuestUpload(user, code, id);
    return Response.json({ ok: true });
  });
}
