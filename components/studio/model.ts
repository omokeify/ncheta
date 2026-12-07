// The book the Studio edits: pages, layouts, templates and the changes that can be made to them.

import type { FontId, PatternId } from "./assets";

export type Photo = {
  id: string;
  src: string;
  name: string;
  low?: boolean;
  /** A smaller copy, for the places that draw many photos at once. */
  thumb?: string;
};

export type GraphicId = "arch" | "frame" | "uli" | "corners" | "word" | "dot";

export type Page = {
  layout: LayoutId;
  /** One entry per slot. Longer than the layout when photos are waiting, hidden, for a bigger one. */
  photos: (string | null)[];
  caption: string | null;
  bg: string;
  graphics: GraphicId[];
  /** The page’s own QR code, bottom corner. Others are items. */
  qr: boolean;
  /** A smaller shape designed within the page, such as an invitation, in page units. Round it is white paper. */
  board?: { w: number; h: number };
  // Added after the first version, so books saved before then lack them.
  pattern?: PatternId;
  /** Things placed freely on the page, back to front. */
  items?: Item[];
  /** How far the page’s own words and QR code have been moved from where the design puts them. */
  moves?: Partial<Record<Role, Move>>;
  // Colours chosen over the design's own. Absent means the design decides.
  patternColour?: string;
  /** White borders round the layout's photos (polaroid, matted). */
  mountColour?: string;
  cornerColour?: string;
  /** Front cover only: the shape behind and round the cover photo. */
  accent?: string;
  /** Front cover only: the spine, which otherwise follows the front. */
  spineColour?: string;
  /** The page's own QR code. */
  qrColours?: { ink?: string; back?: string };
  /** Lettering of the cover’s date line, title and spine. The caption uses `text`. */
  styles?: Partial<Record<Role, TextStyle>>;
  /** Only in books saved before items existed. See `upgrade`. */
  stickers?: Sticker[];
  /** Only in books saved before decorations were items. See `upgrade`. */
  word?: string;
  text?: TextStyle;
  /** Front cover only. Absent means the template's own. */
  coverStyle?: CoverStyle;
  /** Artwork drawn behind the page, by the team's template. Only an address of ours. */
  art?: string;
};

/** The parts a page has of its own, as opposed to items added to it. */
export type Role = "title" | "kicker" | "spine" | "caption" | "qr";

export type Move = { x: number; y: number; turn: number };

export type ItemKind = "text" | "rect" | "ellipse" | "shape" | "line" | "photo" | "qr" | "sticker" | "mark";

/** Position is the top-left corner before turning, in page units (the page is 400 × 300). A text box's height follows its words. */
export type Item = {
  key: string;
  kind: ItemKind;
  x: number;
  y: number;
  w: number;
  h: number;
  turn: number;
  text?: string;
  style?: TextStyle;
  /** Main colour: of a shape, line, decoration, frame border or QR code. */
  fill?: string;
  /** Background of a QR code or occasion word. */
  back?: string;
  /** For stickers and the Uli line: chosen colours, keyed by the colour drawn. */
  colours?: Record<string, string>;
  opacity?: number;
  photo?: string | null;
  /** Which sticker, shape, line or decoration; for a photo box, the shape it is cut to. */
  name?: string;
  /** A photo box’s border, such as a Polaroid edge. */
  edge?: string;
  /** Held where it is: it cannot be moved, changed or deleted until unlocked. */
  locked?: boolean;
  /** A photo box that began as a layout’s space: choosing another layout takes it back. */
  fromLayout?: boolean;
  /** Drawn beneath the page’s own words, where the layout had it. Cleared when brought forward. */
  under?: boolean;
  /** Mirrored left to right, or top to bottom. */
  flipX?: boolean;
  flipY?: boolean;
  /** Corners rounded as the layout drew them. */
  round?: "arch" | "oval" | "rounded";
  /** How it arrives when the page is opened in the online copy. Printed pages ignore it. */
  motion?: MotionId;
};

export const MOTIONS = [
  { id: "fade", name: "Fade in" },
  { id: "rise", name: "Rise" },
  { id: "slide", name: "Slide in" },
  { id: "zoom", name: "Zoom in" },
  { id: "pop", name: "Pop" },
  { id: "spin", name: "Spin in" },
] as const;
export type MotionId = (typeof MOTIONS)[number]["id"];
export const motionOf = (id: unknown): MotionId | undefined => MOTIONS.find((m) => m.id === id)?.id;

type Sticker = { key: string; name: string; x: number; y: number; size: number; turn: number };

export type TextStyle = {
  font?: FontId;
  size?: "s" | "m" | "l";
  /** Exact size in page units. Wins over `size`. */
  px?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: "left" | "center" | "right";
  colour?: string;
};

/** A page unit is 0.7 mm in print, a little under 2 points. */
export const POINTS_PER_UNIT = 1.984;

/** How a photo sits in its space: the point kept in view (percent) and how far it is zoomed. */
export type Crop = { x: number; y: number; zoom: number; filter?: FilterId };

export const NO_CROP: Crop = { x: 50, y: 50, zoom: 1 };

export const FILTERS = {
  none: { name: "Original", css: "none" },
  mono: { name: "Black & white", css: "grayscale(1)" },
  warm: { name: "Warm", css: "sepia(.25) saturate(1.25)" },
  vintage: { name: "Vintage", css: "sepia(.6) contrast(.95)" },
  bright: { name: "Bright", css: "brightness(1.1) saturate(1.1)" },
} as const;

export type FilterId = keyof typeof FILTERS;

/** `locked`: held as it is in the desktop editor until unlocked. */
export type Spread = { id: string; pages: [Page, Page]; locked?: boolean };

export type Book = {
  title: string;
  kicker: string;
  spine: string;
  template: TemplateId;
  /** The look of a template the team made, kept with the book so it is drawn the same wherever it goes. */
  look?: Template;
  /** Lettering on the cover. Absent means the template's own. */
  font?: FontId;
  /** The cover asked for when the book was made; the order starts with it. */
  binding?: "soft" | "hard";
  /** Keyed by photo, so a crop follows its photo from space to space. */
  crops?: Record<string, Crop>;
  /** Photos chosen for this book, used or not. */
  photoIds: string[];
  /** The first spread is the cover: back on the left, front on the right. */
  spreads: Spread[];
};

