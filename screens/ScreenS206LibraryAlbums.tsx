"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppScreen } from "@/components/AppScreen";
import { AlbumPicker } from "@/components/library/AlbumPicker";
import { AddPhotos, Thumb, UploadNotice } from "@/components/library/parts";
import { StorageMeter } from "@/components/ds";
import { countLabel, gigabytes, type Album, type Photo } from "@/lib/library";

function AlbumCard({ href, name, photos }: { href: string; name: string; photos: Photo[] }) {
  return (
    <Link href={href} className="album-card">
      <div className="cover">{photos[0] ? <Thumb photo={photos[0]} /> : <span className="arch" aria-hidden />}</div>
      <div>
        <p className="name">{name}</p>
        <p className="mono">{countLabel(photos)}</p>
      </div>
    </Link>
  );
}

// Design: S2-06 Library — albums
export default function ScreenS206LibraryAlbums({ photos, albums, used }: { photos: Photo[]; albums: Album[]; used: number }) {
  const [creating, setCreating] = useState(false);
  const router = useRouter();

  return (
    <AppScreen className="s-s2-06" background="#FFFFFF" nav="Library">
      <header className="row" style={{ padding: "16px 16px 8px" }}>
        <h1 className="h1" style={{ fontSize: 32 }}>Your library</h1>
        <button type="button" className="back" aria-label="New album" onClick={() => setCreating(true)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </header>
      <nav className="seg view-switch" aria-label="Library view">
        <span className="on" aria-current="page">Albums</span>
        <Link href="/library/date">By date</Link>
      </nav>
      <UploadNotice />
      <div style={{ padding: "16px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <StorageMeter used={gigabytes(used)} total={5} />
        <AddPhotos />
        {/* On a wide screen /design opens the Studio. */}
        <Link href="/design" className="cta2">Make a book</Link>
      </div>
      <div className="ag2" style={{ padding: "16px 16px 24px", display: "grid", gap: "16px 12px" }}>
        <AlbumCard href="/library/date" name="All photos" photos={photos} />
        {albums.map((album) => (
          <AlbumCard key={album.id} href={`/library/album?id=${album.id}`} name={album.name} photos={photos.filter((p) => album.photoIds.includes(p.id))} />
        ))}
      </div>
      {creating ? <AlbumPicker albums={albums} photoIds={[]} onClose={() => setCreating(false)} onDone={(id) => router.push(`/library/album?id=${id}`)} /> : null}
    </AppScreen>
  );
}
