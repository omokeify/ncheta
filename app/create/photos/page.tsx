import type { Metadata } from "next";
import { PhoneStyles } from "@/components/phone/PhoneStyles";
import { requireUser } from "@/lib/server/data";
import { library } from "@/lib/server/library";
import { studioPhotos } from "@/lib/server/studio";
import Screen from "@/screens/ScreenS210SelectPhotos";

export const metadata: Metadata = { title: "Select photos" };

export default async function Page() {
  // Logging in brings the person back here, with the template still chosen.
  const user = await requireUser();
  const [photos, { albums }] = await Promise.all([studioPhotos(user.id), library(user.id)]);
  return (
    <>
      <PhoneStyles />
      <Screen photos={photos} albums={albums.map(({ id, name, photoIds }) => ({ id, name, photoIds }))} />
    </>
  );
}
