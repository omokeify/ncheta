# Ncheta: memory, kept

Mobile-first web app built from the Ncheta UI design (Next.js, React, TypeScript).

```
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

`/screens` lists every designed screen and its address.

## Layout

| Path | What it holds |
| --- | --- |
| `app/` | Routes, styles, the waitlist API |
| `screens/` | One component per designed screen. First generated from the design files; now ordinary source, edit freely |
| `components/` | Design system pieces, app and admin navigation, waitlist form |
| `app/design.css`, `app/screens.css` | Styles taken from the design |
| `app/responsive.css` | Tablet and desktop adaptation |

## What works and what does not

Works: every screen at phone, tablet and desktop widths, navigation between screens, and the
waitlist form (validation, marketing consent, `?utm_source=` or `?ref=` source tracking).

Not built yet: accounts and log in, uploads and storage, the real album designer, print files,
payments, orders, notifications, QR codes, Memory Cards, shared albums and the admin data.
Those screens show the design's sample data. Unconnected actions show a notice
(`components/Behaviours.tsx`).

**Before any public deployment:**

- Waitlist sign-ups are saved to a **private** Vercel Blob store, one file per sign-up under
  `waitlist/`. Connect the store to the project in Vercel (Storage tab). Without one, your own
  computer writes to `.data/waitlist.jsonl` and the live site refuses with an error.
- `/v3` is homepage design B, kept for comparison with `/`. Remove whichever is not chosen.
- `/admin` and `/screens` have no access control.
- Prices, delivery times, contact details and legal text are the design's placeholders.
- The wordmark is set in type; add the official logo SVG files (`components/Logo.tsx`).
