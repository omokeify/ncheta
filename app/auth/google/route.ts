import { redirect } from "next/navigation";
import { supabaseConfig } from "@/lib/server/config";
import { sessionClient } from "@/lib/server/data/supabase";

export async function GET(request: Request) {
  if (!supabaseConfig) redirect("/signin?problem=google");
  const db = await sessionClient();
  const { data, error } = await db.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: new URL("/auth/callback", request.url).toString(), skipBrowserRedirect: true },
  });
  redirect(error || !data.url ? "/signin?problem=google" : data.url);
}
