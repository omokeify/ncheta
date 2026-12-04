// Where waitlist sign-ups are kept. Server only: these are people's personal details.
import { get, list, put } from "@vercel/blob";
import { appendFile, mkdir, readFile } from "node:fs/promises";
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

/** Every sign-up, newest first. For staff only. */
export async function listSignups(): Promise<Signup[]> {
  const out: Signup[] = [];
  if (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) {
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: "waitlist/", cursor });
      // A few at a time, so a long list doesn't open thousands of requests at once.
      for (let i = 0; i < page.blobs.length; i += 20) {
        const files = await Promise.all(page.blobs.slice(i, i + 20).map((b) => get(b.pathname, { access: "private" })));
        for (const file of files) if (file?.stream) out.push(await new Response(file.stream).json());
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  } else {
    const text = await readFile(path.join(process.cwd(), ".data", "waitlist.jsonl"), "utf8").catch(() => "");
    for (const line of text.split("\n")) if (line.trim()) out.push(JSON.parse(line));
  }
  return out.sort((a, b) => b.joinedAt.localeCompare(a.joinedAt));
}
