"use client";

import { useState, useActionState, useEffect, useRef, type ReactNode } from "react";
import { CodeInput } from "@/components/CodeInput";
import { staffLogin, type AdminState } from "@/app/actions/admin";
import { keepForm } from "../keepForm";

type Action = (state: AdminState, form: FormData) => Promise<AdminState>;

/** A form that reports what happened underneath itself. `clear` empties it once it has worked. */
export function AdminForm({ action, children, className, confirmText, clear }: { action: Action; children: ReactNode; className?: string; confirmText?: string; clear?: boolean }) {
  const [state, run, busy] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (clear && state.ok) form.current?.reset();
  }, [state, clear]);
  const submit = keepForm(run);
  return (
    <form ref={form} className={className ?? "adm-form"} onSubmit={(e) => (!confirmText || confirm(confirmText) ? submit(e) : e.preventDefault())}>
      <fieldset disabled={busy}>{children}</fieldset>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      {state.ok ? <p className="adm-ok" role="status">{state.ok}</p> : null}
    </form>
  );
}

export function StaffLoginForm() {
  const [state, run, busy] = useActionState(staffLogin, {});
  const [code, setCode] = useState("");
  return (
    <form onSubmit={keepForm(run)} aria-label="Staff log in" className="adm-login">
      <h1 className="h1">Log in to the team console</h1>
      <p className="p">Use your own work email. We’ll send a one-time code. Shared logins aren’t allowed.</p>
      <label className="shop-field">Work email<input name="email" type="email" autoComplete="email" placeholder="you@ncheta.com" defaultValue={state.email} required /></label>
      {state.email ? (
        <>
          <input type="hidden" name="step" value="code" />
          <p className="p">If {state.email} is on the team list, a 6-digit code is on its way.</p>
          {state.devCode ? <p className="dev-note">Development: your code is <b>{state.devCode}</b></p> : null}
          <label className="shop-field">Code<CodeInput value={code} onValue={setCode} required autoFocus /></label>
        </>
      ) : null}
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="cta" disabled={busy}>{busy ? "One moment…" : state.email ? "Log in" : "Send code"}</button>
    </form>
  );
}
