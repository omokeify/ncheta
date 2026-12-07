"use server";

// Announcements and messages from the team console. Each team action checks the role itself.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import type { AdminState } from "@/app/actions/admin";
import { parseTarget } from "@/lib/library";
import { ALIGNS, AUDIENCES, KINDS, headerHref, sitePath, type Align, type Audience, type HeaderLinks, type Kind } from "@/lib/messages";
import { UserError } from "@/lib/server/config";
import { emailReady, sendEmail } from "@/lib/server/email";
import { render } from "@/lib/server/mail/layout";
import { log } from "@/lib/server/shop/activity";
import { broadcastMail, cancelScheduled, deliver, publishAnnouncement, recipients, retryFailed, startBroadcast, takeDownAnnouncement, type Draft } from "@/lib/server/shop/messages";
import { setOptOut, validUnsubscribe } from "@/lib/server/shop/optouts";
import { saveHeaderLinks } from "@/lib/server/shop/site";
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
    const align = text(form, "align", 6);
    const colour = text(form, "colour", 7).toUpperCase();
    if (!(align in ALIGNS) || !/^#[0-9A-F]{6}$/.test(colour)) throw new UserError("Choose where the text sits and a colour.");
    await publishAnnouncement({ text: message, href, linkLabel: href ? text(form, "linkLabel", 30) || "Learn more" : "", until, by: staff.name, align: align as Align, fade: form.get("fade") === "on", colour });
    await log(staff.name, `Published the announcement “${message}”`, "/admin/messages");
    return "Published. It can take a minute to appear on the site.";
  });
}

/** The links across the top of the landing page. */
export async function saveHeader(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    const links: HeaderLinks["links"] = [];
    for (let i = 0; i < 5; i++) {
      const label = text(form, `label${i}`, 24);
      const raw = text(form, `href${i}`, 100);
      if (!label && !raw) continue;
      const href = headerHref(raw);
      if (!label || !href) throw new UserError(`Link ${i + 1}: give it a name and a page such as /create, or a place such as #how.`);
      links.push({ label, href });
    }
    const buttonLabel = text(form, "buttonLabel", 24);
    const buttonHref = headerHref(text(form, "buttonHref", 100));
    if (!buttonLabel || !buttonHref) throw new UserError("The button needs a name and a page such as /waitlist.");
    await saveHeaderLinks({ links, buttonLabel, buttonHref });
    await log(staff.name, "Changed the links across the top of the landing page", "/admin/messages");
    revalidatePath("/");
    return "Saved. The landing page updates within a minute.";
  });
}

export async function takeDown(_: AdminState, __: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    await takeDownAnnouncement();
    await log(staff.name, "Took down the announcement", "/admin/messages");
    return "Taken down.";
  });
}

export type MessageState = AdminState & { preview?: string; /** True once a message has really been queued. */ done?: boolean };

/** When a scheduled message should go. The box is read as Lagos time, which doesn't change in summer. */
function sendTime(form: FormData) {
  const raw = text(form, "sendAt", 20);
  if (!raw) return undefined;
  const at = new Date(`${raw}:00+01:00`);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw) || Number.isNaN(at.getTime())) throw new UserError("Choose the time again.");
  if (at.getTime() < Date.now()) throw new UserError("That time has passed.");
  return at.toISOString();
}

/** Send, schedule, preview or send a test, depending on the button pressed. */
export async function sendMessage(_: MessageState, form: FormData): Promise<MessageState> {
  const intent = text(form, "intent", 10);
  let preview: string | undefined;
  let done = false;
  const state = await run(async () => {
    const staff = await requireStaffFor("customers");
    const audience = text(form, "audience", 20) as Audience;
    const kind = text(form, "kind", 20) as Kind;
    const title = text(form, "title", 80);
    const body = text(form, "message", 1000);
    if (!Object.hasOwn(AUDIENCES, audience) || !Object.hasOwn(KINDS, kind)) throw new UserError("Choose who it’s for and what it is.");
    if (!title || !body) throw new UserError("Add a title and a message.");
    const draft: Draft = { title, text: body, href: link(form), audience, to: "", kind, inApp: form.get("inApp") === "on", email: form.get("email") === "on", by: staff.name };

    // A look at the email, or a copy to yourself: nobody else gets anything.
    if (intent === "preview") {
      preview = render(broadcastMail(draft, staff.email), { site: process.env.NCHETA_SITE_URL?.replace(/\/$/, "") ?? "", replies: false }).html;
      return "This is how the email will look.";
    }
    if (intent === "test") {
      if (!emailReady || !(await sendEmail(staff.email, broadcastMail(draft, staff.email)))) throw new UserError("The test email couldn’t be sent.", 502);
      return `Test sent to ${staff.email}. Nobody else got it.`;
    }

    const to = audience === "one" ? parseTarget("email", text(form, "to", 200))?.value : "";
    if (to === undefined) throw new UserError("Enter their email address.");
    if (!draft.inApp && !draft.email) throw new UserError("Choose how to send it.");
    if (draft.email && !emailReady) throw new UserError("Email isn’t set up on this site, so untick “Email”.");
    const sendAt = sendTime(form);

    const people = await recipients(audience, kind, to);
    const reachable = draft.email ? people.length : people.filter((p) => p.ownerId).length;
    if (!reachable) {
      throw new UserError(
        people.length ? "Nobody there has an account, so send it by email." : kind === "news" ? "Nobody there has agreed to news and offers." : "There’s nobody to send it to.",
      );
    }
    const broadcast = await startBroadcast({ ...draft, to, sendAt }, reachable);
    done = true;
    await log(staff.name, `${sendAt ? "Scheduled" : "Sent"} the message “${title}” to ${to || AUDIENCES[audience].toLowerCase()}`, "/admin/messages");
    if (sendAt) return "Scheduled. It goes at that time, or soon after.";
    after(() => deliver(broadcast, people).catch((error) => console.error("[ncheta]", error)));
    return `Sending to ${reachable} ${reachable === 1 ? "person" : "people"}. Reload to see how it went.`;
  });
  return { ...state, preview, done };
}

export async function cancelMessage(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    const cancelled = await cancelScheduled(text(form, "id", 40));
    await log(staff.name, `Cancelled the scheduled message “${cancelled.title}”`, "/admin/messages");
    return "Cancelled.";
  });
}

export async function retryMessage(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("customers");
    const { sent, failed } = await retryFailed(text(form, "id", 40));
    await log(staff.name, `Tried failed emails again: ${sent} sent, ${failed} failed`, "/admin/messages");
    return `${sent} sent${failed ? `, ${failed} still failing` : ""}.`;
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
