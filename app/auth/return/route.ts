// “Log in” from a page the person should come back to.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/data";
import { NEXT, allowedNext } from "@/lib/server/next-page";

export async function GET(request: Request) {
  const to = allowedNext(new URL(request.url).searchParams.get("to"));
  if (await currentUser()) redirect(to ?? "/library");
  if (to) (await cookies()).set(NEXT, to, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 1800 });
  redirect("/signin");
}
