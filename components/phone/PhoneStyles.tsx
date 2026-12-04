// The stylesheets every phone-designer page needs: the page drawing, its lettering and the phone layout.
import { FONT_STYLESHEET } from "@/components/studio/assets";
import "@/components/studio/studio.css";
import "./phone.css";

export function PhoneStyles() {
  return <link rel="stylesheet" href={FONT_STYLESHEET} precedence="default" />;
}
