import type { ReactNode } from "react";
import { AdminNav } from "@/components/AdminNav";
import type { Staff } from "@/lib/shop";

/** The console's frame: side bar, title and the screen's own content. `screen` picks the design's styles. */
export function Shell({ screen, active, staff, title, actions, children }: {
  screen: string; active: string; staff: Staff; title: string; actions?: ReactNode; children: ReactNode;
}) {
  return (
    <div className={`${screen} admin adm`} style={{ background: "#F2F4EF", display: "flex", position: "relative" }} data-live>
      <div style={{ display: "flex", flexWrap: "wrap", width: "100%", minHeight: "900px" }}>
        <AdminNav active={active} staff={staff} />
        <main className="main">
          <div className="row" style={{ flexWrap: "wrap" }}>
            <h1 className="h1" style={{ fontSize: "32px" }}>{title}</h1>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>{actions}</div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
