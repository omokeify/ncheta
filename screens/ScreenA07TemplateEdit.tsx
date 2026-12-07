import { Shell } from "@/components/admin/Shell";
import { TemplateEditor } from "@/components/admin/TemplateEditor";
import { FONT_STYLESHEET } from "@/components/studio/assets";
import type { Template } from "@/components/studio/model";
import type { Staff } from "@/lib/shop";
import "@/components/studio/studio.css";

// Design: A-07 Templates (making one)
export default function ScreenA07TemplateEdit({ staff, id, template }: { staff: Staff; id?: string; template?: Template }) {
  return (
    <Shell screen="s-a-07" active="Templates" staff={staff} title={id ? "Change template" : "New template"} actions={<a className="btn2" href="/admin/templates">← Back to templates</a>}>
      <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />
      <TemplateEditor id={id} initial={template} />
    </Shell>
  );
}
