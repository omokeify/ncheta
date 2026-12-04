// Who may open a customer's print sheets and photos: staff who fulfil orders, or the program
// that makes the PDFs, which holds NCHETA_PRINT_KEY.
import "server-only";
import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { requireStaffFor } from "./staff";

const COOKIE = "ncheta_print";

/** Whether this request carries the print key. A key too short to be safe is never accepted. */
export async function hasPrintKey() {
  const key = process.env.NCHETA_PRINT_KEY ?? "";
  if (key.length < 24) return false;
  const given = Buffer.from((await cookies()).get(COOKIE)?.value ?? "");
  const wanted = Buffer.from(key);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function requirePrintAccess() {
  if (!(await hasPrintKey())) await requireStaffFor("orders.update");
}
