import { announce, cancelMessage, retryMessage, saveHeader, takeDown } from "@/app/actions/messages";
import { MessageForm } from "@/components/admin/MessageForm";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { ALIGNS, AUDIENCES, DEFAULT_LOOK, KINDS, type Align, type Announcement, type Audience, type Broadcast, type HeaderLinks } from "@/lib/messages";
import { when, type Staff } from "@/lib/shop";

type Props = {
  staff: Staff;
  banner: Announcement | null;
  header: HeaderLinks;
  live: boolean;
  history: Broadcast[];
  /** How many each audience holds: everyone in it, and those who agreed to news. */
  counts: Partial<Record<Audience, { all: number; news: number }>>;
  emailReady: boolean;
  /** An address to start the message to, from a customer's page. */
  to: string;
};

function outcome(b: Broadcast) {
  if (b.cancelled) return "Cancelled";
  if (b.sendAt && !b.startedAt) return `Scheduled for ${when(b.sendAt)}`;
  if (!b.result) return "Sending…";
  const { notified, emailed, failed } = b.result;
  return [b.inApp ? `${notified} notified` : "", b.email ? `${emailed} emailed` : "", failed ? `${failed} failed` : ""].filter(Boolean).join(" · ");
}

// No design board for this one; it is built from the console's own pieces.
export default function ScreenMessages({ staff, banner, header, live, history, counts, emailReady, to }: Props) {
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
          <div className="adm-row">
            <label className="adm-field">Where the words sit
              <select className="inp" name="align" defaultValue={banner?.align ?? DEFAULT_LOOK.align}>
                {(Object.keys(ALIGNS) as Align[]).map((a) => <option key={a} value={a}>{ALIGNS[a]}</option>)}
              </select>
            </label>
            <label className="adm-field">Bar colour<input className="inp" name="colour" type="color" defaultValue={banner?.colour ?? DEFAULT_LOOK.colour} style={{ padding: 2 }} /></label>
            <label><input type="checkbox" name="fade" defaultChecked={banner?.fade ?? DEFAULT_LOOK.fade} /> Fade in</label>
          </div>
          <p className="p">The bar stays at the top of the page as people scroll. Light or dark lettering is chosen to suit the colour.</p>
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>{banner && live ? "Replace announcement" : "Publish announcement"}</button>
        </AdminForm>
      </div>

      <div className="kpi adm-card">
        <h2 className="h2">Landing page header</h2>
        <p className="p">The links across the top of the home page, and its button. Use a page on this site such as /create, or a place on the home page such as #how. Leave a row empty to remove it.</p>
        <AdminForm action={saveHeader} className="adm-form wide">
          {Array.from({ length: 5 }, (_, i) => (
            <div className="adm-row" key={i}>
              <label className="adm-field">Link {i + 1} name<input className="inp" name={`label${i}`} maxLength={24} defaultValue={header.links[i]?.label ?? ""} /></label>
              <label className="adm-field">Goes to<input className="inp" name={`href${i}`} maxLength={100} defaultValue={header.links[i]?.href ?? ""} /></label>
            </div>
          ))}
          <div className="adm-row">
            <label className="adm-field">Button name<input className="inp" name="buttonLabel" maxLength={24} required defaultValue={header.buttonLabel} /></label>
            <label className="adm-field">Button goes to<input className="inp" name="buttonHref" maxLength={100} required defaultValue={header.buttonHref} /></label>
          </div>
          <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Save header</button>
        </AdminForm>
      </div>

      <div className="kpi adm-card">
        <h2 className="h2">Send a message</h2>
        {emailReady ? null : <p className="dev-note">Email isn’t set up here, so only in-app notifications can be sent.</p>}
        <MessageForm counts={counts} emailReady={emailReady} to={to} />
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
                  <td>
                    {outcome(b)}
                    {b.sendAt && !b.startedAt && !b.cancelled ? (
                      <AdminForm action={cancelMessage} confirmText="Cancel this scheduled message?">
                        <input type="hidden" name="id" value={b.id} />
                        <button type="submit" className="btn2">Cancel</button>
                      </AdminForm>
                    ) : null}
                    {b.failedTo?.length ? (
                      <AdminForm action={retryMessage} confirmText={`Try the ${b.failedTo.length} failed emails again?`}>
                        <input type="hidden" name="id" value={b.id} />
                        <button type="submit" className="btn2">Try failed again</button>
                      </AdminForm>
                    ) : null}
                  </td>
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
