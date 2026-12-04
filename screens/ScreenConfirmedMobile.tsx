import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { InviteButtons, JoinedGreeting } from "@/components/WaitlistConfirmed";
import "@/components/waitlist-confirmed.css";

const PRINTS = [
  ["/photos/mother-baby.jpg", "A new baby"],
  ["/photos/wedding-couple.jpg", "The wedding"],
  ["/photos/graduate.jpg", "Graduation"],
];

const STEPS = [
  ["You’re on the list", "Done. Your place is saved."],
  ["Ncheta opens in your city", "We’ll WhatsApp you that day."],
  ["Make your first book", "Add your photos, design it, and have it delivered."],
];

const COLOURS = ["#B2FA63", "#FF7833", "#B2A1FF", "#FFFFFF"];

// Worked out from the number, not at random, so the server and the browser draw the same thing.
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  background: COLOURS[i % COLOURS.length],
  borderRadius: i % 3 === 0 ? "999px 999px 0 0" : i % 3 === 1 ? "50%" : "0",
  animationDelay: `${((i * 53) % 90) / 100}s`,
  "--drift": `${((i * 29) % 120) - 60}px`,
  "--spin": `${((i * 71) % 720) - 360}deg`,
}));

// Design: You're on the list. Made wider and livelier than the phone design it came from.
export default function ScreenConfirmedMobile() {
  return (
    <main className="joined">
      <div className="joined-confetti" aria-hidden="true">
        {CONFETTI.map((style, i) => <i key={i} style={style as CSSProperties} />)}
      </div>
      <div className="joined-wrap">
        <section className="joined-news">
          <Logo tone="lime" style={{ width: "112px", height: "30px" }} />
          <p className="mono" style={{ margin: 0, color: "#C3CCC6" }}>Waitlist · confirmed</p>
          <JoinedGreeting />
          <ol className="joined-steps">
            {STEPS.map(([title, note], i) => (
              <li key={title} className={i === 0 ? "done" : undefined}>
                <i aria-hidden="true">{i === 0 ? "✓" : i + 1}</i>
                <div>
                  <b>{title}</b>
                  <span>{note}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="joined-prints" aria-hidden="true">
          {PRINTS.map(([src, caption]) => (
            <figure key={src}>
              <img src={src} alt="" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <section className="joined-share">
          <h2>Know someone with a big day coming?</h2>
          <p>Share Ncheta with a friend planning a wedding, a naming ceremony or a graduation.</p>
          <InviteButtons />
          <Link href="/">Back to homepage</Link>
        </section>
      </div>
    </main>
  );
}
