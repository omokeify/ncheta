import type { Metadata } from "next";
import { Viewer } from "@/components/cards/Viewer";
import "@/components/cards/cards.css";

export const metadata: Metadata = { title: "A sample Memory Card" };

// The sample the home pages link to, drawn by the same viewer as a real card.
export default function Page() {
  return (
    <Viewer
      template="birthday"
      to="Mama"
      from="Chidi"
      message="Happy 70th, Mama! Seventy years of love, and we’re still learning from you."
      slides={[
        { id: "a", kind: "image", src: "/photos/grandmother.jpg", caption: "Still the heart of the house" },
        { id: "b", kind: "image", src: "/photos/family-group.jpg", caption: "Everyone under one roof" },
        { id: "c", kind: "image", src: "/photos/dance.jpg", caption: "You started the dancing" },
      ]}
      voice={null}
    />
  );
}
