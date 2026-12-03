import type { ReactNode } from "react";
import { DemoQR } from "./DemoQR";
import { Icon } from "./ds";
import { Pic } from "./Pic";

function Card({ area, title, text, children }: { area: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className={`feat feat-${area}`}>
      <div className="feat-art shot">{children}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

/** Homepage "Every memory. One safe place.": each feature shown happening on a photo. */
export function FeatureCards() {
  return (
    <div className="feats">
      <Card area="designer" title="Book designer" text="Templates that fill themselves. Tap to swap, crop and caption.">
        <div className="feat-spread">
          <div className="shot">
            <Pic name="designer-couple" pos="50% 30%" />
            <span className="feat-crop" aria-hidden><i /><i /><i /><i /></span>
          </div>
          <div className="shot"><Pic name="wedding-hands" pos="45% 50%" /></div>
        </div>
        <span className="feat-chip feat-bl">Caption: The day we said yes</span>
      </Card>
      <Card area="save" title="Auto-save uploads" text="Every photo and video saves the moment it uploads. No save button.">
        <Pic name="phone-photo" pos="50% 35%" />
        <span className="feat-chip feat-tr feat-lime"><Icon name="check" size={14} /> Saved</span>
      </Card>
      <Card area="cards" title="Memory Cards" text="Photos, videos and voice notes, shared as a QR code or link.">
        <Pic name="grandfather" pos="50% 25%" />
        <span className="feat-chip feat-bl">▶ 0:42 voice note</span>
      </Card>
      <Card area="albums" title="Family albums" text="Invite family by link to view or add their own photos.">
        <Pic name="family-group" pos="50% 45%" />
        <span className="feat-chip feat-bl feat-lime">+4 photos added</span>
      </Card>
      <Card area="qr" title="QR reprint" text="Every book links to its digital copy. Reprint without redesigning.">
        <div className="feat-book">
          <div className="shot"><Pic name="designer-couple" pos="50% 35%" /></div>
          <span>Ada &amp; Emeka</span>
        </div>
        <div className="feat-scan">
          <DemoQR path="/book" label="Open the demo book page" size={104} />
        </div>
      </Card>
      <Card area="whatsapp" title="WhatsApp updates" text="Order and delivery news where you already are.">
        <Pic name="woman-phone" pos="40% 30%" />
        <span className="feat-bubble">Your book is on the way 📦</span>
      </Card>
    </div>
  );
}