export type Side = 0 | 1;

/* ---------- Layouts ---------- */

type Cell = [column: number, row: number, columns?: number, rows?: number];
export type Layout = { group: 0 | 1 | 2 | 3 | 4 | "5+" | "Text"; cols: string; rows: string; cells: Cell[]; bleed?: boolean; shape?: "circle" | "arch" | "polaroid" | "oval" | "rounded" | "matted" };

const layout = (group: Layout["group"], cols: string, rows: string, cells: Cell[], extra: Partial<Layout> = {}): Layout => ({ group, cols, rows, cells, ...extra });

const GRID_2X2: Cell[] = [[1, 1], [2, 1], [1, 2], [2, 2]];
const GRID_3X2: Cell[] = [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]];

export const LAYOUTS = {
  /** No photo spaces at all: everything on the page is placed freely. */
  blank: layout(0, "1fr", "1fr", []),
  full: layout(1, "1fr", "1fr", [[1, 1]]),
  bleed: layout(1, "1fr", "1fr", [[1, 1]], { bleed: true }),
  band: layout(1, "1fr", "1fr 3fr 1fr", [[1, 2]]),
  portrait: layout(1, "1fr 3fr 1fr", "1fr", [[2, 1]]),
  arched: layout(1, "1fr 3fr 1fr", "1fr", [[2, 1]], { shape: "arch" }),
  round: layout(1, "1fr", "1fr", [[1, 1]], { shape: "circle" }),
  polaroid: layout(1, "1fr 4fr 1fr", "1fr", [[2, 1]], { shape: "polaroid" }),
  oval: layout(1, "1fr 3fr 1fr", "1fr", [[2, 1]], { shape: "oval" }),
  rounded: layout(1, "1fr", "1fr", [[1, 1]], { shape: "rounded" }),
  matted: layout(1, "1fr 6fr 1fr", "1fr 6fr 1fr", [[2, 2]], { shape: "matted" }),
  small: layout(1, "1fr 2fr 1fr", "1fr 2fr 1fr", [[2, 2]]),
  panorama: layout(1, "1fr", "1fr 2fr 1fr", [[1, 2]], { bleed: true }),
  halfLeft: layout(1, "1fr 1fr", "1fr", [[1, 1]], { bleed: true }),
  halfRight: layout(1, "1fr 1fr", "1fr", [[2, 1]], { bleed: true }),
  topHalf: layout(1, "1fr", "3fr 2fr", [[1, 1]]),
  pair: layout(2, "1fr 1fr", "1fr", [[1, 1], [2, 1]]),
  stack: layout(2, "1fr", "1fr 1fr", [[1, 1], [1, 2]]),
  wideLeft: layout(2, "2fr 1fr", "1fr", [[1, 1], [2, 1]]),
  bleedPair: layout(2, "1fr 1fr", "1fr", [[1, 1], [2, 1]], { bleed: true }),
  arches: layout(2, "1fr 1fr", "1fr", [[1, 1], [2, 1]], { shape: "arch" }),
  polaroids: layout(2, "1fr 1fr", "1fr 5fr 1fr", [[1, 2], [2, 2]], { shape: "polaroid" }),
  wideRight: layout(2, "1fr 2fr", "1fr", [[1, 1], [2, 1]]),
  tallTop: layout(2, "1fr", "2fr 1fr", [[1, 1], [1, 2]]),
  tallBottom: layout(2, "1fr", "1fr 2fr", [[1, 1], [1, 2]]),
  stagger: layout(2, "1fr 1fr", "1fr 3fr 1fr", [[1, 1, 1, 2], [2, 2, 1, 2]]),
  ovals: layout(2, "1fr 1fr", "1fr 4fr 1fr", [[1, 2], [2, 2]], { shape: "oval" }),
  circles: layout(2, "1fr 1fr", "1fr", [[1, 1], [2, 1]], { shape: "circle" }),
  stackBleed: layout(2, "1fr", "1fr 1fr", [[1, 1], [1, 2]], { bleed: true }),
  mattedPair: layout(2, "1fr 1fr", "1fr 4fr 1fr", [[1, 2], [2, 2]], { shape: "matted" }),
  heroLeft: layout(3, "2fr 1fr", "1fr 1fr", [[1, 1, 1, 2], [2, 1], [2, 2]]),
  heroRight: layout(3, "1fr 2fr", "1fr 1fr", [[1, 1], [2, 1, 1, 2], [1, 2]]),
  heroTop: layout(3, "1fr 1fr", "2fr 1fr", [[1, 1, 2, 1], [1, 2], [2, 2]]),
  columns: layout(3, "1fr 1fr 1fr", "1fr", [[1, 1], [2, 1], [3, 1]]),
  rows: layout(3, "1fr", "1fr 1fr 1fr", [[1, 1], [1, 2], [1, 3]]),
  heroBottom: layout(3, "1fr 1fr", "1fr 2fr", [[1, 1], [2, 1], [1, 2, 2, 1]]),
  heroMiddle: layout(3, "1fr 2fr 1fr", "1fr", [[1, 1], [2, 1], [3, 1]]),
  arches3: layout(3, "1fr 1fr 1fr", "1fr 6fr 1fr", [[1, 2], [2, 2], [3, 2]], { shape: "arch" }),
  polaroids3: layout(3, "1fr 1fr 1fr", "1fr 3fr 1fr", [[1, 2], [2, 2], [3, 2]], { shape: "polaroid" }),
  circles3: layout(3, "1fr 1fr 1fr", "1fr", [[1, 1], [2, 1], [3, 1]], { shape: "circle" }),
  steps3: layout(3, "1fr 1fr 1fr", "1fr 1fr 1fr 1fr", [[1, 1, 1, 2], [2, 2, 1, 2], [3, 3, 1, 2]]),
  bleed3: layout(3, "2fr 1fr", "1fr 1fr", [[1, 1, 1, 2], [2, 1], [2, 2]], { bleed: true }),
  grid4: layout(4, "1fr 1fr", "1fr 1fr", GRID_2X2),
  hero4: layout(4, "1fr 1fr 1fr", "2fr 1fr", [[1, 1, 3, 1], [1, 2], [2, 2], [3, 2]]),
  side4: layout(4, "2fr 1fr", "1fr 1fr 1fr", [[1, 1, 1, 3], [2, 1], [2, 2], [2, 3]]),
  bleed4: layout(4, "1fr 1fr", "1fr 1fr", GRID_2X2, { bleed: true }),
  columns4: layout(4, "1fr 1fr 1fr 1fr", "1fr", [[1, 1], [2, 1], [3, 1], [4, 1]]),
  strip4: layout(4, "1fr 1fr 1fr 1fr", "1fr 2fr 1fr", [[1, 2], [2, 2], [3, 2], [4, 2]]),
  tiles4: layout(4, "3fr 2fr", "2fr 3fr", GRID_2X2),
  windmill4: layout(4, "1fr 1fr 1fr", "1fr 1fr 1fr", [[1, 1, 2, 1], [3, 1, 1, 2], [2, 3, 2, 1], [1, 2, 1, 2]]),
  polaroids4: layout(4, "1fr 1fr", "1fr 1fr", GRID_2X2, { shape: "polaroid" }),
  rounded4: layout(4, "1fr 1fr", "1fr 1fr", GRID_2X2, { shape: "rounded" }),
  mosaic5: layout("5+", "1fr 1fr 1fr 1fr", "1fr 1fr", [[1, 1, 2, 2], [3, 1], [4, 1], [3, 2], [4, 2]]),
  split5: layout("5+", "1fr 1fr 1fr 1fr 1fr 1fr", "1fr 1fr", [[1, 1, 3, 1], [4, 1, 3, 1], [1, 2, 2, 1], [3, 2, 2, 1], [5, 2, 2, 1]]),
  grid6: layout("5+", "1fr 1fr 1fr", "1fr 1fr", GRID_3X2),
  tall6: layout("5+", "1fr 1fr", "1fr 1fr 1fr", [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3]]),
  grid9: layout("5+", "1fr 1fr 1fr", "1fr 1fr 1fr", [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]]),
  centre5: layout("5+", "1fr 2fr 1fr", "1fr 1fr", [[2, 1, 1, 2], [1, 1], [1, 2], [3, 1], [3, 2]]),
  hero6: layout("5+", "1fr 1fr 1fr", "1fr 1fr 1fr", [[1, 1, 2, 2], [3, 1], [3, 2], [1, 3], [2, 3], [3, 3]]),
  hero7: layout("5+", "1fr 1fr 1fr 1fr", "1fr 1fr 1fr", [[2, 1, 2, 3], [1, 1], [1, 2], [1, 3], [4, 1], [4, 2], [4, 3]]),
  grid8: layout("5+", "1fr 1fr 1fr 1fr", "1fr 1fr", [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [4, 2]]),
  grid12: layout("5+", "1fr 1fr 1fr 1fr", "1fr 1fr 1fr", [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [4, 3]]),
  captioned: layout("Text", "1fr", "1fr", [[1, 1]]),
  captionedPair: layout("Text", "1fr 1fr", "1fr", [[1, 1], [2, 1]]),
  captionedArch: layout("Text", "1fr 2fr 1fr", "1fr", [[2, 1]], { shape: "arch" }),
  captionedHalf: layout("Text", "1fr 1fr", "1fr", [[1, 1]]),
  captionedThree: layout("Text", "1fr 1fr 1fr", "1fr", [[1, 1], [2, 1], [3, 1]]),
  captionedGrid: layout("Text", "1fr 1fr", "1fr 1fr", GRID_2X2),
  captionedHero: layout("Text", "2fr 1fr", "1fr 1fr", [[1, 1, 1, 2], [2, 1], [2, 2]]),
  captionedPolaroid: layout("Text", "1fr 3fr 1fr", "1fr", [[2, 1]], { shape: "polaroid" }),
  words: layout("Text", "1fr", "1fr", []),
};

