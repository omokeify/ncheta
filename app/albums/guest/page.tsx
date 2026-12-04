import { redirect } from "next/navigation";

// The guest's view is the album's own link, /a/<code>.
export default function Page() {
  redirect("/library");
}
