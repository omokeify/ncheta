"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { startSignIn } from "@/app/actions/auth";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { CrowdCanvas } from "@/components/ui/skiper39";

// Design: S2-01 Sign up / log in
export default function ScreenS201SignIn({ problem }: { problem?: string }) {
  const [method, setMethod] = useState<"phone" | "email" | null>(null);
  const [state, action, busy] = useActionState(startSignIn, {});

  return (
    <AppScreen className="s-s2-01" background="#FFFFFF">
      <div style={{ padding: 16 }}>
        <Logo tone="ink" style={{ width: "112px", height: "30px" }} />
      </div>
      <div className="signin-art">
        <CrowdCanvas src="/peeps.png" />
      </div>
      <div style={{ padding: "24px 16px 0", display: "flex", flexDirection: "column", gap: 8 }}>
        <h1 className="title">Start your book</h1>
        <p className="p">New here or coming back, it’s the same step. No password to remember.</p>
        {problem ? <p className="form-error" role="alert">{problem}</p> : null}
      </div>
      <div style={{ padding: "20px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {method ? (
          <form key={method} action={action} className="stack">
            <input type="hidden" name="kind" value={method} />
            <label className="nc-field">
              <span className="nc-field-label">{method === "phone" ? "Phone number" : "Email address"}</span>
              <span className="nc-field-box">
                <input
                  className="nc-field-input"
                  name="value"
                  type={method === "phone" ? "tel" : "email"}
                  autoComplete={method === "phone" ? "tel" : "email"}
                  placeholder={method === "phone" ? "0803 123 4567" : "you@example.com"}
                  required
                  autoFocus
                />
              </span>
            </label>
            {state.error ? <p className="form-error" role="alert">{state.error}</p> : null}
            <button type="submit" className="cta" disabled={busy}>
              {busy ? "Sending…" : method === "phone" ? "Send code on WhatsApp" : "Email me a code"}
            </button>
            <button type="button" className="text-button" onClick={() => setMethod(method === "phone" ? "email" : "phone")}>
              {method === "phone" ? "Use email instead" : "Use phone number instead"}
            </button>
          </form>
        ) : (
          <>
            <button type="button" className="cta" onClick={() => setMethod("phone")}>
              Continue with phone number
            </button>
            <button type="button" className="cta2" onClick={() => setMethod("email")}>
              Continue with email
            </button>
          </>
        )}
        <a className="cta2" href="/auth/google">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4" />
            <path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34A853" />
            <path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z" fill="#FBBC05" />
            <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4 5.6-4z" fill="#EA4335" />
          </svg>
          Continue with Google
        </a>
      </div>
      <p style={{ margin: "auto 16px 28px", paddingTop: 20, fontSize: 13, lineHeight: "19px", color: "#5B6767", textAlign: "center" }}>
        By continuing you agree to our <Link href="/terms">terms</Link> and <Link href="/privacy">privacy notice</Link>.
      </p>
    </AppScreen>
  );
}
