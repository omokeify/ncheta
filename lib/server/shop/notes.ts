// The team's own notes on an order. Never shown to customers.
import "server-only";
import { store } from "./store";

export type Note = { at: string; by: string; text: string };

export async function notesFor(orderId: string): Promise<Note[]> {
  return (await store().get<{ entries: Note[] }>("notes", orderId))?.entries ?? [];
}

export async function addNote(orderId: string, by: string, text: string) {
  await store().update<{ entries: Note[] }>("notes", orderId, (current) => ({
    entries: [{ at: new Date().toISOString(), by, text }, ...(current?.entries ?? [])].slice(0, 100),
  }));
}