export type LayoutId = keyof typeof LAYOUTS;

export const slotCount = (page: Page) => LAYOUTS[page.layout].cells.length;

/* ---------- Colours and templates ---------- */

export const BACKGROUNDS = [
  "#FFFFFF", "#FAF6EC", "#F2F4EF", "#E9E4DA", "#FFD3BC", "#FF7833", "#C8553D", "#7A1F2B",
  "#FBDAD6", "#F4B8C5", "#E3DDFF", "#B2A1FF", "#4B3F8F", "#D7E8F7", "#1F3A5F", "#0F1B2D",
  "#E5FDCB", "#B2FA63", "#2E6B3A", "#243838", "#F6D77A", "#C99A2E", "#5A3A28", "#111111",
];

/** Whether white lettering reads better than black on this colour. */
export function isDark(colour: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 < 130;
}

export const CATEGORIES = ["Wedding", "Traditional", "Baby", "Birthday", "Graduation", "Memorial", "Travel", "Everyday", "Anniversary", "Faith"] as const;
export type Category = (typeof CATEGORIES)[number];

export type CoverStyle = "arch" | "full" | "frame" | "circle" | "split" | "oval" | "window" | "band" | "column";

export const COVER_STYLES: { id: CoverStyle; name: string }[] = [
  { id: "arch", name: "Arch" },
  { id: "full", name: "Full photo" },
  { id: "frame", name: "Framed" },
  { id: "circle", name: "Circle" },
  { id: "split", name: "Half" },
  { id: "oval", name: "Oval" },
  { id: "window", name: "Window" },
  { id: "band", name: "Band" },
  { id: "column", name: "Side by side" },
];

/** Artwork a team template adds: pictures behind the pages, and where the cover's photo and words sit. */
export type TemplateArt = {
  cover?: string;
  pages?: string[];
  /** Where the cover photo is, in page units (400 × 300). */
  photo?: { x: number; y: number; w: number; h: number; round?: "arch" | "oval" | "rounded" };
  /** How far the cover's title and date line are moved from where the cover shape puts them. */
  title?: { x: number; y: number };
  kicker?: { x: number; y: number };
  /** Colour of the cover's title and date line. */
  ink?: string;
};

