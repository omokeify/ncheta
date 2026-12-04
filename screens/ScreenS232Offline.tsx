import { AppScreen } from "@/components/AppScreen";
import { TryAgain } from "@/components/Offline";

const TILES = ["#FFD3BC", "#E3DDFF", "#E5FDCB", "#243838", "#B2A1FF", "#FF7833"];

// Design: S2-32 Offline. Shown by public/sw.js when a page can't be loaded.
export default function ScreenS232Offline() {
  return (
    <AppScreen className="s-s2-32" background="#FFFFFF" nav="Library">
      <header className="row" style={{ padding: "16px 16px 8px" }}>
        <h1 className="h1" style={{ fontSize: 32 }}>Your library</h1>
      </header>
      <div className="offline-card">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFB27A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18" />
        </svg>
        <div>
          <p><b>You’re offline</b></p>
          <p>This page needs a connection. Everything already saved is safe.</p>
        </div>
      </div>
      <div className="ag3 shared-grid" style={{ padding: "16px 16px 0" }} aria-hidden="true">
        {TILES.map((colour) => <div key={colour} style={{ background: colour }} />)}
      </div>
      <div style={{ padding: 16 }}>
        <TryAgain />
      </div>
    </AppScreen>
  );
}
