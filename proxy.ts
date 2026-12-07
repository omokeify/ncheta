// Keeps Supabase log-ins fresh: pages can read cookies but only this can renew them.
// Also tells pages their own address, so logging in can bring a person back.
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { PAGE_HEADER } from "@/lib/page-header";

export async function proxy(request: NextRequest) {
  const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = process.env;
  const asked = new URLSearchParams(request.nextUrl.search);
  asked.delete("_rsc");
  request.headers.set(PAGE_HEADER, request.nextUrl.pathname + (asked.size ? `?${asked}` : ""));
  let response = NextResponse.next({ request });
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

// File uploads are left out on purpose: running here would cap how large they can be.
export const config = {
  matcher: ["/library/:path*", "/account/:path*", "/welcome", "/studio", "/create/:path*", "/design/:path*", "/media/:path*", "/api/uploads", "/order/:path*", "/orders", "/books/:path*", "/book/:path*", "/notifications", "/albums/:path*", "/events/:path*", "/a/:path*", "/admin/:path*", "/cards/:path*", "/api/cards/:path*", "/c/:path*", "/recap/:path*", "/whatsapp", "/chip-in/:path*", "/clean-up", "/on-this-day", "/gift", "/voices", "/restore", "/family-tree", "/abroad", "/language", "/invite", "/screens", "/download"],
};
