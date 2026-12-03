"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

/**
 * A scannable QR code for a demo page on whichever address the site is being viewed at.
 * Clicking it opens the same page.
 */
export function DemoQR({ path, label, size = 96 }: { path: string; label: string; size?: number }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.origin + path), [path]);
  return (
    <Link href={path} aria-label={label} style={{ display: "block", flex: "none", width: size, height: size, padding: 8, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 12 }}>
      {url ? <QRCodeSVG value={url} level="M" size={size - 16} style={{ display: "block" }} /> : null}
    </Link>
  );
}
