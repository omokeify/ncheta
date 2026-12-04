"use server";

// Announcements and messages from the team console. Each team action checks the role itself.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import type { AdminState } from "@/app/actions/admin";
import { parseTarget } from "@/lib/library";
import { AUDIENCES, KINDS, sitePath, type Audience, type Kind } from "@/lib/messages";
import { UserError } from "@/lib/server/config";
import { emailReady } from "@/lib/server/email";
import { deliver, publishAnnouncement, recipients, startBroadcast, takeDownAnnouncement } from "@/lib/server/shop/messages";
import { setOptOut, validUnsubscribe } from "@/lib/server/shop/optouts";
import { requireStaffFor } from "@/lib/server/shop/staff";

const text = (form: FormData, name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);

async function run(work: () => Promise<string>): Promise<AdminState> {
  try {
    const ok = await work();
    revalidatePath("/admin/messages");
    return { ok };
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Please try again." };
  }
}

function link(form: FormData) {
  const path = sitePath(text(form, "href", 200));
  if (path === null) throw new UserError("The link must be a page on this site, such as /create.");
  return path;
}

export async function announce(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    const message = text(form, "text", 160);
    const until = text(form, "until", 10);
    if (!message) throw new UserError("Write the announcement first.");
    if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) throw new UserError("Choose the end date again.");
    const href = link(form);
    await publishAnnouncement({ text: message, href, linkLabel: href ? text(form, "linkLabel", 30) || "Learn more" : "", until, by: staff.name });
    return "Published. It can take a minute to appear on the site.";
  });
}

export async function takeDown(_: AdminState, __: FormData) {
  return run(async () => {
    await requireStaffFor("customers");
    await takeDownAnnouncement();
    return "Taken down.";
  });
}

export async function sendMessage(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    const audience = text(form, "audience", 20) as Audience;
    const kind = text(form, "kind", 20) as Kind;
    const title = text(form, "title", 80);
    const body = text(form, "message", 1000);
    const inApp = form.get("inApp") === "on";
    const email = form.get("email") === "on";
    if (!Object.hasOwn(AUDIENCES, audience) || !Object.hasOwn(KINDS, kind)) throw new UserError("Choose who it’s for and what it is.");
    const to = audience === "one" ? parseTarget("email", text(form, "to", 200))?.value : "";
    if (to === undefined) throw new UserError("Enter their email address.");
    if (!title || !body) throw new UserError("Add a title and a message.");
    if (!inApp && !email) throw new UserError("Choose how to send it.");
    if (email && !emailReady) throw new UserError("Email isn’t set up on this site, so untick “Email”.");
    const href = link(form);

    const people = await recipients(audience, kind, to);
    const reachable = email ? people.length : people.filter((p) => p.ownerId).length;
    if (!reachable) {
      throw new UserError(
        people.length ? "Nobody there has an account, so send it by email." : kind === "news" ? "Nobody there has agreed to news and offers." : "There’s nobody to send it to.",
      );
    }
    const broadcast = await startBroadcast({ title, text: body, href, audience, to, kind, inApp, email, by: staff.name }, reachable);
    after(() => deliver(broadcast, people).catch((error) => console.error("[ncheta]", error)));
    return `Sending to ${reachable} ${reachable === 1 ? "person" : "people"}. Reload to see how it went.`;
  });
}

/** From the link in a news email. No log-in: the signed link is the proof. */
export async function unsubscribe(form: FormData) {
  const email = text(form, "e", 200);
  const token = text(form, "t", 64);
  if (!validUnsubscribe(email, token)) redirect("/unsubscribe");
  await setOptOut(email, true);
  redirect("/unsubscribe?done=1");
}
