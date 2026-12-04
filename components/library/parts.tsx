"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { previewUrl, type Photo } from "@/lib/library";
import { addFiles, isBusy, useUploads } from "./upload-queue";

const ACCEPT = "image/jpeg,image/png,image/heic,image/heif,video/mp4,video/quicktime,.heic,.heif,.mov";

/** Opens the phone's gallery or the computer's files, then starts saving. */
export function AddPhotos({ className = "cta", style, children = "Add photos & videos" }: { className?: string; style?: CSSProperties; children?: ReactNode }) {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  return (
    <>
      <button type="button" className={className} style={style} onClick={() => input.current?.click()}>
        {children}
      </button>
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        multiple
        hidden
        onChange={(event) => {
          if (!event.target.files?.length) return;
          addFiles(event.target.files);
          event.target.value = "";
          router.push("/library/uploading");
        }}
      />
    </>
  );
}

/** A way back to the upload screen while files are still saving or need attention. */
export function UploadNotice() {
  const queue = useUploads();
  const failed = queue.items.filter((i) => i.status === "failed").length;
  const left = queue.items.filter((i) => i.status === "waiting" || i.status === "saving").length;
  if (!isBusy(queue) && !failed) return null;
  return (
    <Link href="/library/uploading" className={left ? "upload-notice" : "upload-notice bad"}>
      {left ? `Saving ${left} more ${left === 1 ? "file" : "files"}` : `${failed} not saved`}
      <span>View</span>
    </Link>
  );
}

export function Thumb({ photo }: { photo: Photo }) {
  const src = previewUrl(photo);
  return (
    <>
      {src ? <img src={src} alt={photo.fileName} loading="lazy" decoding="async" /> : <span className="thumb-name mono">{photo.fileName.split(".").pop()}</span>}
      {photo.kind === "video" ? <span className="thumb-video" aria-label="Video">▶</span> : null}
    </>
  );
}

/** A panel that slides up from the bottom. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div data-live onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div className="dim live-dim" onClick={onClose} aria-hidden />
      <div className="sheet live-sheet" role="dialog" aria-modal="true" aria-label={title}>
        <span className="grab" aria-hidden />
        <div className="row">
          <h2 className="h2">{title}</h2>
          <button type="button" className="text-button" onClick={onClose} autoFocus>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
