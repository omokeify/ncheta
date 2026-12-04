import type { Metadata } from "next";
import { AUDIENCES, type Audience } from "@/lib/messages";
import { emailReady } from "@/lib/server/email";
import { announcement, broadcasts, liveAnnouncement, recipients } from "@/lib/server/shop/messages";
import { requireStaff } from "@/lib/server/shop/staff";
import Screen from "@/screens/ScreenMessages";

export const metadata: Metadata = { title: "Messages" };

// Sending carries on after the page has answered, so give a long list time to finish.
export const maxDuration = 300;

export default async function Page() {
  const staff = await requireStaff("customers");
  const counts: Partial<Record<Audience, { all: number; news: number }>> = {};
  for (const audience of Object.keys(AUDIENCES) as Audience[]) {
    if (audience === "one") continue;
    try {
      counts[audience] = { all: (await recipients(audience, "service")).length, news: (await recipients(audience, "news")).length };
    } catch (error) {
      console.error("[ncheta]", error);
    }
  }
  const [banner, live, history] = await Promise.all([announcement(), liveAnnouncement(), broadcasts()]);
  return <Screen staff={staff} banner={banner} live={!!live} history={history} counts={counts} emailReady={emailReady} />;
}
