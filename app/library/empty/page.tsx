import { redirect } from "next/navigation";

// The empty state is what the library shows until something is added.
export default function Page() {
  redirect("/library");
}
