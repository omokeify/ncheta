// Two lifestyle tiles: a stack of instant prints, and a box of memories. Stock stand-ins with our own covers.
import { Cover, Mark, Photo, type Shot } from "./covers";

const Print = ({ shot, className }: { shot?: Shot; className: string }) => (
  <div className={`print ${className}`}>
    <div className="print-pic">
      {shot ? <Photo shot={shot} /> : (
        <>
          <Photo shot={["linen", "50% 5%"]} />
          <Cover name="naming" className="p1" />
          <Cover name="graduation" className="p2" />
          <Cover name="owambe" className="p3" />
          <Cover name="birthday" className="p4" />
        </>
      )}
    </div>
    <Mark />
  </div>
);

export function Moments() {
  return (
    <section className="moments" aria-label="Books in real life">
      <div className="tile prints" role="img" aria-label="Instant prints of people enjoying their books and albums">
        <div className="backdrop"><Photo shot={["friends-prints", "50% 45%"]} /></div>
        <Print className="a" shot={["sofa-book", "55% 50%"]} />
        <Print className="b" />
        <Print className="c" shot={["family-album", "65% 50%"]} />
        <Print className="d" shot={["red-book", "40% 55%"]} />
      </div>
      <div className="tile keepbox" role="img" aria-label="Photo books and prints kept together in a box">
        <div className="backdrop"><Photo shot={["linen", "50% 0%"]} /></div>
        <Cover name="lagos" className="k1" />
        <Cover name="wedding" className="k2" />
        <div className="loose">
          {(["wedding-dance", "grandmother", "party", "family", "graduate"] as const).map((n) => <span key={n}><Photo shot={[n]} /></span>)}
        </div>
        <div className="box-front"><Mark /></div>
        <div className="row-prints">
          {(["dance", "mother-baby", "wedding-hands", "headwrap"] as const).map((n) => <span key={n}><Photo shot={[n]} /></span>)}
        </div>
      </div>
    </section>
  );
}
