import { cancelDrop, finishDrop } from "@/lib/server/drop";
import { handle, sameOrigin } from "@/lib/server/http";
import { opener } from "../opener";

type Context = { params: Promise<{ kind: string; code: string; id: string }> };

export function POST(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const { kind, code, id } = await params;
    await finishDrop(...opener(kind), code, id);
    return Response.json({ ok: true });
  });
}

export function DELETE(request: Request, { params }: Context) {
  return handle(async () => {
    sameOrigin(request);
    const { kind, code, id } = await params;
    await cancelDrop(...opener(kind), code, id);
    return Response.json({ ok: true });
  });
}
