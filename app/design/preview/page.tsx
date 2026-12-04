import { redirect } from "next/navigation";

// This is a panel of the designer.
export default function Page() {
  redirect("/design?sheet=preview");
}
