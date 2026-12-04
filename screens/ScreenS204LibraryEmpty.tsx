import { AppScreen } from "@/components/AppScreen";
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
      <div style={{ flex: 1, padding: "24px 24px 0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
        <div className="empty-art" aria-hidden="true">
          <div className="b1" />
          <div className="b2"><span /></div>
          <span className="c1" />
          <span className="c2" />
        </div>
        <h2 style={{ margin: 0, fontSize: 26, lineHeight: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Welcome{name ? `, ${name}` : ""}.
          <br />
          Let’s bring your photos home.
        </h2>
        <p className="p">Everything you add saves automatically. Nothing to press, nothing to lose.</p>
        <AddPhotos style={{ width: "100%", maxWidth: 420 }} />
        <p className="mono" style={{ margin: "0 0 16px", color: "#5B6767" }}>JPG · PNG · HEIC · MP4 · MOV</p>
      </div>
    </AppScreen>
  );
}
