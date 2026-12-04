// Shared links the team has taken down. A taken-down link stops opening for everyone but its owner.
import "server-only";
import { store } from "./store";

export const LINK_KINDS = { album: "Shared album", event: "Event", card: "Memory card", book: "Book" } as const;
export type LinkKind = keyof typeof LINK_KINDS;

export type Block = { kind: LinkKind; code: string; on: boolean; at: string; by: string; reason: string };

const key = (kind: LinkKind, code: string) => `${kind}:${code}`;

export const isBlocked = async (kind: LinkKind, code: string) => !!(await store().get<Block>("blocked", key(kind, code)))?.on;

export async function blocks() {
  return new Map((await store().list<Block>("blocked")).filter((b) => b.on).map((b) => [key(b.kind, b.code), b]));
}

export async function setBlock(block: Omit<Block, "at">) {
  await store().update<Block>("blocked", key(block.kind, block.code), () => ({ ...block, at: new Date().toISOString() }));
}
