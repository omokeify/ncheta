import { UserError } from "@/lib/server/config";
import { requireStaffFor } from "@/lib/server/shop/staff";
import { MAX_ART_BYTES, saveArt } from "@/lib/server/shop/templates";

/** The team adds a picture for a template. The browser has already shrunk it to fit. */
export async function POST(request: Request) {
  try {
    await requireStaffFor("pricing");
    if (Number(request.headers.get("content-length") ?? 0) > MAX_ART_BYTES) throw new UserError("That picture is too large.", 413);
    const src = await saveArt(new Uint8Array(await request.arrayBuffer()));
    return Response.json({ src });
  } catch (error) {
    if (error instanceof UserError) return Response.json({ error: error.message }, { status: error.status ?? 400 });
    console.error("[ncheta]", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
