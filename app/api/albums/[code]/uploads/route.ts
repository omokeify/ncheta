import { requireApiUser } from "@/lib/server/data";
import { handle, sameOrigin } from "@/lib/server/http";
import { startGuestUpload } from "@/lib/server/shares";

/** A guest asks to add a photo to a shared album. Returns where to send it. */
export function POST(request: Request, { params }: { params: Promise<{ code: string }> }) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    const body = await request.json().catch(() => ({}));
    return Response.json(await startGuestUpload(user, (await params).code, body));
  });
}