export type Template = {
  name: string;
  categories: Category[];
  cover: string;
  arch: string;
  page: string;
  rhythm: LayoutId[];
  style: CoverStyle;
  font: FontId;
  coverPattern?: PatternId;
  pagePattern?: PatternId;
  art?: TemplateArt;
};

const template = (name: string, categories: Category[], colours: [cover: string, arch: string, page: string], style: CoverStyle, font: FontId, rhythm: LayoutId[], extra: Partial<Template> = {}): Template => ({
  name, categories, cover: colours[0], arch: colours[1], page: colours[2], style, font, rhythm, ...extra,
});

export const TEMPLATES: Record<string, Template> = {
  classic: template("Wedding classic", ["Wedding"], ["#FF7833", "#FFFFFF", "#FFFFFF"], "arch", "grotesk", ["heroLeft", "captioned", "pair", "full"]),
  ivory: template("Ivory vows", ["Wedding"], ["#FAF6EC", "#E9E4DA", "#FAF6EC"], "frame", "script", ["portrait", "captionedPair", "heroRight", "bleed"]),
  burgundy: template("Burgundy & gold", ["Wedding", "Traditional"], ["#7A1F2B", "#C99A2E", "#FAF6EC"], "arch", "cormorant", ["arched", "heroTop", "pair", "bleed"]),
  blush: template("Blush garden", ["Wedding", "Birthday"], ["#F4B8C5", "#FFFFFF", "#FFFFFF"], "circle", "dancing", ["round", "mosaic5", "polaroids"], { coverPattern: "ankara" }),
  minimal: template("Minimal white", ["Wedding", "Everyday"], ["#FFFFFF", "#243838", "#FFFFFF"], "arch", "grotesk", ["band", "captioned", "portrait"]),
  owambe: template("Owambe", ["Traditional", "Birthday"], ["#B2A1FF", "#FFFFFF", "#FFFFFF"], "arch", "nunito", ["grid4", "heroTop", "columns", "full"], { coverPattern: "confetti" }),
  asooke: template("Aso-oke", ["Traditional", "Wedding"], ["#1F3A5F", "#C99A2E", "#FAF6EC"], "frame", "playfair", ["heroLeft", "arched", "grid4"], { coverPattern: "asooke" }),
  adire: template("Adire indigo", ["Traditional"], ["#0F1B2D", "#D7E8F7", "#FFFFFF"], "circle", "dmserif", ["bleed", "split5", "pair"], { coverPattern: "adire" }),
  heritage: template("Heritage", ["Traditional", "Everyday"], ["#5A3A28", "#F6D77A", "#E9E4DA"], "split", "playfair", ["captioned", "hero4", "wideLeft"], { coverPattern: "uli" }),
  naming: template("Naming day", ["Baby"], ["#E3DDFF", "#FF7833", "#FFFFFF"], "arch", "nunito", ["full", "heroTop", "captioned"]),
  littleone: template("Little one", ["Baby"], ["#D7E8F7", "#FFFFFF", "#FFFFFF"], "circle", "caveat", ["round", "polaroids", "grid4"], { coverPattern: "dots" }),
  firstyear: template("First year", ["Baby", "Birthday"], ["#FFD3BC", "#FFFFFF", "#FAF6EC"], "frame", "dancing", ["polaroid", "grid6", "captionedPair"], { coverPattern: "hearts" }),
  milestone: template("Milestone", ["Birthday"], ["#111111", "#C99A2E", "#FFFFFF"], "full", "bebas", ["bleed", "grid9", "heroLeft", "captioned"]),
  confetti: template("Confetti", ["Birthday"], ["#F6D77A", "#FFFFFF", "#FFFFFF"], "split", "nunito", ["mosaic5", "grid4", "full"], { coverPattern: "confetti" }),
  graduation: template("Graduation", ["Graduation"], ["#B2FA63", "#243838", "#FFFFFF"], "arch", "grotesk", ["captioned", "grid4", "pair"]),
  scholar: template("Scholar", ["Graduation"], ["#1F3A5F", "#FFFFFF", "#FFFFFF"], "split", "dmserif", ["portrait", "side4", "captionedPair"], { coverPattern: "diamonds" }),
  remembrance: template("In loving memory", ["Memorial"], ["#243838", "#F2F4EF", "#F2F4EF"], "circle", "cormorant", ["portrait", "captioned", "pair"]),
  celebration: template("A life well lived", ["Memorial"], ["#FAF6EC", "#E9E4DA", "#FFFFFF"], "frame", "playfair", ["band", "captionedPair", "heroLeft"], { coverPattern: "arches" }),
  journey: template("Journey", ["Travel", "Everyday"], ["#2E6B3A", "#E5FDCB", "#FFFFFF"], "full", "bebas", ["bleed", "split5", "wideLeft", "rows"]),
  seaside: template("Seaside", ["Travel"], ["#D7E8F7", "#1F3A5F", "#FFFFFF"], "split", "caveat", ["bleedPair", "polaroids", "heroTop"], { coverPattern: "waves" }),
  forest: template("Forest", ["Everyday"], ["#243838", "#B2FA63", "#F2F4EF"], "arch", "grotesk", ["stack", "heroLeft", "full"]),
  scrapbook: template("Scrapbook", ["Everyday", "Travel"], ["#E9E4DA", "#FFFFFF", "#FAF6EC"], "frame", "caveat", ["polaroid", "polaroids", "grid4"], { coverPattern: "grid", pagePattern: "grid" }),
  whitegown: template("White wedding", ["Wedding"], ["#FFFFFF", "#E9E4DA", "#FFFFFF"], "oval", "pinyon", ["matted", "captionedArch", "wideRight", "bleed"]),
  emerald: template("Emerald vows", ["Wedding"], ["#0E4D3A", "#F6D77A", "#FAF6EC"], "window", "cinzel", ["bleed3", "oval", "captionedPair", "mattedPair"], { coverPattern: "leaves" }),
  roseGold: template("Rose gold", ["Wedding", "Anniversary"], ["#FBDAD6", "#FFFFFF", "#FFFFFF"], "column", "allura", ["halfRight", "ovals", "captionedHalf", "heroMiddle"]),
  igbankwu: template("Igba Nkwu", ["Traditional", "Wedding"], ["#7A1F2B", "#F6D77A", "#FAF6EC"], "window", "playfair", ["heroBottom", "captionedHero", "grid4", "bleed"], { coverPattern: "uli" }),
  idana: template("Idana", ["Traditional", "Wedding"], ["#4B3F8F", "#F6D77A", "#FFFFFF"], "oval", "cormorant", ["arches3", "captionedArch", "heroTop", "panorama"], { coverPattern: "asooke" }),
  fatiha: template("Fatiha", ["Traditional", "Wedding", "Faith"], ["#2E6B3A", "#F6D77A", "#FAF6EC"], "arch", "upright", ["arched", "captionedPair", "side4", "matted"], { coverPattern: "diamonds" }),
  kente: template("Royal weave", ["Traditional"], ["#C99A2E", "#243838", "#FAF6EC"], "band", "cinzel", ["bleedPair", "windmill4", "captioned"], { coverPattern: "kente" }),
  ankaraBright: template("Ankara bright", ["Traditional", "Birthday"], ["#C8553D", "#F6D77A", "#FFFFFF"], "circle", "alfa", ["stagger", "mosaic5", "circles", "bleed4"], { coverPattern: "ankara" }),
  lagosNights: template("Lagos nights", ["Birthday", "Everyday"], ["#111111", "#B2A1FF", "#FFFFFF"], "band", "anton", ["panorama", "grid12", "bleed3", "captioned"], { coverPattern: "triangles" }),
  sweet: template("Sweet sixteen", ["Birthday"], ["#F4B8C5", "#FFFFFF", "#FFFFFF"], "window", "pacifico", ["polaroids3", "circles3", "captionedPolaroid", "grid6"], { coverPattern: "stars" }),
  golden: template("Golden jubilee", ["Birthday", "Anniversary"], ["#243838", "#C99A2E", "#FAF6EC"], "oval", "pinyon", ["matted", "captionedHero", "hero6", "bleed"], { coverPattern: "rings" }),
  silver: template("Silver years", ["Anniversary"], ["#E9E4DA", "#FFFFFF", "#FFFFFF"], "column", "garamond", ["oval", "captionedThree", "tiles4", "panorama"], { coverPattern: "scales" }),
  stillUs: template("Still us", ["Anniversary", "Everyday"], ["#7A1F2B", "#FBDAD6", "#FFFFFF"], "full", "script", ["bleed", "mattedPair", "captionedHalf", "grid4"]),
  princess: template("Little princess", ["Baby"], ["#FBDAD6", "#FFFFFF", "#FFFFFF"], "oval", "stylescript", ["oval", "rounded4", "captionedPolaroid", "circles"], { coverPattern: "hearts" }),
  prince: template("Little prince", ["Baby"], ["#1F3A5F", "#F6D77A", "#FFFFFF"], "window", "baloo", ["rounded", "circles3", "captionedGrid", "stack"], { coverPattern: "stars" }),
  firstSteps: template("First steps", ["Baby"], ["#E5FDCB", "#FFFFFF", "#FFFFFF"], "band", "patrick", ["polaroids4", "rounded", "captioned", "grid9"], { coverPattern: "dots" }),
  honours: template("Honours", ["Graduation"], ["#111111", "#C99A2E", "#FAF6EC"], "column", "cinzel", ["halfLeft", "grid8", "captionedHero"]),
  classOf: template("Class of", ["Graduation"], ["#C8553D", "#FFFFFF", "#FFFFFF"], "band", "oswald", ["columns4", "bleed4", "captionedThree", "hero7"], { coverPattern: "stripes" }),
  restInGlory: template("Rest in glory", ["Memorial", "Faith"], ["#FFFFFF", "#E9E4DA", "#FFFFFF"], "oval", "lora", ["oval", "captionedArch", "matted", "captionedPair"]),
  evergreen: template("Evergreen", ["Memorial"], ["#2E6B3A", "#E5FDCB", "#F2F4EF"], "window", "fraunces", ["small", "captionedHalf", "wideLeft", "panorama"], { coverPattern: "leaves" }),
  thanksgiving: template("Thanksgiving", ["Faith", "Everyday"], ["#F6D77A", "#FFFFFF", "#FAF6EC"], "arch", "playfair", ["heroTop", "captionedGrid", "bleed"], { coverPattern: "crosses" }),
  dedication: template("Dedication", ["Faith", "Baby"], ["#D7E8F7", "#FFFFFF", "#FFFFFF"], "circle", "alexbrush", ["round", "captionedPair", "grid4", "matted"]),
  cityBreak: template("City break", ["Travel"], ["#FF7833", "#243838", "#FFFFFF"], "column", "anton", ["columns", "strip4", "halfRight", "grid9"], { coverPattern: "grid" }),
  safari: template("Safari", ["Travel"], ["#5A3A28", "#F6D77A", "#FAF6EC"], "band", "amatic", ["panorama", "heroMiddle", "captioned", "centre5"], { coverPattern: "chevron" }),
  gallery: template("Gallery", ["Everyday"], ["#FFFFFF", "#111111", "#FFFFFF"], "window", "josefin", ["matted", "small", "mattedPair", "topHalf"]),
  family: template("Family album", ["Everyday"], ["#C8553D", "#FAF6EC", "#FAF6EC"], "oval", "lobster", ["tiles4", "captionedPolaroid", "grid6", "stackBleed"], { coverPattern: "plaid" }),
};

