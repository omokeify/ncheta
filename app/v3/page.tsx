// Homepage design B ("shop style"), kept apart from the current homepage until one is chosen.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BookPeek } from "@/components/BookPeek";
import { DemoQR } from "@/components/DemoQR";
import { SourceCapture } from "@/components/SourceCapture";
import { Carousel } from "./Carousel";
import { Menu } from "./Menu";
import { Moments } from "./Moments";
import { Cover, Magazine, Mark, Photo, Spread, Standing, type CoverName } from "./covers";
import "./v3.css";

export const metadata: Metadata = { title: "Ncheta: your moments, forever kept", robots: { index: false } };

const SERIES: { title: string; line: string; cover?: CoverName; isNew?: boolean }[] = [
  { title: "wedding series", line: "your big day, both families", isNew: true },
  { title: "owambe series", line: "the aso ebi, the dancing, the joy", cover: "owambe" },
  { title: "december series", line: "home for Christmas, all together", cover: "december", isNew: true },
  { title: "city series", line: "your year in the city", cover: "lagos" },
  { title: "naming series", line: "first name, first photos", cover: "naming" },
  { title: "milestone series", line: "seventy years, page by page", cover: "birthday" },
  { title: "memorial series", line: "a gentle place to remember them", cover: "memory" },
];

const STORY = [
  ["memory, kept", "Ncheta is Igbo for memory, remembrance. The moments that matter shouldn’t live only on a phone."],
  ["designed to be loved", "Bold covers made for our celebrations. We lay out the pages; you swap, crop and caption."],
  ["your story, your way", "Photos, videos and voice notes. Make a book, a Memory Card or a shared album."],
  ["never lost", "Every book has a code that links to its digital copy, so it can be printed again."],
];

const FOOTER: [string, [string, string][]][] = [
  ["navigate", [["home", "#top"], ["about", "/about"], ["faq", "/faqs"]]],
  ["make", [["templates", "/create"], ["memory cards", "/cards"]]],
  ["help", [["delivery", "/delivery"], ["contact", "/contact"], ["terms", "/terms"], ["privacy", "/privacy"]]],
];

const Pill = ({ href, tone = "dark", children }: { href: string; tone?: "dark" | "white" | "lime"; children: ReactNode }) => (
  <Link className={`pill3 ${tone}`} href={href}>{children}</Link>
);

