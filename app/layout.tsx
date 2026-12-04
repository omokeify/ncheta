import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { Behaviours } from "@/components/Behaviours";
import { OfflineBanner } from "@/components/Offline";
import "./design.css";
import "./screens.css";
import "./responsive.css";
import "./library.css";
import "./shop.css";

export const metadata: Metadata = {
  title: { default: "Ncheta: memory, kept", template: "%s · Ncheta" },
  description: "Turn your photos into printed books you can hold, with a safe digital copy for reprints.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#243838" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=Space+Mono:wght@400;700&display=swap" />
      </head>
      <body>
        <AnnouncementBanner />
        {children}
        <Behaviours />
        <OfflineBanner />
      </body>
    </html>
  );
}
