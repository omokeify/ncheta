import { UserError } from "@/lib/server/config";
import { handle } from "@/lib/server/http";
import { csv } from "@/lib/server/shop/csv";
import { customers, waitlist } from "@/lib/server/shop/reports";
import { requireStaffFor } from "@/lib/server/shop/staff";

export function GET(request: Request) {
  return handle(async () => {
    await requireStaffFor("customers");
    if (new URL(request.url).searchParams.get("list") === "customers") {
      return csv("ncheta-customers", ["Name", "Email", "Phone", "Agreed to marketing", "Last order"],
        (await customers()).map((c) => [c.name, c.email, c.phone, c.marketingConsent ? "Yes" : "No", c.lastOrderAt]));
    }
    const signups = await waitlist();
    if (!signups) throw new UserError("The waitlist couldn’t be read just now.", 502);
    return csv("ncheta-waitlist", ["Name", "Email", "Phone", "Agreed to marketing", "Source", "Joined"],
      signups.map((s) => [s.name, s.email, s.phone, s.marketingConsent ? "Yes" : "No", s.source, s.joinedAt]));
  });
}
