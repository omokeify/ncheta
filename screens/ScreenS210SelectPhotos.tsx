import { PhotoPicker } from "@/components/phone/PhotoPicker";
import type { Photo } from "@/components/studio/model";

// Design: S2-10 Select photos
export default function ScreenS210SelectPhotos({ photos, albums }: { photos: Photo[]; albums: { id: string; name: string; photoIds: string[] }[] }) {
  return <PhotoPicker first={photos} albums={albums} />;
}
