/**
 * A stock photo filling its parent (the parent needs the "shot" class).
 * Stand-ins until we have customers' photos; sources are in public/photos/SOURCES.md.
 */
export function Pic({ name, pos }: { name: string; pos?: string }) {
  return <img src={`/photos/${name}.jpg`} alt="" decoding="async" style={pos ? { objectPosition: pos } : undefined} />;
}
