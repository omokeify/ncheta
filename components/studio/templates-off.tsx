// The templates the team has switched off, and the ones it has made, for the pages where a book is designed or started.
import type { ReactNode } from "react";
import { teamTemplates } from "@/lib/server/shop/templates";
import { TemplatesProvider } from "./templates-context";

export async function TemplatesOff({ off, children }: { off: string[]; children: ReactNode }) {
  const team = await teamTemplates().catch(() => ({}));
  return <TemplatesProvider off={off} team={team}>{children}</TemplatesProvider>;
}
