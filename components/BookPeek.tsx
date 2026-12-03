"use client";

import { useState, type ReactNode } from "react";
import "./book-peek.css";

const PHOTOS = {
  wedding: [["designer-couple", "50% 30%"], ["wedding-hands"], ["wedding-yoruba", "50% 55%"]],
  owambe: [["dance", "50% 65%"], ["headwrap"], ["party", "50% 30%"]],
  december: [["family", "50% 35%"], ["dance", "50% 65%"], ["family-group", "50% 24%"]],
  lagos: [["woman-phone", "45% 30%"], ["designer-couple", "50% 30%"], ["party", "50% 30%"]],
  naming: [["baby-hand"], ["family", "50% 35%"], ["mother-baby", "50% 25%"]],
  birthday: [["family-group", "50% 24%"], ["party", "50% 30%"], ["grandmother", "50% 30%"]],
  memory: [["family", "50% 35%"], ["family-group", "50% 24%"], ["grandfather", "50% 30%"]],
  graduation: [["family-group", "50% 24%"], ["party", "50% 30%"], ["graduate", "50% 30%"]],
};

export type PeekName = keyof typeof PHOTOS;

/** A closed book (the children) that opens into a photo spread: on hover with a mouse or trackpad, on tap with a finger. */
export function BookPeek({ name, label, children }: { name: PeekName; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [first, second, third] = PHOTOS[name];

  return (
    <div
      className="peek"
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={`Look inside: ${label}`}
      // Follow the pointer actually in use: touch-screen laptops can report "no hover" even with a mouse.
      onPointerEnter={(e) => e.pointerType !== "touch" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType !== "touch" && setOpen(false)}
      onPointerUp={(e) => e.pointerType === "touch" && setOpen(!open)}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        setOpen(!open);
      }}
      onBlur={() => setOpen(false)}
    >
      <div className="peek-shut">{children}</div>
      <div className="peek-open" aria-hidden>
        {[[first, second], [third]].map((page, i) => (
          <div key={i} className="peek-page">
            {page.map(([photo, position]) => (
              <div key={photo}>
                <img src={`/photos/${photo}.jpg`} alt="" loading="lazy" style={position ? { objectPosition: position } : undefined} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
