import "server-only";
import { UserError } from "./config";

/** Run an API handler, turning expected problems into a message the app can show. */
export async function handle(work: () => Promise<Response>) {
  try {
    return await work();
  } catch (error) {
    if (error instanceof UserError) return Response.json({ error: error.message }, { status: error.status });
    console.error("[ncheta]", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

/** Refuse changes requested by another website using the person's cookies. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && new URL(origin).host !== host) throw new UserError("Request refused.", 403);
}
