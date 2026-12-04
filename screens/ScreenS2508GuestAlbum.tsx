import Link from "next/link";
import { GuestAdd } from "@/components/albums/GuestAdd";
import { AppScreen } from "@/components/AppScreen";
import { Logo } from "@/components/Logo";
import { shareMedia, sharePath } from "@/lib/shares";

export type GuestView = {
  code: string;
  name: string;
  owner: string;
  photos: { id: string; video: boolean }[];
  adding: number;
  /** What this visitor can do here. */
  visitor: "owner" | "adder" | "viewer" | "signed-out";
  albumId: string;
};

// Design: S25-08 Guest album view
export default function ScreenS2508GuestAlbum({ code, name, owner, photos, adding, visitor, albumId }: GuestView) {
  return (
    <AppScreen className="s-s25-08" background="#FFFFFF">
      <div className="row" style={{ padding: 16 }}>
        <Logo tone="ink" style={{ width: "112px", height: "30px" }} />
        <span className="mono" style={{ color: "#5B6767" }}>Shared album</span>
      </div>
      <div className="shop-body">
        <h1 className="h1">{name}</h1>
        <div className="member">
          <span className="avatar small" aria-hidden="true">{owner[0]?.toUpperCase()}</span>
          <span className="p">
            Shared by {owner} · {photos.length} {photos.length === 1 ? "photo" : "photos"}
            {adding ? ` · ${adding} ${adding === 1 ? "person" : "people"} adding` : ""}
          </span>
        </div>
        {photos.length ? (
          <div className="ag3 shared-grid">
            {photos.map((p, i) => (
              <div key={p.id}>
                <img src={shareMedia(code, p.id)} alt={`${p.video ? "Video" : "Photo"} ${i + 1}`} loading="lazy" />
                {p.video ? <span aria-hidden="true">▶</span> : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="p">No photos here yet.</p>
        )}
        {visitor === "signed-out" || visitor === "adder" ? (
          <p className="tip">
            {owner} invited you to add your photos.{visitor === "signed-out" ? ` We’ll ask you to log in once, so ${owner} knows who added what.` : ""}
          </p>
        ) : null}
      </div>
      <div className="shop-foot">
        {visitor === "adder" ? <GuestAdd code={code} owner={owner} /> : null}
        {visitor === "signed-out" ? <a className="cta" href={`/auth/return?to=${sharePath(code)}`}>Add your photos</a> : null}
        {visitor === "owner" ? <Link className="cta" href={`/albums/invite?album=${albumId}`}>Manage sharing</Link> : null}
        {visitor === "viewer" ? <Link className="cta2" href="/signin">Make your own album</Link> : null}
      </div>
    </AppScreen>
  );
}
