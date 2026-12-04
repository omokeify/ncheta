import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { BookId } from "@/components/ds";
import { WhatsAppToggle } from "@/components/library/AccountControls";
import type { Order } from "@/lib/shop";

// Design: S2-20 Order confirmed
export default function ScreenS220OrderConfirmed({ order, days, receipt, whatsapp }: { order: Order; days: string; receipt: boolean; whatsapp: { on: boolean; phone: string } | null }) {
  return (
    <AppScreen className="s-s2-20" background="#243838">
      <div className="confirmed-top">
        <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
        <div className="confirmed-art" aria-hidden="true">
          <div className="arch"><span /></div>
          <div className="block" />
        </div>
        <p className="mono">Payment confirmed</p>
        <h1>Your book is on its way to print.</h1>
        <p>
          Order <b>{order.id}</b> · delivery to {order.zone}{days ? `: ${days} after printing` : ""}.{receipt ? ` Paystack sends the receipt to ${order.email}.` : ""}
        </p>
      </div>
      <div className="confirmed-card">
        <BookId id={order.bookCode} meta="This book’s ID, for finding and reprinting it" />
        {whatsapp ? (
          <div className="row">
            <span style={{ fontWeight: 600 }}>WhatsApp me updates</span>
            <WhatsAppToggle on={whatsapp.on} phone={whatsapp.phone} />
          </div>
        ) : null}
        <Link className="cta" href={`/order/status?order=${order.id}`}>Track my order</Link>
        <Link href="/library" className="text-button">Back to library</Link>
      </div>
    </AppScreen>
  );
}