/** A built-in template's name, or the id of one the team made. */
export type TemplateId = string;

const team: Record<string, Template> = {};

/** Tells the editing code which templates the team has made. Called as a page is drawn. */
export function registerTemplates(list: Record<string, Template>) {
  for (const key of Object.keys(team)) delete team[key];
  Object.assign(team, list);
}

/** Adds one template without forgetting the others: for a template being made, not yet saved. */
export const addTemplate = (id: string, t: Template) => void (team[id] = t);

export const isBuiltIn = (id: string) => Object.hasOwn(TEMPLATES, id);

/** The template with this name; a plain one if it is gone. */
export const templateById = (id: string): Template => (isBuiltIn(id) ? TEMPLATES[id] : team[id]) ?? TEMPLATES.classic;

/** The look a book is drawn with. A book made from a team template carries its own copy. */
export const lookOf = (book: Pick<Book, "template" | "look">): Template => book.look ?? templateById(book.template);

export const GRAPHICS: { id: GraphicId; name: string }[] = [
  { id: "arch", name: "Arch" },
  { id: "frame", name: "Arch frame" },
  { id: "uli", name: "Uli line" },
  { id: "corners", name: "Photo corners" },
  { id: "word", name: "Occasion word" },
  { id: "dot", name: "Sun dot" },
];

