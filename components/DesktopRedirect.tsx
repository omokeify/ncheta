"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Sends wide screens to the desktop version of a phone page. */
export function DesktopRedirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) router.replace(to);
  }, [router, to]);
  return null;
}
