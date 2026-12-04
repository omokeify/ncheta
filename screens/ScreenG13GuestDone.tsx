import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";

type Props = { guest: string; event: string; count: number; waiting: boolean; onMore: () => void };

// Design: G-13 Guest done
export default function ScreenG13GuestDone({ guest, event, count, waiting, onMore }: Props) {
  return (
    <AppScreen className="s-g-13" background="#243838">
      <div className="confirmed-top">
        <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
        <div className="confirmed-art" aria-hidden="true">
          <div className="arch"><span /></div>
          <div className="block" />
        </div>
        <h1>Thank you{guest.trim() ? `, ${guest.trim()}` : ""}. {count} {count === 1 ? "photo" : "photos"} added.</h1>
        <p>
          They’re in the album for {event}.{waiting ? " Other guests will see them once the host approves them." : ""} You can come back with this link to add more.
        </p>
      </div>
      <div className="confirmed-card">
        <h2 className="h2">Have a big day coming?</h2>
        <p className="p">Make your own book with Ncheta.</p>
        <Link className="cta" href="/">See how Ncheta works</Link>
        <button type="button" className="text-button" onClick={onMore}>Add more photos</button>
      </div>
    </AppScreen>
  );
}
