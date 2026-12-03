// Where waitlist sign-ups are kept. Server only: these are people's personal details.
import { put } from "@vercel/blob";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type Signup = {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  source: string;
  joinedAt: string;
};

/** Returns false when there is nowhere durable to put the sign-up, so the form can say it failed. */
export async function saveSignup(signup: Signup): Promise<boolean> {
  // Vercel adds one of these when a Blob store is connected to the project.
  if (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) {
    // One file per sign-up in a private store: nothing is overwritten and nothing is publicly readable.
    await put(`waitlist/${signup.joinedAt.replace(/[:.]/g, "-")}.json`, JSON.stringify(signup), {
      access: "private",
      addRandomSuffix: true,
      contentType: "application/json",
    });
    return true;
  }

  // Without a store, a local file is fine on your own computer but is lost on the live site.
  if (process.env.NODE_ENV === "production" && !process.env.ALLOW_FILE_WAITLIST) return false;
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "waitlist.jsonl"), JSON.stringify(signup) + "\n", "utf8");
  return true;
}