/* ---------- Photos ---------- */

// Stand-in library until accounts and storage exist. Sources: public/photos/SOURCES.md
export const SAMPLE_PHOTOS: Photo[] = [
  "wedding-yoruba", "wedding-orange", "wedding-couple", "wedding-arch", "wedding-dance", "wedding-hands",
  "family", "family-group", "dance", "party", "grandmother", "grandfather",
  "headwrap", "designer-couple", "mother-baby", "baby-hand", "graduate", "friends-prints",
  "family-album", "sofa-book", "woman-phone", "phone-photo", "red-book", "linen",
].map((name) => ({ id: name, name: name.replace(/-/g, " "), src: `/photos/${name}.jpg` }));

/* ---------- New book ---------- */

export const MIN_SPREADS = 11; // cover + 20 pages
export const MAX_SPREADS = 41; // cover + 80 pages, the most the shop prints

export const newId = () => Math.random().toString(36).slice(2, 10);

export function blankPage(layoutId: LayoutId = "full", bg = "#FFFFFF"): Page {
  return { layout: layoutId, photos: [], caption: null, bg, graphics: [], qr: false };
}

const page = (layoutId: LayoutId, photos: (string | null)[], extra: Partial<Page> = {}): Page => ({ ...blankPage(layoutId), photos, ...extra });

export function sampleBook(): Book {
  const spreads: [Page, Page][] = [
    [page("grid4", ["wedding-hands", null, "dance", null], { bg: "#FFFFFF", caption: "Every page, kept.", qr: true }), page("full", ["wedding-yoruba"], { bg: "#FF7833" })],
    [page("heroLeft", ["wedding-orange", "wedding-couple", "wedding-arch"]), page("captioned", ["wedding-dance"], { caption: "The reception · 14.02.2027" })],
    [page("pair", ["family", "family-group"]), page("full", ["grandmother"])],
    [page("stack", ["headwrap", "grandfather"]), page("grid4", ["party", "dance", "designer-couple", "wedding-hands"])],
  ];
  while (spreads.length < 21) spreads.push([blankPage("pair"), blankPage("full")]);
  return {
    title: "Ada & Emeka",
    kicker: "14.02.2027 · Enugu",
    spine: "Ada & Emeka · 2027",
    template: "classic",
    photoIds: SAMPLE_PHOTOS.slice(0, 18).map((p) => p.id),
    spreads: spreads.map((pages, i) => ({ id: i === 0 ? "cover" : `s${i}`, pages })),
  };
}

/* ---------- Changes ---------- */

export function spreadLabel(index: number) {
  return index === 0 ? "Cover" : `${index * 2 - 1}–${index * 2}`;
}

export const pageCount = (book: Book) => (book.spreads.length - 1) * 2;

/** The front cover has its own fixed design. */
export const isFront = (spread: number, side: Side) => spread === 0 && side === 1;

/** How many photo spaces a page is drawn with. The front cover has one of its own. */
export const slotsOn = (spread: number, side: Side, p: Page) => (p.layout === "blank" ? 0 : isFront(spread, side) ? 1 : slotCount(p));

export const visiblePhotos = (spread: number, side: Side, p: Page) => [
  ...p.photos.slice(0, slotsOn(spread, side, p)),
  ...(p.items ?? []).flatMap((i) => (i.kind === "photo" ? [i.photo ?? null] : [])),
];

/** A new item in the middle of the page, stepped aside from the ones already there. */
export function newItem(kind: ItemKind, existing: number, extra: Partial<Item> = {}): Item {
  const [w, h] = { text: [200, 24], rect: [120, 80], ellipse: [90, 90], shape: [90, 90], line: [160, 14], photo: [150, 110], qr: [54, 54], sticker: [60, 60], mark: [60, 60] }[kind];
  const width = extra.w ?? w;
  const height = extra.h ?? h;
  const step = ((existing % 5) - 2) * 10;
  return {
    key: newId(),
    kind,
    w: width,
    h: height,
    x: (400 - width) / 2 + step,
    y: (300 - height) / 2 + step,
    turn: 0,
    ...(kind === "rect" || kind === "ellipse" || kind === "shape" ? { fill: "#B2A1FF" } : {}),
    ...(kind === "line" ? { fill: "#243838" } : {}),
    ...(kind === "text" ? { text: "", style: { px: 9, align: "center" as const } } : {}),
    ...(kind === "photo" ? { photo: null } : {}),
    ...extra,
  };
}

export type MarkId = Exclude<GraphicId, "corners">;

/** A ready-placed decoration, as an item that can be moved, resized and recoloured. */
export function markItem(id: MarkId, dark: boolean, word?: string): Item {
  const base = { key: newId(), kind: "mark" as const, name: id, turn: 0 };
  if (id === "arch") return { ...base, x: 354, y: 250, w: 36, h: 50, fill: dark ? "#B2FA63" : "#243838" };
  if (id === "frame") return { ...base, x: 60, y: 8, w: 280, h: 292, fill: "#FF7833" };
  // The Uli line is drawn in three inks; on a dark page the two dark ones are lightened.
  if (id === "uli") return { ...base, x: 22, y: 282, w: 356, h: 13, ...(dark ? { colours: { "#000000": "#FFFFFF", "#243838": "#C7DBDB" } } : {}) };
  if (id === "dot") return { ...base, x: 12, y: 12, w: 18, h: 18, fill: "#FF7833" };
  return { ...base, x: 270, y: 10, w: 120, h: 28, text: word ?? "Happy 70th", fill: "#243838", back: "#FFFFFF", style: { colour: "#FF7833" } };
}

