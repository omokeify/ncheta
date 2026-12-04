// Memory Cards: types, templates and limits shared by the browser and the server.

export type Template = {
  name: string;
  /** The big line on the card's first page. */
  greeting: string;
  /** Background of the card, and of the arch on it. */
  colour: string;
  accent: string;
  /** An example shown in the empty message box. */
  hint: string;
};

/** To add a card template, add an entry here. It then shows on the Cards page. */
export const TEMPLATES = {
  birthday: { name: "Birthday", greeting: "Happy birthday!", colour: "#FF7833", accent: "#B2A1FF", hint: "Happy 70th, Mama! Seventy years of love, and we’re still learning from you." },
  wedding: { name: "Wedding", greeting: "Congratulations!", colour: "#E3DDFF", accent: "#FF7833", hint: "To a lifetime of choosing each other. We are so happy we got to see you begin." },
  thankyou: { name: "Thank you", greeting: "Thank you", colour: "#B2FA63", accent: "#B2A1FF", hint: "For everything you did, and the way you did it. We won’t forget." },
  newmonth: { name: "New month", greeting: "Happy new month!", colour: "#B2A1FF", accent: "#B2FA63", hint: "Happy new month! May it bring you good news, good health and time to rest." },
} satisfies Record<string, Template>;

export type TemplateId = keyof typeof TEMPLATES;

export const isTemplate = (id: unknown): id is TemplateId => typeof id === "string" && Object.hasOwn(TEMPLATES, id);

export const templateOf = (id: string): Template => (isTemplate(id) ? TEMPLATES[id] : TEMPLATES.birthday);

export const LIMITS = { photos: 10, videos: 3, voiceSeconds: 60, cards: 100, videoBytes: 200 * 1024 ** 2 };
export const MAX_VOICE_BYTES = 2 * 1024 ** 2;
export const MAX_COPY_BYTES = 3 * 1024 ** 2;
/** Longest side of the copy of a photo that people who open a card are sent. */
export const COPY_PIXELS = 1600;
export const VOICE_TYPES = ["audio/mp4", "audio/webm", "audio/ogg"];

export const TEXT = { title: 60, to: 40, from: 40, message: 300, caption: 80 };

export type CardItem = { id: string; caption: string };
export type Voice = { key: string; type: string; seconds: number };

export type Card = {
  /** Also the secret in the link, so it can't be guessed. */
  code: string;
  ownerId: string;
  template: TemplateId;
  title: string;
  to: string;
  from: string;
  message: string;
  items: CardItem[];
  voice: Voice | null;
  /** Whether the link opens for other people. */
  on: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CardWords = Pick<Card, "title" | "to" | "from" | "message" | "items">;

/** A photo or video of the owner's that can go on a card. */
export type Media = { id: string; kind: "image" | "video"; name: string; thumb: string | null; bytes: number };

/** One page of a card, as the person opening it sees it. */
export type Slide = { id: string; kind: "image" | "video"; src: string; poster?: string; caption: string };

export const cardMedia = (code: string, id: string, poster = false) => `/c/media?code=${code}&id=${encodeURIComponent(id)}${poster ? "&poster=1" : ""}`;
