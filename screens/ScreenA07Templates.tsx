import { switchTemplate } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { TEMPLATES, type TemplateId } from "@/components/studio/model";
import type { Staff } from "@/lib/shop";

// Design: A-07 Templates
export default function ScreenA07Templates({ staff, off }: { staff: Staff; off: string[] }) {
  return (
    <Shell screen="s-a-07" active="Templates" staff={staff} title="Templates">
      <p className="p">
        Templates that are off can’t be chosen for a book. Books already using one keep it. New templates are added to the app itself.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
        {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => {
          const t = TEMPLATES[id];
          const on = !off.includes(id);
          return (
            <div className="kpi" style={{ gap: "12px" }} key={id}>
              <div style={{ aspectRatio: "4/3", borderRadius: "8px", background: t.cover, border: "1px solid #D9DDD6", display: "flex", alignItems: "flex-end", padding: "12px", boxSizing: "border-box", opacity: on ? 1 : 0.4 }}>
                <span className="arch" style={{ width: "40px", height: "54px", background: t.arch }} />
              </div>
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
