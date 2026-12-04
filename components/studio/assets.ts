// Patterns, fonts and stickers the Studio offers.
// Patterns are drawn here, for Ncheta. Fonts are from Google Fonts (SIL Open Font License).
// Stickers are Fluent Emoji (MIT): public/stickers/LICENSE.txt.

/* ---------- Background patterns ---------- */

type Pattern = { name: string; size: [number, number]; art: (ink: string) => string };

const stroke = (ink: string, d: string, width = 2) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width}"/>`;
const fill = (ink: string, d: string) => `<path d="${d}" fill="${ink}"/>`;
const dot = (ink: string, x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/>`;
const ring = (ink: string, x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ink}" stroke-width="1.5"/>`;

export const PATTERNS = {
  dots: { name: "Dots", size: [20, 20], art: (c) => dot(c, 10, 10, 2.2) },
  stripes: { name: "Stripes", size: [16, 16], art: (c) => fill(c, "M0 0h6v16H0z") },
  grid: { name: "Grid", size: [24, 24], art: (c) => stroke(c, "M24 0H0v24", 1) },
  chevron: { name: "Chevron", size: [28, 18], art: (c) => stroke(c, "M0 14L14 4l14 10", 3) },
  waves: { name: "Waves", size: [40, 18], art: (c) => stroke(c, "M0 9q10-9 20 0t20 0") },
  arches: { name: "Arches", size: [32, 32], art: (c) => stroke(c, "M4 32V18a12 12 0 0 1 24 0v14M11 32V19a5 5 0 0 1 10 0v13") },
  adire: { name: "Adire circles", size: [44, 44], art: (c) => ring(c, 22, 22, 14) + ring(c, 22, 22, 8) + dot(c, 22, 22, 2.5) + dot(c, 0, 0, 3) + dot(c, 44, 0, 3) + dot(c, 0, 44, 3) + dot(c, 44, 44, 3) },
  ankara: { name: "Ankara petals", size: [40, 40], art: (c) => fill(c, "M20 4q7 8 0 16-7-8 0-16zM20 36q-7-8 0-16 7 8 0 16zM4 20q8-7 16 0-8 7-16 0zM36 20q-8 7-16 0 8-7 16 0z") },
  kente: { name: "Kente blocks", size: [48, 48], art: (c) => fill(c, "M0 0h24v4H0zM0 9h24v4H0zM0 18h24v4H0zM24 24h4v24h-4zM33 24h4v24h-4zM42 24h4v24h-4zM28 4h16v16H28zM4 28h16v16H4z") },
  asooke: { name: "Aso-oke", size: [30, 12], art: (c) => fill(c, "M0 0h3v12H0zM7 0h1v12H7zM12 0h8v12h-8zM25 0h1v12h-1z") },
  uli: { name: "Uli marks", size: [48, 48], art: (c) => stroke(c, "M8 20v-6a6 6 0 0 1 12 0v6M30 8v14M36 8v14M14 30v12M32 44v-6a6 6 0 0 1 12 0v6", 2.5) + dot(c, 42, 15, 3) + dot(c, 24, 36, 3) },
  confetti: { name: "Confetti", size: [60, 60], art: (c) => fill(c, "M8 10l7-3 2 4-7 3zM40 6l4 6-4 2-4-6zM24 28h8v3h-8zM50 34l3 8-4 1-3-8zM10 44l7 4-2 4-7-4zM34 50l8-2 1 4-8 2z") + dot(c, 30, 14, 2) + dot(c, 14, 28, 2) + dot(c, 46, 22, 2) },
  hearts: { name: "Hearts", size: [32, 32], art: (c) => fill(c, "M16 23c-12-8-5-17 0-10 5-7 12 2 0 10z") },
  diamonds: { name: "Diamonds", size: [24, 24], art: (c) => fill(c, "M12 5l7 7-7 7-7-7z") },
  triangles: { name: "Triangles", size: [28, 24], art: (c) => fill(c, "M14 4l9 16H5z") },
  scales: { name: "Scales", size: [32, 16], art: (c) => stroke(c, "M0 16a16 16 0 0 1 32 0M-16 8a16 16 0 0 1 32 0M16 8a16 16 0 0 1 32 0", 1.5) },
  plaid: { name: "Plaid", size: [36, 36], art: (c) => fill(c, "M0 0h10v36H0zM0 0h36v10H0zM22 0h2v36h-2zM0 22h36v2H0z") },
  crosses: { name: "Crosses", size: [24, 24], art: (c) => stroke(c, "M12 7v10M7 12h10", 2) },
  stars: { name: "Stars", size: [36, 36], art: (c) => fill(c, "M18 8l3 7 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z") },
  leaves: { name: "Leaves", size: [40, 40], art: (c) => fill(c, "M6 18Q6 6 18 6 18 18 6 18zM34 22q0 12-12 12 0-12 12-12z") },
  rings: { name: "Linked rings", size: [36, 24], art: (c) => ring(c, 13, 12, 8) + ring(c, 23, 12, 8) },
  basket: { name: "Basket weave", size: [32, 32], art: (c) => fill(c, "M1 2h14v4H1zM1 10h14v4H1zM18 1h4v14h-4zM26 1h4v14h-4zM2 17h4v14H2zM10 17h4v14h-4zM17 18h14v4H17zM17 26h14v4H17z") },
} satisfies Record<string, Pattern>;

export type PatternId = keyof typeof PATTERNS;

/** A repeating pattern, drawn faintly in the chosen ink, or in dark or light to suit the colour beneath. */
export function patternImage(id: PatternId, dark: boolean, ink?: string) {
  const { size, art } = PATTERNS[id];
  const [w, h] = size;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g opacity="${ink ? 0.6 : dark ? 0.22 : 0.13}">${art(ink ?? (dark ? "#FFFFFF" : "#000000"))}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* ---------- Fonts ---------- */

type Font = {
  name: string;
  family: string;
  weight: number;
  group: (typeof FONT_GROUPS)[number];
  /** Joined-up lettering, which needs more room between lines. */
  script?: boolean;
  /** Lacks letters such as ọ, ị and ṣ; another font stands in for them. */
  noMarks?: boolean;
};

export const FONT_GROUPS = ["Clean", "Serif", "Script", "Handwriting", "Display"] as const;

const fonts = {
  grotesk: { name: "Modern", family: "'Space Grotesk', system-ui, sans-serif", weight: 700, group: "Clean" },
  nunito: { name: "Soft", family: "'Nunito', system-ui, sans-serif", weight: 800, group: "Clean" },
  montserrat: { name: "Montserrat", family: "'Montserrat', system-ui, sans-serif", weight: 700, group: "Clean" },
  raleway: { name: "Raleway", family: "'Raleway', system-ui, sans-serif", weight: 700, group: "Clean" },
  josefin: { name: "Josefin", family: "'Josefin Sans', system-ui, sans-serif", weight: 600, group: "Clean" },
  quicksand: { name: "Rounded", family: "'Quicksand', system-ui, sans-serif", weight: 700, group: "Clean" },
  worksans: { name: "Work Sans", family: "'Work Sans', system-ui, sans-serif", weight: 600, group: "Clean" },
  poppins: { name: "Poppins", family: "'Poppins', system-ui, sans-serif", weight: 600, group: "Clean", noMarks: true },
  playfair: { name: "Classic", family: "'Playfair Display', Georgia, serif", weight: 700, group: "Serif" },
  cormorant: { name: "Elegant", family: "'Cormorant Garamond', Georgia, serif", weight: 600, group: "Serif" },
  dmserif: { name: "Editorial", family: "'DM Serif Display', Georgia, serif", weight: 400, group: "Serif", noMarks: true },
  lora: { name: "Lora", family: "'Lora', Georgia, serif", weight: 600, group: "Serif" },
  garamond: { name: "Garamond", family: "'EB Garamond', Georgia, serif", weight: 600, group: "Serif" },
  fraunces: { name: "Fraunces", family: "'Fraunces', Georgia, serif", weight: 600, group: "Serif" },
  upright: { name: "Upright", family: "'Cormorant Upright', Georgia, serif", weight: 600, group: "Serif" },
  cinzel: { name: "Engraved", family: "'Cinzel', Georgia, serif", weight: 700, group: "Serif", noMarks: true },
  marcellus: { name: "Marcellus", family: "'Marcellus', Georgia, serif", weight: 400, group: "Serif", noMarks: true },
  baskerville: { name: "Baskerville", family: "'Libre Baskerville', Georgia, serif", weight: 700, group: "Serif", noMarks: true },
  script: { name: "Wedding script", family: "'Great Vibes', cursive", weight: 400, group: "Script", script: true },
  dancing: { name: "Handwritten", family: "'Dancing Script', cursive", weight: 700, group: "Script", script: true },
  allura: { name: "Allura", family: "'Allura', cursive", weight: 400, group: "Script", script: true },
  alexbrush: { name: "Brush", family: "'Alex Brush', cursive", weight: 400, group: "Script", script: true },
  pinyon: { name: "Calligraphy", family: "'Pinyon Script', cursive", weight: 400, group: "Script", script: true },
  stylescript: { name: "Signature", family: "'Style Script', cursive", weight: 400, group: "Script", script: true },
  parisienne: { name: "Parisienne", family: "'Parisienne', cursive", weight: 400, group: "Script", script: true, noMarks: true },
  sacramento: { name: "Sacramento", family: "'Sacramento', cursive", weight: 400, group: "Script", script: true, noMarks: true },
  pacifico: { name: "Pacifico", family: "'Pacifico', cursive", weight: 400, group: "Script", script: true },
  charm: { name: "Charm", family: "'Charm', cursive", weight: 700, group: "Script", script: true },
  caveat: { name: "Notes", family: "'Caveat', cursive", weight: 600, group: "Handwriting", noMarks: true },
  patrick: { name: "Print hand", family: "'Patrick Hand', cursive", weight: 400, group: "Handwriting" },
  amatic: { name: "Tall hand", family: "'Amatic SC', cursive", weight: 700, group: "Handwriting" },
  kalam: { name: "Kalam", family: "'Kalam', cursive", weight: 700, group: "Handwriting", noMarks: true },
  indie: { name: "Indie", family: "'Indie Flower', cursive", weight: 400, group: "Handwriting", noMarks: true },
  bebas: { name: "Poster", family: "'Bebas Neue', Impact, sans-serif", weight: 400, group: "Display", noMarks: true },
  anton: { name: "Headline", family: "'Anton', Impact, sans-serif", weight: 400, group: "Display" },
  oswald: { name: "Oswald", family: "'Oswald', Impact, sans-serif", weight: 600, group: "Display" },
  lobster: { name: "Retro", family: "'Lobster', cursive", weight: 400, group: "Display" },
  alfa: { name: "Slab", family: "'Alfa Slab One', Georgia, serif", weight: 400, group: "Display" },
  abril: { name: "Magazine", family: "'Abril Fatface', Georgia, serif", weight: 400, group: "Display", noMarks: true },
  baloo: { name: "Bubbly", family: "'Baloo 2', system-ui, sans-serif", weight: 700, group: "Display" },
  fredoka: { name: "Playful", family: "'Fredoka', system-ui, sans-serif", weight: 600, group: "Display", noMarks: true },
  bungee: { name: "Blocks", family: "'Bungee', Impact, sans-serif", weight: 400, group: "Display" },
} satisfies Record<string, Font>;

export type FontId = keyof typeof fonts;

export const FONTS: Record<FontId, Font> = fonts;

const FAMILIES = [
  "Nunito:wght@800",
  "Montserrat:wght@700",
  "Raleway:wght@700",
  "Josefin+Sans:wght@600",
  "Quicksand:wght@700",
  "Work+Sans:wght@600",
  "Poppins:wght@600",
  "Playfair+Display:wght@700",
  "Cormorant+Garamond:wght@600",
  "DM+Serif+Display",
  "Lora:wght@600",
  "EB+Garamond:wght@600",
  "Fraunces:wght@600",
  "Cormorant+Upright:wght@600",
  "Cinzel:wght@700",
  "Marcellus",
  "Libre+Baskerville:wght@700",
  "Great+Vibes",
  "Dancing+Script:wght@700",
  "Allura",
  "Alex+Brush",
  "Pinyon+Script",
  "Style+Script",
  "Parisienne",
  "Sacramento",
  "Pacifico",
  "Charm:wght@700",
  "Caveat:wght@600",
  "Patrick+Hand",
  "Amatic+SC:wght@700",
  "Kalam:wght@700",
  "Indie+Flower",
  "Bebas+Neue",
  "Anton",
  "Oswald:wght@600",
  "Lobster",
  "Alfa+Slab+One",
  "Abril+Fatface",
  "Baloo+2:wght@700",
  "Fredoka:wght@600",
  "Bungee",
];

export const FONT_STYLESHEET = `https://fonts.googleapis.com/css2?${FAMILIES.map((f) => `family=${f}`).join("&")}&display=swap`;

/* ---------- Stickers ---------- */

export const STICKERS = {
  Wedding: ["ring", "wedding", "bouquet", "red-heart", "heart-with-ribbon", "two-hearts", "sparkling-heart", "clinking-glasses", "dove", "church", "mosque", "ribbon", "gem-stone", "person-with-veil", "person-in-tuxedo", "love-letter", "growing-heart", "beating-heart", "revolving-hearts", "heart-with-arrow", "kiss-mark", "bottle-with-popping-cork", "wine-glass", "shortcake", "high-heeled-shoe", "lipstick"],
  Party: ["balloon", "birthday-cake", "party-popper", "confetti-ball", "wrapped-gift", "crown", "graduation-cap", "trophy", "glowing-star", "sparkles", "musical-notes", "long-drum", "fireworks", "sparkler", "mirror-ball", "cupcake", "lollipop", "candy", "doughnut", "tropical-drink", "microphone", "guitar", "saxophone", "trumpet", "drum", "maracas", "headphone", "clapping-hands", "woman-dancing", "man-dancing"],
  Baby: ["baby", "baby-bottle", "teddy-bear", "footprints", "rainbow", "butterfly", "duck", "rabbit-face", "elephant", "giraffe", "lion", "unicorn", "nest-with-eggs", "hatching-chick", "paw-prints", "kite", "yo-yo", "puzzle-piece"],
  School: ["books", "open-book", "pencil", "backpack", "school", "memo", "scroll", "1st-place-medal", "sports-medal", "military-medal", "light-bulb", "rocket", "briefcase", "globe-showing-europe-africa"],
  Nature: ["cherry-blossom", "hibiscus", "sunflower", "rose", "tulip", "herb", "palm-tree", "sun", "crescent-moon", "blossom", "lotus", "hyacinth", "four-leaf-clover", "maple-leaf", "fallen-leaf", "leaf-fluttering-in-wind", "seedling", "deciduous-tree", "cactus", "star", "shooting-star", "cloud", "water-wave", "mountain", "snow-capped-mountain", "volcano", "bird", "peacock", "parrot", "flamingo", "honeybee", "lady-beetle"],
  Food: ["pot-of-food", "shallow-pan-of-food", "cooked-rice", "poultry-leg", "meat-on-bone", "hot-pepper", "coconut", "banana", "mango", "pineapple", "watermelon", "avocado", "bread", "teacup-without-handle", "beverage-box", "fork-and-knife-with-plate"],
  Faith: ["folded-hands", "candle", "latin-cross", "prayer-beads", "place-of-worship", "star-and-crescent", "kaaba", "baby-angel", "om", "menorah", "star-of-david", "wheel-of-dharma", "peace-symbol"],
  Travel: ["airplane", "airplane-departure", "world-map", "compass", "luggage", "passport-control", "automobile", "bus", "motor-scooter", "bicycle", "ship", "sailboat", "beach-with-umbrella", "desert-island", "camping", "tent", "statue-of-liberty", "cityscape", "sunset", "night-with-stars", "umbrella-on-ground", "sunglasses"],
  Life: ["camera-with-flash", "house", "house-with-garden", "film-frames", "movie-camera", "television", "mobile-phone", "telephone-receiver", "envelope", "calendar", "spiral-calendar", "alarm-clock", "hourglass-done", "key", "artist-palette", "soccer-ball", "basketball", "video-game", "dog-face", "cat-face", "fire", "hundred-points", "thumbs-up", "raising-hands", "handshake", "flexed-biceps"],
} as const;

export const stickerSrc = (name: string) => `/stickers/${name}.svg`;
export const stickerName = (name: string) => name.replace(/-/g, " ");
