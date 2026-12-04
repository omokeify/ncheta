import { redirect } from "next/navigation";
import { supabaseConfig } from "@/lib/server/config";
import { data } from "@/lib/server/data";
import { sessionClient } from "@/lib/server/data/supabase";
import { takeNext } from "@/lib/server/next-page";

/** Where Google sends people back to. */
export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  if (!supabaseConfig || !code) redirect("/signin?problem=google");
  const { error } = await (await sessionClient()).auth.exchangeCodeForSession(code);
  if (error) redirect("/signin?problem=google");
  const user = await data().currentUser();
  redirect(user?.name ? ((await takeNext()) ?? "/library") : "/welcome");
}
