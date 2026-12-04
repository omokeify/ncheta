import { AppScreen } from "@/components/AppScreen";
import { MemoryStream } from "@/components/library/MemoryStream";
import { AddPhotos, UploadNotice } from "@/components/library/parts";
import { StatusChip } from "@/components/ds";

// Design: S2-04 Library — empty
export default function ScreenS204LibraryEmpty({ name }: { name: string }) {
  return (
    <AppScreen className="s-s2-04" background="#FFFFFF" nav="Library">
      <header className="row" style={{ padding: "16px 16px 8px" }}>
        <h1 className="h1" style={{ fontSize: 32 }}>Your library</h1>
        <StatusChip>0 GB of 5 GB</StatusChip>
      </header>
      <UploadNotice />
      <div className="empty-library">
        <h2>
          Welcome{name ? `, ${name}` : ""}.
          <br />
          Let’s bring your <em>photos home.</em>
        </h2>
        <MemoryStream />
        <p className="p">Everything you add saves automatically. Nothing to press, nothing to lose.</p>
        <AddPhotos style={{ width: "100%", maxWidth: 420 }} />
        <p className="mono formats">JPG · PNG · HEIC · MP4 · MOV</p>
      </div>
    </AppScreen>
  );
}
