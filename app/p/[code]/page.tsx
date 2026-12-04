import type { Metadata } from "next";
import { AppScreen } from "@/components/AppScreen";
import { FromPhone } from "@/components/events/FromPhone";
import { Logo } from "@/components/Logo";
import { liveHandoff } from "@/lib/server/handoff";

// The link lets photos into someone's library, so keep it out of search results and other sites' logs.
export const metadata: Metadata = { title: "Add from your phone", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const live = await liveHandoff((await params).code);
  return (
    <AppScreen className="s-phone-drop" background="#FFFFFF">
      <div className="event-top"><Logo tone="lime" style={{ width: "112px", height: "30px" }} /></div>
      <div className="shop-body">
        <h1 className="h1">{live ? "Add photos from this phone" : "This code has expired"}</h1>
        <p className="p">{live ? "Pick photos from your gallery. Only add them if you scanned the code from your own computer." : "Make a new one on your computer."}</p>
        {live ? <FromPhone code={live.code} /> : null}
      </div>
    </AppScreen>
  );
}
