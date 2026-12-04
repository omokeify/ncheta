"use client";

import { useActionState } from "react";
import Link from "next/link";
import { saveName } from "@/app/actions/auth";
import { AppScreen } from "@/components/AppScreen";

// Design: S2-03 Welcome
export default function ScreenS203Welcome({ name, marketing }: { name: string; marketing: boolean }) {
  const [state, action, busy] = useActionState(saveName, {});
  return (
    <AppScreen className="s-s2-03" background="#FFFFFF">
      <header style={{ padding: 16 }}>
        <Link className="back" href="/signin" aria-label="Back">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      </header>
      <form action={action} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ padding: "8px 16px 0", display: "flex", flexDirection: "column", gap: 10 }}>
          <p className="mono" style={{ margin: 0, color: "#3D4A4A" }}>Step 2 of 2</p>
          <h1 className="title">What should we call you?</h1>
          <p className="p">We’ll use it on your orders and in messages.</p>
        </div>
        <div style={{ padding: "24px 16px 0", display: "flex", flexDirection: "column", gap: 20 }}>
          <label className="nc-field">
            <span className="nc-field-label">First name</span>
            <span className="nc-field-box">
              <input className="nc-field-input" name="name" autoComplete="given-name" defaultValue={name} maxLength={60} required autoFocus />
            </span>
          </label>
          <label style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, lineHeight: "20px", color: "#3D4A4A" }}>
            <input type="checkbox" name="marketing" defaultChecked={marketing} style={{ width: 22, height: 22, margin: 0, accentColor: "#243838", flex: "none" }} />
            Send me tips, new templates and offers. You can stop any time.
          </label>
          {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
        </div>
        <div style={{ marginTop: "auto", padding: "16px 16px 28px", borderTop: "1px solid #D9DDD6" }}>
          <button type="submit" className="cta" style={{ width: "100%" }} disabled={busy}>
            {busy ? "Saving…" : "Continue"}
          </button>
        </div>
      </form>
    </AppScreen>
  );
}
