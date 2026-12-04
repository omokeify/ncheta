import { redirect } from "next/navigation";

// Guests use the event's own link, /e/<code>.
export default function Page() {
  redirect("/events");
}
