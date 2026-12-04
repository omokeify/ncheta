import { redirect } from "next/navigation";

// Failed files are listed on the upload screen.
export default function Page() {
  redirect("/library/uploading");
}
