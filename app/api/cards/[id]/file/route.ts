// The small files a card keeps of its own: its voice note, and clean copies of its photos.
import { MAX_COPY_BYTES, MAX_VOICE_BYTES } from "@/lib/cards";
import { removeVoice, saveCopy, saveVoice } from "@/lib/server/cards";
import { UserError } from "@/lib/server/config";
import { requireApiUser } from "@/lib/server/data";
import { handle, sameOrigin } from "@/lib/server/http";

type Context = { params: Promise<{ id: string }> };

async function body(request: Request, max: number) {
  if (Number(request.headers.get("content-length") ?? 0) > max) throw new UserError("That file is too big.", 413);
  return new Uint8Array(await request.arrayBuffer());
}

export function POST(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    const code = (await params).id;
    const query = new URL(request.url).searchParams;
    if (query.get("kind") === "voice") {
      const voice = await saveVoice(user.id, code, await body(request, MAX_VOICE_BYTES), request.headers.get("content-type") ?? "", Number(query.get("seconds")));
      return Response.json({ voice });
    }
    await saveCopy(user.id, code, query.get("photo") ?? "", await body(request, MAX_COPY_BYTES));
    return Response.json({ ok: true });
  });
}

/** Take the voice note off the card. */
export function DELETE(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const user = await requireApiUser();
    await removeVoice(user.id, (await params).id);
    return Response.json({ ok: true });
  });
}