/** Whether an item is words that can be typed into. */
export const holdsWords = (item: Item | undefined) => item?.kind === "text" || (item?.kind === "mark" && item.name === "word");

/** Brings a book saved by an earlier version up to date. */
export function upgrade(book: Book): Book {
  return {
    ...book,
    spreads: book.spreads.map((s) => ({
      ...s,
      pages: s.pages.map((p) => {
        const marks = p.graphics.filter((g): g is MarkId => g !== "corners");
        if (!p.stickers && !marks.length) return p;
        const { stickers = [], word, ...rest } = p;
        const moved: Item[] = stickers.map((t) => ({ key: t.key, kind: "sticker", name: t.name, w: t.size, h: t.size, x: t.x * 4 - t.size / 2, y: t.y * 3 - t.size / 2, turn: t.turn }));
        // Decorations were drawn beneath the items.
        return { ...rest, graphics: p.graphics.filter((g) => g === "corners"), items: [...marks.map((g) => markItem(g, isDark(p.bg), word)), ...(rest.items ?? []), ...moved] };
      }) as Spread["pages"],
    })),
  };
}

/** The colours chosen or drawn in the book, most used first. */
export function bookColours(book: Book) {
  const count = new Map<string, number>();
  const add = (...colours: (string | undefined)[]) => colours.forEach((c) => c && count.set(c.toUpperCase(), (count.get(c.toUpperCase()) ?? 0) + 1));
  for (const s of book.spreads)
    for (const p of s.pages) {
      add(p.bg, p.patternColour, p.mountColour, p.cornerColour, p.accent, p.spineColour, p.qrColours?.ink, p.qrColours?.back, p.text?.colour);
      add(...Object.values(p.styles ?? {}).map((t) => t?.colour));
      for (const i of p.items ?? []) add(i.fill, i.back, i.style?.colour, ...Object.values(i.colours ?? {}));
    }
  return [...count].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([c]) => c);
}

export function usage(book: Book) {
  const used = new Map<string, number>();
  book.spreads.forEach((s, i) =>
    s.pages.forEach((p, side) =>
      visiblePhotos(i, side as Side, p).forEach((id) => id && used.set(id, (used.get(id) ?? 0) + 1)),
    ),
  );
  return used;
}

export function warnings(spread: Spread, index: number, photos: Map<string, Photo>) {
  return spread.pages.reduce((n, p, side) => n + visiblePhotos(index, side as Side, p).filter((id) => id && photos.get(id)?.low).length, 0);
}

/** Puts locked spreads back as they were, whatever a change did to them. Unlocking passes. */
export function keepLocked(before: Book, after: Book): Book {
  const held = new Map(before.spreads.filter((s) => s.locked).map((s) => [s.id, s]));
  if (!held.size) return after;
  return { ...after, spreads: after.spreads.map((s) => (s.locked ? (held.get(s.id) ?? s) : s)) };
}

export function editPage(book: Book, spread: number, sides: Side[], change: (p: Page) => Page): Book {
  return {
    ...book,
    spreads: book.spreads.map((s, i) =>
      i === spread ? { ...s, pages: s.pages.map((p, side) => (sides.includes(side as Side) ? change(p) : p)) as Spread["pages"] } : s,
    ),
  };
}

export function setSlot(p: Page, slot: number, photo: string | null): Page {
  const photos = Array.from({ length: Math.max(p.photos.length, slot + 1) }, (_, i) => p.photos[i] ?? null);
  photos[slot] = photo;
  return { ...p, photos };
}

export function setLayout(p: Page, id: LayoutId): Page {
  const needsText = LAYOUTS[id].group === "Text";
  // Spaces that were freed go back into the layout. Boxes the person added stay where they are.
  const freed = p.items?.filter((i) => i.fromLayout) ?? [];
  const all = freed.length ? [...freed.map((i) => i.photo ?? null), ...p.photos] : p.photos;
  // Photos keep their order. Gaps close up so that none is pushed out of sight needlessly.
  const photos = all.filter(Boolean).length > LAYOUTS[id].cells.length ? all.filter(Boolean) : all;
  return { ...p, layout: id, board: id === "blank" ? p.board : undefined, photos, items: freed.length ? p.items!.filter((i) => !i.fromLayout) : p.items, caption: needsText ? (p.caption ?? "") : p.caption };
}

/* ---------- Sizes ---------- */

// Real paper and screen shapes, at their printed size where that fits on a 28 × 21 cm page.
export const SIZES = [
  { name: "Poster or programme · A5", w: 211, h: 300 },
  { name: "Invitation · 5 × 7 in", w: 181, h: 254 },
  { name: "Card · A6", w: 150, h: 211 },
  { name: "Square post", w: 300, h: 300 },
  { name: "Portrait post · 4:5", w: 240, h: 300 },
  { name: "Story · 9:16", w: 169, h: 300 },
];

/** A size given in centimetres, in page units: shrunk, keeping its shape, if the page is too small for it. */
export function boardFor(width: number, height: number) {
  const w = (width * 10) / 0.7;
  const h = (height * 10) / 0.7;
  const fit = Math.min(1, 400 / w, 300 / h);
  return { w: Math.round(w * fit), h: Math.round(h * fit) };
}

/** Gives the page a size of its own, or the whole page back. A sized page has no layout. */
export const setBoard = (p: Page, board: Page["board"]): Page => ({ ...(board ? setLayout(p, "blank") : p), board });

/** Where a photo space is drawn, measured from the page. */
export type SlotBox = { x: number; y: number; w: number; h: number };

/**
 * Turns a page’s photo spaces into photo boxes that can be moved, sized, layered and deleted,
 * looking as they did. `coverStyle` is given for the front cover only, with the colour of its shape.
 */
