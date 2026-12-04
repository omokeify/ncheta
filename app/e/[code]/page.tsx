import type { Metadata } from "next";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { eventByCode, eventPhotos } from "@/lib/server/events";
import Screen from "@/screens/ScreenG12GuestUpload";

// The link is the key to the event, so keep it out of search results and other sites' logs.
export const metadata: Metadata = { title: "Add your photos", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const event = await eventByCode((await params).code);
  if (!event?.open) {
    return (
      <AppScreen className="s-g-12" background="#FFFFFF">
        <div className="event-top"><Logo tone="lime" style={{ width: "112px", height: "30px" }} /></div>
        <div className="shop-body">
          <h1 className="h1">This event isn’t taking photos</h1>
          <p className="p">It may have closed, or the link may be wrong. Ask the host.</p>
        </div>
      </AppScreen>
    );
  }
  const photos = event.guestsSee ? (await eventPhotos(event)).filter((p) => p.state === "shown").map((p) => p.id) : [];
  return <Screen code={event.code} name={event.name} photos={photos} guestsSee={event.guestsSee} approve={event.approve} />;
}
