"use client";

// Keeps the offline page ready, and says so inside the app when the connection drops.
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useUploads } from "./library/upload-queue";

const watch = (changed: () => void) => {
  window.addEventListener("online", changed);
  window.addEventListener("offline", changed);
  return () => {
    window.removeEventListener("online", changed);
    window.removeEventListener("offline", changed);
  };
};

export const useOnline = () => useSyncExternalStore(watch, () => navigator.onLine, () => true);

export function OfflineBanner() {
  const online = useOnline();
  const path = usePathname();
  const waiting = useUploads().items.filter((i) => i.status === "waiting" || i.status === "saving").length;

  useEffect(() => {
    // Not while developing, where a kept copy would hide changes.
    if (process.env.NODE_ENV === "production") navigator.serviceWorker?.register("/sw.js").catch(() => {});
  }, []);

  if (online || path === "/offline") return null;
  return (
    <div className="offline-banner" role="status">
      <b>You’re offline</b>
      <span>
        {waiting
          ? `${waiting} ${waiting === 1 ? "file is" : "files are"} waiting. Keep Ncheta open and ${waiting === 1 ? "it" : "they"}’ll upload when you’re back online.`
          : "Some things won’t work until you’re back online."}
      </span>
    </div>
  );
}

/** The button on the offline page. Goes back by itself once the connection returns. */
export function TryAgain() {
  const retry = () => {
    const from = new URLSearchParams(location.search).get("from");
    // Only a path on this site.
    const here = from && new URL(from, location.origin).origin === location.origin;
    location.assign(here ? from : "/library");
  };
  useEffect(() => {
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, []);
  return <button type="button" className="cta" onClick={retry}>Try again</button>;
}