export default function HomeV3() {
  // A design still being weighed up: for building only, not the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="v3">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&display=swap" precedence="default" />
      <SourceCapture />

      <div className="strip">
        <p><span>✓ pay in naira</span><span>✓ digital copy kept</span></p>
        <Link href="/waitlist">launching in Enugu &amp; Lagos · join the waitlist</Link>
      </div>

      <main>
        <section id="top" className="hero block">
          <div className="hero-covers">
            {(["december", "wedding", "owambe", "birthday", "lagos", "naming", "graduation", "memory"] as const).map((name, i) => (
              <Cover key={name} name={name} className={`hc${i + 1}`} />
            ))}
          </div>
          <div className="hero-front">
            <header>
              <Menu>
                <summary aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 7h18M3 12h18M3 17h18" /></svg></summary>
                <nav aria-label="Menu"><a href="#shop">shop</a><Link href="/about">about</Link><Link href="/faqs">faq</Link><Link href="/waitlist">join the waitlist</Link></nav>
              </Menu>
              <nav className="links" aria-label="Main"><a href="#top">home</a><a href="#shop">shop</a><Link href="/about">about</Link><Link href="/faqs">faq</Link></nav>
              <Mark />
              <div className="head-end">
                <Pill href="/waitlist" tone="white">join the waitlist</Pill>
                <Link className="account" href="/signin" aria-label="Account"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg></Link>
              </div>
            </header>
            <div className="hero-words">
              <h1>your moments,<br />forever kept</h1>
              <p>custom photo books that turn your memories into something real</p>
              <a className="pill3 white" href="#shop">shop the collection</a>
            </div>
            <p className="proof"><span>pay in naira</span><span>delivered to you</span><span>reprint any time</span></p>
          </div>
        </section>

        <section id="shop" className="block soft shop" aria-label="The collection">
          <Carousel label="Collection">
            <article className="card3">
              <div className="card3-head"><h2>gifting</h2></div>
              <div className="gift-photo"><Photo shot={["mother-baby", "50% 25%"]} /></div>
              <p className="gift-line">find the perfect gift for someone you love</p>
              <Pill href="/create">view templates</Pill>
            </article>
            {SERIES.map((s) => (
              <article key={s.title} className="card3">
                <div className="card3-head"><h2>{s.title}</h2>{s.isNew ? <span>new</span> : null}</div>
                <div className="stage">
                  {s.cover ? <BookPeek name={s.cover} label={s.title}><Standing name={s.cover} /></BookPeek> : (
                    <Spread className="tilted" left={[["designer-couple", "50% 30%"], ["wedding-hands"]]} right={[["wedding-yoruba", "50% 55%"]]} />
                  )}
                </div>
                <h3>custom photobook</h3>
                <p>{s.line}</p>
                <Pill href="/waitlist">start my design</Pill>
              </article>
            ))}
          </Carousel>
        </section>

        <section className="block flatlay" aria-label="Your moments, cover ready">
          <Magazine title="ENUGU" shot={["wedding-orange", "50% 30%"]} tag="Ada’s curated moments" style={{ left: "var(--m1x)", top: "var(--m1y)" }} />
          <Spread className="lay l1" left={[["family", "50% 35%"], ["grandmother", "50% 30%"]]} right={[["wedding-dance", "50% 60%"]]} />
          <Spread className="lay l2" left={[["dance", "50% 65%"]]} right={[["party", "50% 30%"], ["wedding-couple", "50% 30%"]]} />
          <Spread className="lay l3" left={[["grandmother", "50% 30%"], ["family"]]} right={[["wedding-dance", "50% 60%"]]} />
          <Magazine title="LAGOS" shot={["woman-phone", "45% 30%"]} tag="Our year in the city" style={{ left: "var(--m2x)", top: "var(--m2y)", rotate: "-9deg" }} />
          <Magazine title="OWERRI" shot={["wedding-arch", "50% 55%"]} tag="December, together" style={{ left: "var(--m3x)", top: "var(--m3y)", rotate: "10deg" }} />
          <div className="blank">
            <span>your<br />moments</span>
            <span>cover<br />ready</span>
            <Pill href="/waitlist">join the waitlist</Pill>
          </div>
        </section>

        <section className="quality" aria-label="How your book is made">
          <article>
            <div><h2>your photos, in print</h2><p>pages laid out from the photos you choose, ready for you to adjust.</p></div>
            <div className="art"><Photo shot={["designer-couple", "50% 35%"]} /></div>
          </article>
          <article>
            <div><h2>made to be opened again</h2><p>soft or hardcover, in three sizes.</p></div>
            <div className="art peach"><Cover name="owambe" className="q1" /><Cover name="wedding" className="q2" /></div>
          </article>
          <article>
            <div><h2>made to give</h2><p>send a book to the people in it, with a gift note of your own.</p></div>
            <div className="art"><Photo shot={["grandmother", "50% 30%"]} /></div>
          </article>
        </section>

        <Moments />

        <section className="block soft split meet">
          <div className="cloth">
            <Photo shot={["linen"]} />
            <span className="badge" aria-hidden><svg viewBox="0 0 20 26"><path d="M0 26V10a10 10 0 0 1 20 0v16z" fill="#243838" /><circle cx="10" cy="11" r="3.6" fill="#B2FA63" /></svg></span>
            <Cover name="naming" className="c1" />
            <Cover name="december" className="c2" />
            <Cover name="wedding" className="c3" />
          </div>
          <div className="meet-words">
            <div><h2 className="title">meet ncheta</h2><p className="sub">the story behind your stories</p></div>
            <div>
              {STORY.map(([title, text]) => (
                <details key={title} name="story">
                  <summary>{title}<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M1 1l8 8 8-8" /></svg></summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="block soft split memory">
          <div className="memory-words">
            <h2 className="title">the memory card</h2>
            <p className="sub">give the gift of memories</p>
            <Pill href="/cards">explore memory cards</Pill>
          </div>
          <div className="memory-art">
            <Photo shot={["grandfather", "50% 30%"]} />
            <div className="how">
              <h3>how it works</h3>
              <ol><li>Choose a card design.</li><li>Add photos, a video and a voice note.</li><li>Share it as a QR code or a link.</li><li>They open it. No app needed.</li></ol>
              <DemoQR path="/c/demo" label="Open the demo Memory Card" size={112} />
            </div>
          </div>
        </section>

        <section className="block soft covers-row">
          <div className="centred"><h2 className="title">a cover for every story</h2><p className="sub">pick one and make it yours</p></div>
          <Carousel label="Covers">
            {([["lagos", "#FFE9A8"], ["graduation", "#D9DDD6"], ["birthday", "#BFE6D2"], ["owambe", "#E3DDFF"], ["naming", "#FFD3BC"], ["december", "#E5FDCB"]] as const).map(([name, bg]) => (
              <div key={name} className="frame" style={{ background: bg }}><BookPeek name={name} label={`${name} cover`}><Cover name={name} /></BookPeek></div>
            ))}
          </Carousel>
        </section>

        <section className="block family">
          <Photo shot={["family-group", "50% 24%"]} />
          <div>
            <h2>make it a family affair</h2>
            <p>invite family by link to add their own photos to one shared album</p>
          </div>
        </section>

        <section className="block soft help">
          <h2 className="title">need help?</h2>
          <p className="sub">find answers to common questions about books, delivery and reprints</p>
          <Pill href="/faqs">get answers</Pill>
        </section>
      </main>

      <footer className="block soft">
        <div className="foot-photo"><Photo shot={["dance", "50% 62%"]} /><Mark /></div>
        <div className="foot-body">
          <p className="sub">be first to know when we open in your city</p>
          <Pill href="/waitlist">join the waitlist</Pill>
          <div className="foot-cols">
            {FOOTER.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <p>{title}</p>
                {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
              </nav>
            ))}
          </div>
          <p className="fine">2026 ncheta · memory, kept.</p>
        </div>
      </footer>
    </div>
  );
}
