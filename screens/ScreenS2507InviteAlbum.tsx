import { endSharing, removeGuest } from "@/app/actions/albums";
import { InviteOptions } from "@/components/albums/InviteOptions";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import type { ShareMode } from "@/lib/shares";

type Props = { code: string; mode: ShareMode; albumId: string; album: string; members: { id: string; name: string; adds: boolean }[] };

const COLOURS = ["#FF7833", "#B2A1FF", "#B2FA63"];

// Design: S25-07 Invite to album
export default function ScreenS2507InviteAlbum({ code, mode, albumId, album, members }: Props) {
  return (
    <AppScreen className="s-s25-07" background="#FFFFFF">
      <Header back={`/library/album?id=${albumId}`} title="Invite family" sub={album} />
      <div className="shop-body">
        <InviteOptions code={code} mode={mode} album={album} />
        <p className="p small">Anyone with the link can see this album. Photos people add are saved in your library and use your storage.</p>
        <h2 className="h2">In this album</h2>
        {members.map((m, i) => (
          <div key={m.id} className="row">
            <div className="member">
              <span className="avatar small" style={{ background: COLOURS[i % COLOURS.length] }} aria-hidden="true">{m.name[0]?.toUpperCase()}</span>
              <span><b>{m.name}</b><span className="mono">{m.adds ? "Can add photos" : "Can view"}</span></span>
            </div>
            <form action={removeGuest}>
              <input type="hidden" name="code" value={code} />
              <input type="hidden" name="member" value={m.id} />
              <button type="submit" className="text-button danger">Remove</button>
            </form>
          </div>
        ))}
        {members.length ? (
          <p className="p small">Removing someone stops them adding photos. What they already added stays.</p>
        ) : (
          <p className="p">Nobody has joined yet.</p>
        )}
        <form action={endSharing}>
          <input type="hidden" name="code" value={code} />
          <input type="hidden" name="album" value={albumId} />
          <button type="submit" className="text-button danger">Stop sharing this album</button>
        </form>
      </div>
    </AppScreen>
  );
}
