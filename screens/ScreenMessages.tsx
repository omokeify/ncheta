import { announce, sendMessage, takeDown } from "@/app/actions/messages";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { AUDIENCES, KINDS, type Announcement, type Audience, type Broadcast, type Kind } from "@/lib/messages";
import { when, type Staff } from "@/lib/shop";

type Props = {
  staff: Staff;
  banner: Announcement | null;
  live: boolean;
  history: Broadcast[];
  /** How many each audience holds: everyone in it, and those who agreed to news. */
  counts: Partial<Record<Audience, { all: number; news: number }>>;
  emailReady: boolean;
};

function outcome(b: Broadcast) {
  if (!b.result) return "Sending…";
  const { notified, emailed, failed } = b.result;
  return [b.inApp ? `${notified} notified` : "", b.email ? `${emailed} emailed` : "", failed ? `${failed} failed` : ""].filter(Boolean).join(" · ");
}

// No design board for this one; it is built from the console's own pieces.
export default function ScreenMessages({ staff, banner, live, history, counts, emailReady }: Props) {
  return (
    <Shell screen="s-a-08" active="Messages" staff={staff} title="Messages & announcements">
      <div className="kpi adm-card">
        <h2 className="h2">Site announcement</h2>
        <p className="p">A banner across the top of the site and app, for every visitor.</p>
        {banner && live ? (
          <div className="adm-row">
            <p className="p"><b>Showing now:</b> {banner.text}{banner.until ? ` (until ${banner.until})` : ""}</p>
            <AdminForm action={takeDown} confirmText="Take the announcement down?">
              <button type="submit" className="btn2">Take down</button>
            </AdminForm>
          </div>
        ) : <p className="p">Nothing is showing.</p>}
        <AdminForm action={announce} className="adm-form wide" clear>
          <label className="adm-field">Announcement<input className="inp" name="text" maxLength={160} placeholder="Orders placed before 10 December arrive for Christmas." required /></label>
          <div className="adm-row">
            <label className="adm-field">Link (optional)<input className="inp" name="href" placeholder="/create" maxLength={200} /></label>
            <label className="adm-field">Link text<input className="inp" name="linkLabel" placeholder="Learn more" maxLength={30} /></label>
            <label className="adm-field">Last day (optional)<input className="inp" name="until" type="date" /></label>
          </div>
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>{banner && live ? "Replace announcement" : "Publish announcement"}</button>
        </AdminForm>
      </div>

      <div className="kpi adm-card">
        <h2 className="h2">Send a message</h2>
        {emailReady ? null : <p className="dev-note">Email isn’t set up here, so only in-app notifications can be sent.</p>}
        <AdminForm action={sendMessage} className="adm-form wide" confirmText="Send this message now? It can’t be unsent." clear>
          <div className="adm-row">
            <label className="adm-field">To
              <select className="inp" name="audience" defaultValue="one">
                {(Object.keys(AUDIENCES) as Audience[]).map((key) => (
                  <option key={key} value={key}>{AUDIENCES[key]}{counts[key] ? ` (${counts[key].all}, ${counts[key].news} agreed to news)` : ""}</option>
                ))}
              </select>
            </label>
            <label className="adm-field">Their email (one person only)<input className="inp" name="to" type="email" maxLength={200} /></label>
            <label className="adm-field">What it is
              <select className="inp" name="kind" defaultValue="service">
                {(Object.keys(KINDS) as Kind[]).map((key) => <option key={key} value={key}>{KINDS[key]}</option>)}
              </select>
            </label>
          </div>
          <p className="p">News and offers go only to people who agreed to them. Use a service notice only for something about their account, order or the service.</p>
          <label className="adm-field">Title<input className="inp" name="title" maxLength={80} required /></label>
          <label className="adm-field">Message<textarea className="inp" name="message" rows={5} maxLength={1000} required /></label>
          <label className="adm-field">Link (optional)<input className="inp" name="href" placeholder="/orders" maxLength={200} /></label>
          <div className="adm-row" role="group" aria-label="How to send it">
            <label><input type="checkbox" name="inApp" defaultChecked /> In-app notification (customers only)</label>
            <label><input type="checkbox" name="email" defaultChecked={emailReady} disabled={!emailReady} /> Email</label>
          </div>
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Send message</button>
        </AdminForm>
      </div>

      <h2 className="h2">Sent</h2>
      {history.length ? (
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>Message</th><th>To</th><th>Kind</th><th>Result</th><th>Sent by</th><th>When</th></tr>
              {history.map((b) => (
                <tr key={b.id}>
                  <td><b>{b.title}</b><br />{b.text.length > 100 ? `${b.text.slice(0, 100)}…` : b.text}</td>
                  <td>{b.audience === "one" ? b.to : AUDIENCES[b.audience]}</td>
                  <td>{KINDS[b.kind]}</td>
                  <td>{outcome(b)}</td>
                  <td>{b.by}</td>
                  <td className="mono" style={{ color: "#5B6767" }}>{when(b.at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="p">Nothing sent yet.</p>}
    </Shell>
  );
}
