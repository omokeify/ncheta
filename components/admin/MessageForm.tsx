"use client";

// The message box in the team console: send now or later, preview it, or send yourself a copy.
import { useActionState, useEffect, useRef } from "react";
import { sendMessage, type MessageState } from "@/app/actions/messages";
import { AUDIENCES, KINDS, type Audience, type Kind } from "@/lib/messages";
import { keepForm } from "../keepForm";

type Props = { counts: Partial<Record<Audience, { all: number; news: number }>>; emailReady: boolean; to: string };

export function MessageForm({ counts, emailReady, to }: Props) {
  const [state, run, busy] = useActionState<MessageState, FormData>(sendMessage, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.done) form.current?.reset();
  }, [state]);
  const submit = keepForm(run);

  return (
    <form
      ref={form}
      className="adm-form wide"
      onSubmit={(event) => {
        const intent = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
        // Only a real send needs a second thought.
        if (intent !== "send" || confirm("Send this message? Once it has gone it can’t be unsent.")) submit(event);
        else event.preventDefault();
      }}
    >
      <fieldset disabled={busy}>
        <div className="adm-row">
          <label className="adm-field">To
            <select className="inp" name="audience" defaultValue="one">
              {(Object.keys(AUDIENCES) as Audience[]).map((key) => (
                <option key={key} value={key}>{AUDIENCES[key]}{counts[key] ? ` (${counts[key].all}, ${counts[key].news} agreed to news)` : ""}</option>
              ))}
            </select>
          </label>
          <label className="adm-field">Their email (one person only)<input className="inp" name="to" type="email" maxLength={200} defaultValue={to} /></label>
          <label className="adm-field">What it is
            <select className="inp" name="kind" defaultValue="service">
              {(Object.keys(KINDS) as Kind[]).map((key) => <option key={key} value={key}>{KINDS[key]}</option>)}
            </select>
          </label>
        </div>
        <p className="p">News and offers go only to people who agreed to them. Use a service notice only for something about their account, order or the service.</p>
        <label className="adm-field">Title<input className="inp" name="title" maxLength={80} required /></label>
        <label className="adm-field">Message<textarea className="inp" name="message" rows={5} maxLength={1000} required /></label>
        <div className="adm-row">
          <label className="adm-field">Link (optional)<input className="inp" name="href" placeholder="/orders" maxLength={200} /></label>
          <label className="adm-field">Send later (optional, Lagos time)<input className="inp" name="sendAt" type="datetime-local" /></label>
        </div>
        <div className="adm-row" role="group" aria-label="How to send it">
          <label><input type="checkbox" name="inApp" defaultChecked /> In-app notification (customers only)</label>
          <label><input type="checkbox" name="email" defaultChecked={emailReady} disabled={!emailReady} /> Email</label>
        </div>
        <div className="adm-row">
          <button type="submit" className="btn" name="intent" value="send">Send message</button>
          <button type="submit" className="btn2" name="intent" value="preview">Preview</button>
          {emailReady ? <button type="submit" className="btn2" name="intent" value="test">Send a test to me</button> : null}
        </div>
      </fieldset>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      {state.ok ? <p className="adm-ok" role="status">{state.ok}</p> : null}
      {/* Sandboxed: the preview can be looked at, but nothing in it can run or leave. */}
      {state.preview ? <iframe className="adm-preview" title="Email preview" sandbox="" srcDoc={state.preview} /> : null}
    </form>
  );
}
