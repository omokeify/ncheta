import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import { currentUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";
import { studioPhotos } from "@/lib/server/studio";
import Screen from "@/screens/ScreenS210SelectPhotos";

export const metadata: Metadata = { title: "Select photos" };

export default async function Page() {
  const user = await currentUser();
  // Logging in brings the person back here, with the template still chosen.
  if (!user) redirect("/auth/return?to=/create/photos");
  const [photos, { albums }] = await Promise.all([studioPhotos(user.id), library(user.id)]);
  return (
    <>
      <PhoneStyles />
      <Screen photos={photos} albums={albums.map(({ id, name, photoIds }) => ({ id, name, photoIds }))} />
    </>
  );
}
