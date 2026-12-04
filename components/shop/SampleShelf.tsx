"use client";

import { useRouter } from "next/navigation";
import JournalSpreadCarousel, { type JournalSpread } from "@/components/ui/journal-spread-carousel";

// Sample pages for a shelf with nothing on it yet. Photos: public/photos/SOURCES.md
const at = (name: string) => `/photos/${name}.jpg`;

const SPREADS: JournalSpread[] = [
  {
    label: "The wedding",
    image: at("wedding-dance"),
    alt: "A couple dancing at their reception",
    prints: [{ src: at("wedding-hands"), x: 6, y: 10, w: 21, rotate: -6, caption: "I do" }],
    notes: [{ x: 66, y: 66, w: 28, rotate: 2, title: "14.02.2027", body: "Enugu. Nobody sat down all night." }],
  },
  {
    label: "The family",
    image: at("family-group"),
    alt: "A family sitting together for a portrait",
    prints: [{ src: at("headwrap"), x: 72, y: 46, w: 21, rotate: 5, tape: true }],
    notes: [{ x: 5, y: 68, w: 28, rotate: -2, title: "All of us", body: "First time in one room since 2019." }],
  },
  {
    label: "Mama at 70",
    image: at("party"),
    alt: "Guests celebrating at a party",
    prints: [{ src: at("grandmother"), x: 7, y: 9, w: 23, rotate: -4, caption: "Mama" }],
    notes: [{ x: 60, y: 8, w: 33, rotate: 2, title: "Seventy", body: "She danced longer than we did." }],
  },
  {
    label: "New arrival",
    image: at("mother-baby"),
    alt: "A mother holding her baby",
    prints: [{ src: at("baby-hand"), x: 71, y: 50, w: 21, rotate: 6, caption: "so small" }],
    notes: [{ x: 6, y: 9, w: 27, rotate: -3, title: "Hello, Ada", body: "Eight days old." }],
  },
  {
    label: "Graduation",
    paper: "#E3DDFF",
    prints: [
      { src: at("graduate"), x: 9, y: 11, w: 25, rotate: -4, caption: "she did it" },
      { src: at("grandfather"), x: 38, y: 40, w: 21, rotate: 5, caption: "proud" },
      { src: at("wedding-orange"), x: 64, y: 10, w: 22, rotate: 3, tape: true },
    ],
    notes: [{ x: 62, y: 66, w: 31, rotate: -2, title: "Kept", body: "Every page, for the next one to open." }],
  },
];

/** A sample book that turns its own pages until someone touches it. */
export function SampleShelf() {
  const router = useRouter();
  return (
    <div className="sample-shelf">
      <JournalSpreadCarousel
        spreads={SPREADS}
        title="Ada & Emeka"
        meta="A sample book"
        height="clamp(380px, 56vh, 520px)"
        initialIndex={2}
        actions={["add"]}
        onAction={() => router.push("/create")}
      />
    </div>
  );
}
