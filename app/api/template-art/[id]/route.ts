import { artId, pictureType, readArt } from "@/lib/server/shop/templates";

/** A template's picture. Anyone may see one: it is drawn on pages that are shared and printed. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!artId(`/api/template-art/${id}`)) return new Response("Not found", { status: 404 });
  try {
    const bytes = await readArt(id);
    const type = bytes && pictureType(bytes);
    if (!bytes || !type) return new Response("Not found", { status: 404 });
    // A picture never changes once it has an address.
    return new Response(bytes as Uint8Array<ArrayBuffer>, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
  } catch (error) {
    console.error("[ncheta]", error);
    return new Response("Not available", { status: 503 });
  }
}
