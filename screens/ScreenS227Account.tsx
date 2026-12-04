import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { EmailToggle, LogOut, MarketingToggle, WhatsAppToggle } from "@/components/library/AccountControls";
import { StorageMeter } from "@/components/ds";
import { gigabytes, type User } from "@/lib/library";

const LINE = { padding: "14px 0", borderBottom: "1px solid #D9DDD6" };
const LAST = { padding: "14px 0" };

function Chevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

// Design: S2-27 Account
type Props = {
  user: User;
  used: number;
  orders: number;
  addresses: number;
  unread: number;
  email: boolean;
  /** Null where WhatsApp messages aren't set up. */
  whatsapp: { on: boolean; phone: string } | null;
};

export default function ScreenS227Account({ user, used, orders, addresses, unread, email, whatsapp }: Props) {
  const name = user.name || "Your account";
  return (
    <AppScreen className="s-s2-27" background="#FFFFFF" nav="Account">
      <header style={{ padding: "16px 16px 8px", display: "flex", gap: 14, alignItems: "center" }}>
        <span className="avatar" aria-hidden>{name[0].toUpperCase()}</span>
        <div style={{ minWidth: 0 }}>
          <h1 className="h1" style={{ fontSize: 26 }}>{name}</h1>
          <p className="mono" style={{ margin: "2px 0 0", color: "#5B6767", overflowWrap: "anywhere" }}>{user.phone ?? user.email}</p>
        </div>
      </header>
      <div style={{ padding: "8px 16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <StorageMeter used={gigabytes(used)} total={5} />
        <div className="card" style={{ padding: "0 16px" }}>
          <div className="row" style={LINE}>
            <span style={{ fontWeight: 600 }}>Name</span>
            <Link href="/welcome" style={{ fontWeight: 700 }}>Change</Link>
          </div>
          <div className="row" style={LINE}>
            <Link href="/orders" style={{ fontWeight: 600 }}>Orders</Link>
            <span className="mono" style={{ color: "#5B6767" }}>{orders}</span>
          </div>
          <div className="row" style={LINE}>
            <Link href="/notifications" style={{ fontWeight: 600 }}>Notifications</Link>
            <span className="mono" style={{ color: "#5B6767" }}>{unread ? `${unread} new` : ""}</span>
          </div>
          <div className="row" style={LINE}>
            <Link href="/account/login" style={{ fontWeight: 600 }}>Log-in methods</Link>
            <span className="mono" style={{ color: "#5B6767" }}>{[user.phone && "Phone", user.email && "Email"].filter(Boolean).join(" · ")}</span>
          </div>
          <div className="row" style={LAST}>
            <Link href="/account/addresses" style={{ fontWeight: 600 }}>Addresses</Link>
            <span className="mono" style={{ color: "#5B6767" }}>{addresses} saved</span>
          </div>
        </div>
        <div className="card" style={{ padding: "0 16px" }}>
          {whatsapp ? (
            <div className="row" style={LINE}>
              <span style={{ fontWeight: 600 }}>WhatsApp updates</span>
              <WhatsAppToggle on={whatsapp.on} phone={whatsapp.phone} />
            </div>
          ) : null}
          {user.email ? (
            <div className="row" style={LINE}>
              <span style={{ fontWeight: 600 }}>Email updates</span>
              <EmailToggle on={email} />
            </div>
          ) : null}
          <div className="row" style={LAST}>
            <span style={{ fontWeight: 600 }}>Tips &amp; offers</span>
            <MarketingToggle on={user.marketingConsent} />
          </div>
        </div>
        <div className="card" style={{ padding: "0 16px" }}>
          <div className="row" style={LINE}>
            <Link href="/delivery" style={{ fontWeight: 600 }}>Delivery information</Link>
            <Chevron />
          </div>
          <div className="row" style={LINE}>
            <Link href="/returns" style={{ fontWeight: 600 }}>Returns &amp; reprints</Link>
            <Chevron />
          </div>
          <div className="row" style={LAST}>
            <Link href="/account/delete" style={{ fontWeight: 600, color: "#C0281C" }}>Delete account</Link>
          </div>
        </div>
        <LogOut />
      </div>
    </AppScreen>
  );
}
