import { UserError } from "@/lib/server/config";
import { handle } from "@/lib/server/http";
import { csv } from "@/lib/server/shop/csv";
import { people, peopleFilter } from "@/lib/server/shop/reports";
import { requireStaffFor } from "@/lib/server/shop/staff";

export function GET(request: Request) {
  return handle(async () => {
    await requireStaffFor("customers");
    const query = new URL(request.url).searchParams;
    const show = peopleFilter(query.get("show") ?? "");
    const { rows, waitlistFailed } = await people(show, (query.get("q") ?? "").slice(0, 100));
    // A file with people missing would look complete, so refuse instead.
    if (waitlistFailed) throw new UserError("The waitlist couldn’t be read just now.", 502);
    return csv(`ncheta-${show}`, ["Name", "Email", "Phone", "Agreed to marketing", "Source", "Type", "Joined"],
      rows.map((p) => [p.name, p.email, p.phone, p.consent ? "Yes" : "No", p.source, p.type, p.at]));
  });
}
