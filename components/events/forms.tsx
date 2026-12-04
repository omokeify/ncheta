"use client";

import { useActionState, useState } from "react";
import { newEvent } from "@/app/actions/events";
import { keepForm } from "@/components/keepForm";

const MODES = [
  ["see", "Add and see photos", "Everyone sees the shared album"],
  ["add", "Only add photos", "Only you see what’s added"],
] as const;

export function NewEventForm() {
  const [state, run, busy] = useActionState(newEvent, {});
  const [guests, setGuests] = useState<"see" | "add">("see");
  return (
    <form onSubmit={keepForm(run)} className="shop-form" data-live>
      <div className="shop-body">
        <label className="shop-field">Event name<input name="name" maxLength={60} placeholder="Ada & Emeka’s Wedding" required /></label>
        <div className="shop-two">
          <label className="shop-field">Date<input name="date" type="date" required /></label>
          <label className="shop-field">City<input name="city" maxLength={40} placeholder="Enugu" /></label>
        </div>
        <fieldset className="methods">
          <legend className="h2">Guests can</legend>
          {MODES.map(([id, title, note]) => (
            <label key={id} className={`card choice${guests === id ? " sel" : ""}`}>
              <input type="radio" name="guests" value={id} checked={guests === id} onChange={() => setGuests(id)} />
              <span><b>{title}</b><span className="mono">{note}</span></span>
            </label>
          ))}
        </fieldset>
        {guests === "see" ? (
          <label className="row">
            <span>
              <b>Approve photos first</b>
              <br />
              <span className="mono">Hide anything before others see it</span>
            </span>
            <input type="checkbox" name="approve" defaultChecked style={{ width: 22, height: 22, accentColor: "#243838" }} />
          </label>
        ) : null}
        {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
      </div>
      <div className="shop-foot">
        <button type="submit" className="cta" disabled={busy}>{busy ? "Creating…" : "Create event & QR code"}</button>
      </div>
    </form>
  );
}
