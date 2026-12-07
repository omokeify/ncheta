import { deleteTemplate, switchTemplate } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { TemplatePreview } from "@/components/admin/TemplatePreview";
import { Shell } from "@/components/admin/Shell";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import { TEMPLATES, type Template, type TemplateId } from "@/components/studio/model";
import type { TeamTemplate } from "@/lib/server/shop/templates";
import type { Staff } from "@/lib/shop";
import "@/components/studio/studio.css";

// Design: A-07 Templates
export default function ScreenA07Templates({ staff, off, made }: { staff: Staff; off: string[]; made: TeamTemplate[] }) {
  const all: { id: string; t: Template; own?: TeamTemplate; on: boolean }[] = [
    ...made.map((m) => ({ id: m.id, t: m.template, own: m, on: m.on })),
    ...(Object.keys(TEMPLATES) as TemplateId[]).map((id) => ({ id, t: TEMPLATES[id], on: !off.includes(id) })),
  ];
  return (
    <Shell screen="s-a-07" active="Templates" staff={staff} title="Templates">
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <p className="p">
        Templates that are off can’t be chosen for a book. Books already using one keep it.
      </p>
      <p><a className="btn" href="/admin/templates/edit">Make a new template</a></p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px", alignItems: "start" }}>
        {all.map(({ id, t, own, on }) => {
          return (
            <div className="kpi adm-card" style={{ gap: "12px" }} key={id}>
              <div style={{ opacity: on ? 1 : 0.4 }}><TemplatePreview id={id} template={own ? t : undefined} /></div>
              <div className="row">
                <div>
                  <p style={{ margin: 0, fontWeight: 700 }}>{t.name}</p>
                  <p className="mono" style={{ margin: "2px 0 0", color: "#5B6767" }}>{t.categories.join(" · ")}{own ? " · made by the team" : ""}</p>
                  {own ? (
                    <div className="adm-row" style={{ margin: "6px 0 0" }}>
                      <a href={`/admin/templates/edit?id=${id}`}>Change</a>
                      <AdminForm action={deleteTemplate} className="adm-form quiet" confirmText={`Delete “${t.name}”? Books already made from it keep their look.`}>
                        <input type="hidden" name="template" value={id} />
                        <button type="submit" className="bare">Delete</button>
                      </AdminForm>
                    </div>
                  ) : null}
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