export function freePage(p: Page, boxes: SlotBox[], front?: { style: CoverStyle; colour: string }): Page {
  const shape = LAYOUTS[p.layout].shape;
  const corners = !front && p.graphics.includes("corners");
  const look = (slot: number): Partial<Item> => {
    if (front) {
      const { style } = front;
      const round = style === "arch" ? "arch" : style === "circle" || style === "oval" ? "oval" : undefined;
      const edge = style === "window" ? "soft" : style === "frame" || (p.accent && style !== "full") ? "white" : undefined;
      return { round, edge, fill: edge ? (p.accent ?? "#FFFFFF") : undefined, back: p.accent ?? front.colour };
    }
    if (shape === "polaroid") return { edge: "polaroid", fill: p.mountColour, turn: slot % 2 ? 2 : -2 };
    if (shape === "matted") return { edge: "white", fill: p.mountColour };
    const round = shape === "arch" ? "arch" : shape === "circle" || shape === "oval" ? "oval" : shape === "rounded" ? "rounded" : undefined;
    return { round, ...(corners ? { edge: "corners", fill: p.cornerColour ?? "#000000" } : {}) };
  };
  const items: Item[] = boxes.map((box, slot) => ({
    key: newId(),
    kind: "photo",
    turn: 0,
    ...box,
    photo: p.photos[slot] ?? null,
    fromLayout: true,
    under: true,
    ...look(slot),
  }));
  // Photos waiting for a bigger layout stay waiting. The new boxes go beneath what was already there.
  return { ...p, layout: "blank", photos: p.photos.slice(boxes.length), items: [...items, ...(p.items ?? [])] };
}

/** Page colours a new template replaces. Colours given to words and elements stay. */
const TEMPLATE_COLOURS = { patternColour: undefined, mountColour: undefined, cornerColour: undefined, accent: undefined, spineColour: undefined };

/** A template changes colours, lettering and layouts; photos, words and stickers stay. */
export function applyTemplate(book: Book, id: TemplateId): Book {
  const t: Template = templateById(id);
  const art = t.art;
  const hadBox = !!book.look?.art?.photo;
  let n = 0;
  return {
    ...book,
    template: id,
    look: isBuiltIn(id) ? undefined : t,
    font: undefined,
    spreads: book.spreads.map((s, i) => ({
      ...s,
      pages: s.pages.map((p, side) => {
        if (i === 0 && side === 1) {
          // The last template's own photo space goes back into the cover's layout.
          const base = hadBox && p.layout === "blank" ? setLayout(p, "full") : p;
          let page: Page = { ...base, ...TEMPLATE_COLOURS, bg: t.cover, pattern: t.coverPattern, coverStyle: undefined, moves: undefined, art: art?.cover, styles: book.look?.art?.ink ? undefined : base.styles };
          if (art?.photo && page.layout !== "blank") {
            const { round, ...box } = art.photo;
            page = freePage(page, [box], { style: t.style, colour: t.arch });
            page = { ...page, items: page.items?.map((item) => (item.fromLayout ? { ...item, round, edge: undefined, fill: undefined } : item)) };
          }
          if (art?.title || art?.kicker) page = { ...page, moves: { ...(art.title ? { title: { ...art.title, turn: 0 } } : {}), ...(art.kicker ? { kicker: { ...art.kicker, turn: 0 } } : {}) } };
          if (art?.ink) page = { ...page, styles: { title: { colour: art.ink }, kicker: { colour: art.ink } } };
          return page;
        }
        if (i === 0) return { ...p, ...TEMPLATE_COLOURS, bg: t.page, pattern: t.pagePattern, moves: undefined, art: undefined };
        const k = n++;
        const rhythm = t.rhythm[k % t.rhythm.length];
        // A blank page is the person’s own arrangement: a template only gives it its colours.
        const next = p.layout === "blank" ? p : setLayout(p, rhythm);
        // Only words the person typed carry over; a layout does not invent new ones.
        return { ...next, ...TEMPLATE_COLOURS, caption: p.caption, bg: t.page, pattern: t.pagePattern, moves: undefined, art: art?.pages?.length ? art.pages[k % art.pages.length] : undefined };
      }) as Spread["pages"],
    })),
  };
}

/** The person's own book: no sample photos or words, ready to fill. */
export function emptyBook(title: string, id: TemplateId): Book {
  const spreads: Spread[] = Array.from({ length: 21 }, (_, i) => ({
    id: i === 0 ? "cover" : newId(),
    pages: i === 0 ? [blankPage("grid4"), blankPage("full")] : [blankPage(), blankPage()],
  }));
  spreads[0].pages[0] = { ...spreads[0].pages[0], caption: "Every page, kept.", qr: true };
  return applyTemplate({ title, kicker: "Date · Place", spine: title, template: id, photoIds: [], spreads }, id);
}

/** A book with nothing placed on its pages, to design freely. */
export function blankBook(title: string, id: TemplateId): Book {
  const book = emptyBook(title, id);
  return {
    ...book,
    spreads: book.spreads.map((s, i) => ({ ...s, pages: s.pages.map((p) => ({ ...p, layout: "blank" as const, caption: i === 0 ? p.caption : null })) as Spread["pages"] })),
  };
}

/** Puts photos that are not yet used into the empty spaces, in book order. */
export function autoFill(book: Book): Book {
  const used = usage(book);
  const waiting = book.photoIds.filter((id) => !used.has(id));
  if (!waiting.length) return book;
  let next = 0;
  const spreads = book.spreads.map((s, i) => ({
    ...s,
    pages: s.pages.map((p, side) => {
      let page = p;
      const count = slotsOn(i, side as Side, p);
      // The back cover is left for the person to choose.
      if (i === 0 && side === 0) return page;
      for (let slot = 0; slot < count && next < waiting.length; slot++) if (!page.photos[slot]) page = setSlot(page, slot, waiting[next++]);
      // Freed spaces count as empty spaces too.
      if (page.items?.some((item) => item.fromLayout && !item.photo))
        page = { ...page, items: page.items.map((item) => (item.fromLayout && !item.photo && next < waiting.length ? { ...item, photo: waiting[next++] } : item)) };
      return page;
    }) as Spread["pages"],
  }));
  return next ? { ...book, spreads } : book;
}
