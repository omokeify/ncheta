"use client";

import { DropPhotos, useDrop } from "./DropPhotos";

export function FromPhone({ code }: { code: string }) {
  const drop = useDrop("p", code);
  return (
    <>
      <DropPhotos drop={drop} label="Choose photos" />
      {drop.done && !drop.busy ? <p className="p centre" role="status">They’re in your library, and on your computer if the code is still showing.</p> : null}
    </>
  );
}
