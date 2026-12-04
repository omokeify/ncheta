"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { resendCode, verifyCode, type FormState } from "@/app/actions/auth";
import { AppScreen } from "@/components/AppScreen";

const WAIT = 30;

type Props = { to: string; channel: "whatsapp" | "sms" | "email"; devCode: string | null };

// Design: S2-02 Enter code
export default function ScreenS202Code({ to, channel, devCode }: Props) {
  const [code, setCode] = useState("");
  const [state, action, busy] = useActionState(verifyCode, {});
  const [resent, setResent] = useState<FormState>({});
  const [left, setLeft] = useState(WAIT);
  const [sending, start] = useTransition();

  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  const resend = (next: "whatsapp" | "sms") =>
    start(async () => {
      const result = await resendCode(next);
      setResent(result);
      if (result.sent) {
        setCode("");
        setLeft(WAIT);
      }
    });

  const where = channel === "email" ? "by email to " : channel === "sms" ? "by SMS to " : "on WhatsApp to ";

  return (
    <AppScreen className="s-s2-02" background="#FFFFFF">
      <header style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <Link className="back" href="/signin" aria-label="Back">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      </header>
      <div style={{ padding: "8px 16px 0", display: "flex", flexDirection: "column", gap: 10 }}>
        <p className="mono" style={{ margin: 0, color: "#3D4A4A" }}>Step 1 of 2</p>
        <h1 className="title">Enter the 6-digit code</h1>
        <p className="p">
          We sent it {where}
          <b style={{ color: "#000" }}>{to}</b>. <Link href="/signin">{channel === "email" ? "Change email" : "Change number"}</Link>
        </p>
        {devCode ? (
          <p className="dev-note">
            Local test mode: nothing was sent. Your code is <b>{devCode}</b>
          </p>
        ) : null}
      </div>
      <form action={action} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div className="code-boxes">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={i === Math.min(code.length, 5) ? "on" : undefined} aria-hidden>
              {code[i]}
            </span>
          ))}
          <input
            name="code"
            aria-label="6-digit code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            autoFocus
          />
        </div>
        <div style={{ padding: "20px 16px 0", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
          {left > 0 ? (
            <p className="mono" style={{ margin: 0, color: "#5B6767" }}>Resend in 0:{String(left).padStart(2, "0")}</p>
          ) : (
            <button type="button" className="text-button" disabled={sending} onClick={() => resend("whatsapp")}>
              Send a new code
            </button>
          )}
          {channel === "whatsapp" ? (
            <button type="button" className="text-button" disabled={sending || left > 0} onClick={() => resend("sms")}>
              Send by SMS instead
            </button>
          ) : null}
        </div>
        <p className="form-error" role="alert" style={{ padding: "12px 16px 0" }}>
          {state.error ?? resent.error}
        </p>
        <div style={{ marginTop: "auto", padding: "16px 16px 28px", borderTop: "1px solid #D9DDD6" }}>
          <button type="submit" className="cta" style={{ width: "100%" }} disabled={busy || code.length < 6}>
            {busy ? "Checking…" : "Verify"}
          </button>
        </div>
      </form>
    </AppScreen>
  );
}
