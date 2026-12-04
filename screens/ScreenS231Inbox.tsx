import Link from "next/link";
import { readAll } from "@/app/actions/shop";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import { when, type Notification } from "@/lib/shop";

// Design: S2-31 Notifications
export default function ScreenS231Inbox({ notes }: { notes: Notification[] }) {
  return (
    <AppScreen className="s-s2-31" background="#FFFFFF">
      <Header back="/library" title="Notifications">
        {notes.some((n) => !n.read) ? (
          <form action={readAll}><button type="submit" className="text-button">Mark all read</button></form>
        ) : null}
      </Header>
      <ul className="inbox">
        {notes.map((n) => (
          <li key={n.id}>
            <Link href={n.href} className={n.read ? undefined : "unread"}>
              <i aria-label={n.read ? undefined : "Unread"} />
              <span>
                <span className="row"><b>{n.title}</b><span className="mono">{when(n.at)}</span></span>
                <span>{n.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {notes.length ? null : <p className="p shop-pad">No notifications yet. Order updates appear here.</p>}
    </AppScreen>
  );
}
