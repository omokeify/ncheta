// Paid downloads. Nothing is stored here: Paystack keeps what each payment was for, and the
// print pages are shown only after Paystack confirms it. A payment buys the book as it was
// saved when paid for; after a change, downloading it is a new payment.
import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { DOWNLOAD_PRICE } from "@/lib/download";
import { getBook } from "./books";
import { UserError } from "./config";
import { paymentsReady, paystack, testPayments } from "./shop/paystack";

const stamp = (book: unknown) => createHash("sha256").update(JSON.stringify(book)).digest("hex").slice(0, 32);

/** Where to send the person to pay, and the reference that opens the download afterwards. */
export async function startDownloadPayment(userId: string, email: string, bookId: string, siteUrl: string) {
  if (!paymentsReady) throw new UserError("Payments aren’t open yet.", 503);
  const saved = await getBook(userId, bookId);
  if (!saved) throw new UserError("That book no longer exists.", 404);
  const version = stamp(saved.book);
  // A development computer with nothing connected: no money moves.
  if (testPayments) {
    const reference = `dltest.${saved.id}.${version}`;
    return { reference, url: `/download?reference=${encodeURIComponent(reference)}` };
  }
  const reference = `dl-${randomBytes(12).toString("hex")}`;
  const data = await paystack("/transaction/initialize", {
    email,
    amount: DOWNLOAD_PRICE * 100,
    currency: "NGN",
    reference,
    callback_url: `${siteUrl}/download?reference=${reference}`,
    metadata: { kind: "download", user: userId, book: saved.id, version },
  });
  return { reference, url: data.authorization_url as string };
}

/** The book a payment bought, or why it can't be handed over. */
export async function paidDownload(userId: string, reference: string) {
  if (!/^[\w.-]{1,200}$/.test(reference)) throw new UserError("That download link isn’t right.", 404);
  let book: string;
  let version: string;
  if (testPayments && reference.startsWith("dltest.")) {
    [, book, version] = reference.split(".");
  } else {
    if (testPayments || !reference.startsWith("dl-")) throw new UserError("That download link isn’t right.", 404);
    const data = await paystack(`/transaction/verify/${encodeURIComponent(reference)}`);
    const meta = typeof data.metadata === "string" ? JSON.parse(data.metadata || "{}") : (data.metadata ?? {});
    // Someone else's payment is treated as no payment at all.
    if (meta.kind !== "download" || meta.user !== userId) throw new UserError("That download link isn’t right.", 404);
    if (data.status !== "success" || data.currency !== "NGN" || data.amount < DOWNLOAD_PRICE * 100)
      throw new UserError("This payment hasn’t gone through. If you were charged, open this page again in a few minutes.", 402);
    ({ book, version } = meta);
  }
  const saved = await getBook(userId, book);
  if (!saved) throw new UserError("That book no longer exists.", 404);
  if (stamp(saved.book) !== version) throw new UserError("The book has changed since this payment. Undo the changes to download what you paid for, or pay to download it as it is now.", 409);
  return saved;
}
