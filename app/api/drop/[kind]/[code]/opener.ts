import { UserError } from "@/lib/server/config";
import type { DropKind, Opener } from "@/lib/server/drop";
import { openEvent } from "@/lib/server/events";
import { openHandoff } from "@/lib/server/handoff";

export function opener(kind: string): [DropKind, Opener] {
  if (kind === "e") return ["e", openEvent];
  if (kind === "p") return ["p", openHandoff];
  throw new UserError("Not found.", 404);
}
