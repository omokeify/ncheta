import { startDrop } from "@/lib/server/drop";
import { handle, sameOrigin } from "@/lib/server/http";
import { opener } from "./opener";

/** A visitor asks to add a photo. Returns where to send it. */
export function POST(request: Request, { params }: { params: Promise<{ kind: string; code: string }> }) {
  return handle(async () => {
    sameOrigin(request);
    const { kind, code } = await params;
    const body = await request.json().catch(() => ({}));
    return Response.json(await startDrop(...opener(kind), code, body));
  });
}
