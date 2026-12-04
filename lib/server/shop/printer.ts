// The printer's address, and the job sheet sent there. The sheet describes the book; it carries no
// customer details, and the print files are not attached.
import "server-only";
import { BANDS, COVERS, SIZES, bandOf, type Order } from "@/lib/shop";
import type { Email } from "../mail/layout";
import { store } from "./store";

export type Printer = { name: string; email: string };

export const printer = () => store().get<Printer>("settings", "printer");

export async function savePrinter(next: Printer) {
  await store().update<Printer>("settings", "printer", () => next);
}

export const jobSheet = (order: Order, reason: string): Email => ({
  subject: `${reason ? "Reprint" : "Print job"} ${order.id}`,
  preheader: `${SIZES[order.size]}, ${COVERS[order.cover]}, ${order.pages} pages × ${order.copies}`,
  eyebrow: "Print job",
  title: `${reason ? "Please print again" : "New job"}: ${order.id}`,
  blocks: [
    {
      type: "details",
      rows: [
        ["Job", order.id], ["Book ID", `${order.bookCode} · version ${order.version}`], ["Size", SIZES[order.size]], ["Cover", COVERS[order.cover]],
        ["Pages", `${order.pages}${bandOf(order.pages) >= 0 ? ` (${BANDS[bandOf(order.pages)].label})` : ""}`], ["Copies", String(order.copies)],
        ...(reason ? [["Why again", reason] as [string, string]] : []),
      ],
    },
    { type: "text", text: "The print files come separately from the Ncheta team." },
  ],
  why: "You’re getting this because Ncheta sends its print jobs to this address.",
});
