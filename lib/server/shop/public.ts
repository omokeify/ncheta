// What someone holding a book's code may see.
import "server-only";
import { parseBookCode } from "@/lib/shop";
import { currentUser } from "../data";
import { isBlocked } from "./blocked";
import { ordersFor, printedByCode } from "./orders";

/** The latest paid-for version of the book with this code, and whether this viewer may see inside. */
export async function bookByCode(raw: string) {
  const code = parseBookCode(raw);
  const record = code ? await printedByCode(code) : null;
  if (!record) return null;
  const paid = (await ordersFor(record.ownerId)).filter((o) => o.bookCode === record.code && o.status !== "pending_payment" && o.status !== "cancelled");
  if (!paid.length) return null;
  const newest = Math.max(...paid.map((o) => o.version));
  const version = record.versions.find((v) => v.version === newest)!;
  const owner = (await currentUser())?.id === record.ownerId;
  if (!owner && (await isBlocked("book", record.code))) return null;
  return { record, version, owner, inside: owner || record.open };
}
