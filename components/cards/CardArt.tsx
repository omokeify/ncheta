import type { Template } from "@/lib/cards";

/** A small drawing of a card's front. */
export function CardArt({ template, src }: { template: Template; src?: string | null }) {
  return (
    <span className="cards-art" style={{ background: template.colour }} aria-hidden="true">
      <span className="mono">{template.name}</span>
      <span className="cards-arch" style={{ background: template.accent }}>
        {src ? <img src={src} alt="" loading="lazy" /> : null}
      </span>
      <strong>{template.greeting}</strong>
    </span>
  );
}
