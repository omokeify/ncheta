import { ImageStreamHero } from "@/components/ui/image-stream-hero";

// Sample moments (public/photos/SOURCES.md) between tiles of the Ncheta arch.
const MOMENTS = [
  { src: "/photos/wedding-orange.jpg" },
  { src: "/photos/mother-baby.jpg" },
  { src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22180%22%20height%3D%22250%22%20viewBox%3D%220%200%20180%20250%22%3E%3Crect%20width%3D%22180%22%20height%3D%22250%22%20fill%3D%22%23E3DDFF%22%2F%3E%3Cpath%20d%3D%22M50%20250V120a40%2040%200%200%201%2080%200v130z%22%20fill%3D%22%23243838%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22130%22%20r%3D%2215%22%20fill%3D%22%23FF7833%22%2F%3E%3C%2Fsvg%3E" },
  { src: "/photos/graduate.jpg" },
  { src: "/photos/grandmother.jpg" },
  { src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22180%22%20height%3D%22250%22%20viewBox%3D%220%200%20180%20250%22%3E%3Crect%20width%3D%22180%22%20height%3D%22250%22%20fill%3D%22%23B2FA63%22%2F%3E%3Cpath%20d%3D%22M50%20250V120a40%2040%200%200%201%2080%200v130z%22%20fill%3D%22%23243838%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22130%22%20r%3D%2215%22%20fill%3D%22%23FF7833%22%2F%3E%3C%2Fsvg%3E" },
  { src: "/photos/wedding-yoruba.jpg" },
  { src: "/photos/family-group.jpg" },
  { src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22180%22%20height%3D%22250%22%20viewBox%3D%220%200%20180%20250%22%3E%3Crect%20width%3D%22180%22%20height%3D%22250%22%20fill%3D%22%23FF7833%22%2F%3E%3Cpath%20d%3D%22M50%20250V120a40%2040%200%200%201%2080%200v130z%22%20fill%3D%22%23243838%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22130%22%20r%3D%2215%22%20fill%3D%22%23B2FA63%22%2F%3E%3C%2Fsvg%3E" },
];

/** A passing stream of memories, for a library with nothing in it yet. Decoration only. */
export function MemoryStream() {
  return <ImageStreamHero images={MOMENTS} speed={24} axis={50} className="memory-stream" cardClassName="memory-card" />;
}
