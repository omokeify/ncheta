import { switchTemplate } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { TemplatePreview } from "@/components/admin/TemplatePreview";
import { Shell } from "@/components/admin/Shell";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { TEMPLATES, type TemplateId } from "@/components/studio/model";
import type { Staff } from "@/lib/shop";
import "@/components/studio/studio.css";

// Design: A-07 Templates
export default function ScreenA07Templates({ staff, off }: { staff: Staff; off: string[] }) {
  return (
    <Shell screen="s-a-07" active="Templates" staff={staff} title="Templates">
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <p className="p">
        Templates that are off can’t be chosen for a book. Books already using one keep it. New templates are added to the app itself.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px", alignItems: "start" }}>
        {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => {
          const t = TEMPLATES[id];
          const on = !off.includes(id);
          return (
            <div className="kpi adm-card" style={{ gap: "12px" }} key={id}>
              <div style={{ opacity: on ? 1 : 0.4 }}><TemplatePreview id={id} /></div>
              <div className="row">
                <div>
                  <p style={{ margin: 0, fontWeight: 700 }}>{t.name}</p>
                  <p className="mono" style={{ margin: "2px 0 0", color: "#5B6767" }}>{t.categories.join(" · ")}</p>
                </div>
                <AdminForm action={switchTemplate} className="adm-form quiet">
                  <input type="hidden" name="template" value={id} />
                  <input type="hidden" name="on" value={on ? "no" : "yes"} />
                  <button type="submit" className={on ? "toggle on" : "toggle"} role="switch" aria-checked={on} aria-label={`${t.name} available`} style={{ border: 0, padding: 0, cursor: "pointer" }} />
                </AdminForm>
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
