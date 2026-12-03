import type { Metadata } from "next";
import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = { title: "Join the waitlist" };

export default function Page() {
  return (
    <AppScreen className="s-waitlist" background="#FFFFFF">
      <header style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <Link href="/" aria-label="Back to homepage" style={{ width: 44, height: 44, border: "1.5px solid #000", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </Link>
        <Logo style={{ width: "112px" }} />
      </header>
      <main style={{ padding: "8px 16px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p className="mono" style={{ margin: 0, color: "#3D4A4A" }}>Free · no payment</p>
          <h1 style={{ margin: 0, fontSize: 36, lineHeight: "38px", fontWeight: 700, letterSpacing: "-0.03em" }}>Join the waitlist</h1>
          <p style={{ margin: 0, fontSize: 15, lineHeight: "22px", color: "#3D4A4A" }}>We’ll WhatsApp and email you the day Ncheta opens in your city.</p>
        </div>
        <WaitlistForm />
      </main>
    </AppScreen>
  );
}
