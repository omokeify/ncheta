// Where the photo files themselves are kept: a private Cloudflare R2 bucket, or .data/uploads in development.
import "server-only";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeWebStream } from "node:stream/web";
import { AwsClient } from "aws4fetch";
import { UserError, localAllowed, r2Config } from "./config";

export type Variant = "original" | "thumb";

/** Keys are built only from ids the server looked up, never from anything the browser sends. */
const keyOf = (ownerId: string, photoId: string, variant: Variant) => `${ownerId}/${photoId}/${variant}`;

const LINK_SECONDS = 3600;

function r2() {
  const c = r2Config!;
  return {
    client: new AwsClient({ accessKeyId: c.accessKeyId, secretAccessKey: c.secretAccessKey, service: "s3", region: "auto" }),
    url: (key: string) => `https://${c.accountId}.r2.cloudflarestorage.com/${c.bucket}/${key}`,
  };
}

function localPath(key: string) {
  if (!localAllowed) throw new UserError("Photo storage isn’t set up on this site yet.", 503);
  return path.join(process.cwd(), ".data", "uploads", ...key.split("/"));
}

/** Where the browser should PUT the file. The size and type are part of the permission. */
export async function uploadUrl(ownerId: string, photoId: string, variant: Variant, contentType: string, bytes: number) {
  if (!r2Config) {
    localPath(keyOf(ownerId, photoId, variant));
    return `/api/uploads/${photoId}/file?variant=${variant}`;
  }
  const { client, url } = r2();
  const target = new URL(url(keyOf(ownerId, photoId, variant)));
  target.searchParams.set("X-Amz-Expires", String(LINK_SECONDS));
  const signed = await client.sign(target.toString(), {
    method: "PUT",
    headers: { "content-type": contentType, "content-length": String(bytes) },
    aws: { signQuery: true, allHeaders: true },
  });
  return signed.url;
}

/** A short-lived private link, or null in local mode (the file is streamed instead). */
export async function downloadUrl(ownerId: string, photoId: string, variant: Variant) {
  if (!r2Config) return null;
  const { client, url } = r2();
  const target = new URL(url(keyOf(ownerId, photoId, variant)));
  target.searchParams.set("X-Amz-Expires", String(LINK_SECONDS));
  return (await client.sign(target.toString(), { method: "GET", aws: { signQuery: true } })).url;
}

/** Size of the stored file, or null if it isn't there. */
export async function storedSize(ownerId: string, photoId: string, variant: Variant): Promise<number | null> {
  const key = keyOf(ownerId, photoId, variant);
  if (!r2Config) return stat(localPath(key)).then((s) => s.size, () => null);
  const { client, url } = r2();
  const response = await client.fetch(url(key), { method: "HEAD" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`R2 HEAD failed: ${response.status}`);
  return Number(response.headers.get("content-length"));
}

/** Save a small file the server has already checked, such as a card's voice note. */
export async function putFile(ownerId: string, photoId: string, bytes: Uint8Array, contentType: string) {
  const key = keyOf(ownerId, photoId, "original");
  if (!r2Config) {
    const file = localPath(key);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, bytes);
    return;
  }
  const { client, url } = r2();
  const response = await client.fetch(url(key), { method: "PUT", headers: { "content-type": contentType }, body: bytes as Uint8Array<ArrayBuffer> });
  if (!response.ok) throw new Error(`R2 PUT failed: ${response.status}`);
}

/** A small file saved with `putFile`, or null if it isn't there. */
export async function getFile(ownerId: string, photoId: string): Promise<Uint8Array | null> {
  const key = keyOf(ownerId, photoId, "original");
  if (!r2Config) return readFile(localPath(key)).then((b) => new Uint8Array(b), () => null);
  const { client, url } = r2();
  const response = await client.fetch(url(key), { method: "GET" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`R2 GET failed: ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

export async function removeFiles(ownerId: string, photoId: string) {
  if (!r2Config) {
    await rm(localPath(`${ownerId}/${photoId}`), { recursive: true, force: true });
    return;
  }
  const { client, url } = r2();
  for (const variant of ["original", "thumb"] as const) {
    const response = await client.fetch(url(keyOf(ownerId, photoId, variant)), { method: "DELETE" });
    if (!response.ok && response.status !== 404) throw new Error(`R2 DELETE failed: ${response.status}`);
  }
}

/* ---------- Local development only ---------- */

export async function writeLocal(ownerId: string, photoId: string, variant: Variant, body: ReadableStream<Uint8Array>, expected: number) {
  const file = localPath(keyOf(ownerId, photoId, variant));
  await mkdir(path.dirname(file), { recursive: true });
  let seen = 0;
  const limit = new Transform({
    transform(chunk, _encoding, done) {
      seen += chunk.length;
      done(seen > expected ? new UserError("That file is bigger than expected.", 413) : null, chunk);
    },
  });
  try {
    await pipeline(Readable.fromWeb(body as NodeWebStream), limit, createWriteStream(file + ".part"));
    await rename(file + ".part", file);
  } catch (error) {
    await rm(file + ".part", { force: true });
    throw error;
  }
}

export async function readLocal(ownerId: string, photoId: string, variant: Variant, range?: { start: number; end: number }) {
  const file = localPath(keyOf(ownerId, photoId, variant));
  return Readable.toWeb(createReadStream(file, range)) as ReadableStream<Uint8Array>;
}
