"use client";

import { useActionState, useState } from "react";
import { CodeInput } from "@/components/CodeInput";
import { addLogin, deleteAccount, keepAddress } from "@/app/actions/account";
import { keepForm } from "@/components/keepForm";
import { AddressFields } from "@/components/shop/forms";
import type { Address } from "@/lib/shop";
import { resetUploads } from "./upload-queue";

export function SavedAddressForm({ value }: { value?: Address }) {
  const [state, run, busy] = useActionState(keepAddress, {});
  return (
    <form onSubmit={keepForm(run)} className="shop-form">
      <input type="hidden" name="id" value={value?.id ?? ""} />
      <div className="shop-body">
        <label className="shop-field">Name for this address<input name="label" defaultValue={value?.label ?? "Home"} maxLength={30} /></label>
        <AddressFields value={value} />
        {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      </div>
      <div className="shop-foot">
        <button type="submit" className="cta" disabled={busy}>{busy ? "Saving…" : "Save address"}</button>
      </div>
    </form>
  );
}

export function AddLoginForm({ kind }: { kind: "phone" | "email" }) {
  const [state, run, busy] = useActionState(addLogin, {});
  const [code, setCode] = useState("");
  const phone = kind === "phone";
  return (
    <form onSubmit={keepForm(run)} className="stack">
      <input type="hidden" name="kind" value={kind} />
      <label className="shop-field">
        {phone ? "Add a phone number" : "Add an email address"}
        <input name="value" type={phone ? "tel" : "email"} autoComplete={phone ? "tel" : "email"} placeholder={phone ? "0803 123 4567" : "you@example.com"} defaultValue={state.sentTo} readOnly={!!state.sentTo} required />
      </label>
      {state.sentTo ? (
        <>
          <input type="hidden" name="step" value="code" />
          {state.devCode ? <p className="dev-note">Local test mode: nothing was sent. Your code is <b>{state.devCode}</b></p> : <p className="p">We sent a 6-digit code to {state.sentTo}.</p>}
          <label className="shop-field">Code<CodeInput value={code} onValue={setCode} required autoFocus /></label>
        </>
      ) : null}
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="cta" disabled={busy}>{busy ? "One moment…" : state.sentTo ? "Confirm" : "Send code"}</button>
    </form>
  );
}

export function DeleteAccountForm() {
  const [state, run, busy] = useActionState(deleteAccount, {});
  return (
    <form
      onSubmit={(e) => {
        // Nothing left in the upload queue should be sent to an account that is going.
        resetUploads();
        keepForm(run)(e);
      }}
      className="stack"
    >
      <label className="shop-field">Type DELETE to confirm<input name="confirm" autoComplete="off" autoCapitalize="characters" required /></label>
      {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      <button type="submit" className="cta danger-fill" disabled={busy}>{busy ? "Deleting…" : "Delete my account"}</button>
    </form>
  );
}
