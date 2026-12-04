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

The desktop editor at `/studio` (designs D-01 to D-07, windows 1024px and wider; `/design`
sends those there) works in the browser: placing and swapping photos, adding photos from the
computer, cropping and photo looks, filling empty spaces, 48 templates, 70 layouts, backgrounds and
patterns, an Elements tab (search, recently used, shapes, lines, photo frames, stickers and page
marks), fonts, starting a new book, text, undo and history, adding and
reordering pages, and a page-turning preview. It keeps one book in this browser only. The photo
library is stand-in stock photos, and the QR codes and book ID on pages are placeholders.
Adding photos from a phone, print files and the order total are not connected. The code is in
`components/studio/`.

Elements can be clicked or dragged onto a page. A picked item can be copied and pasted (Ctrl+C,
Ctrl+V, across pages), lined up with the page, and locked. “Guides” shows where words are safe from
trimming and the fold, and “Check book” (also run on Order) lists empty photo spaces, photos that may
print blurry, leftover cover placeholders and words or codes too near an edge. The margins are guesses
until the printer gives theirs: change `SAFE` and `FOLD` in `components/studio/checks.ts`.

Open-source material: stickers are Microsoft's Fluent Emoji (MIT, `public/stickers/LICENSE.txt`),
fonts are from Google Fonts (SIL Open Font License), and the background patterns, shapes and lines are our own.

### Accounts and photo library

Log in with a 6-digit code (phone or email), the welcome step, adding photos and videos with
progress and retry, the library by album and by date, the photo viewer (download, share, delete),
albums, the 5 GB limit, and the account screen. These pages need you to be logged in.

**Local mode** (no `.env.local`): accounts and files are kept in `.data/` on this computer, no
message is sent, and the log-in code is shown on screen. It only runs in development, because
anyone could log in as any number.

**Real services** (copy `.env.example` to `.env.local`, or set the same values in Vercel):

1. Supabase: run `supabase/migrations/0001_library.sql`. Turn on email and phone log in. Put
   `{{ .Token }}` in the email template so it sends a code, not a link. For Google log in, add the
   provider and allow `<site>/auth/callback` as a redirect address.
2. Cloudflare R2: create a private bucket, and give it a CORS rule allowing `PUT` and `GET` from
   the site's address with the `Content-Type` header.

The Supabase and R2 code has not yet been run against real accounts. Sending codes by WhatsApp
(with Termii SMS as fallback) needs a Supabase "Send SMS" hook, which is not written yet.

Still missing from the library: resuming uploads after the app is closed (adding the files again
skips the saved ones), converting HEIC photos and iPhone video for other browsers (the planned
background worker), low-quality warnings and account deletion.

### Studio and accounts

`/studio` works with or without logging in.

- Not logged in: the book stays in this browser. “Log in to save to your account” returns to the Studio afterwards.
- Logged in: the book saves to the account as you work, photos come from the library, and added photos go into it.
  If this computer has a book from before, the Studio asks before copying it in. Sample photos are left out.
- A saved book holds only the owner’s library photos (`lib/server/books.ts`), so it can be printed later.
  `/studio?book=<id>` opens one; plain `/studio` opens the one worked on last.
- On Supabase, run `supabase/migrations/0002_books.sql` after `0001`.

Not handled yet: deleting a library photo empties the places a book used it, and two windows editing
one book overwrite each other (last save wins).

### Shop and admin

**Customers:** My books, ordering (size, cover, copies, address, payment), order status, cancel and
change address, reprint, in-app notifications, delivery information, and the public book page at
`/book?code=NC-XXXX-XXXX` that the QR code opens. Only the cover is public until the owner turns on
viewing, and visitors only ever get small copies of photos.

**Rules:** an order keeps a locked copy of the book, and a reprint keeps the same book ID. Photos in a
paid order can't be deleted. An order is marked paid only after Paystack confirms the amount.
Cancelling is allowed until the order is sent to print; a new address must have the same delivery price.

**Team console** (`/admin`): dashboard, orders (search, filter, CSV, status updates, messages to the
customer, original photo downloads), prices, delivery zones, waitlist and customers, staff. Roles:
owner, operations, support, marketing. Staff log in with an emailed code and must be on the staff list.
Refunds are made by hand in Paystack, then marked as sent here.

**Local mode:** made-up test prices, a stand-in payment page where no money moves, and the first
person to log in at `/admin/login` becomes owner. Orders are kept in `.data/shop.json`.

**Real services:**

1. Supabase: run `supabase/migrations/0010_shop.sql`.
2. Set `NCHETA_OWNER_EMAIL` (the first owner), `NCHETA_SITE_URL` and `PAYSTACK_SECRET_KEY`. In
   Paystack, set the webhook to `<site>/api/paystack/webhook`. Optionally set `NCHETA_WHATSAPP`
   (digits with country code) to show the WhatsApp help buttons.
3. In the console, enter real prices and delivery prices. Nothing can be ordered until you do.

The Paystack and Supabase code has not yet been run against real accounts.

### Not built yet

- **Print files** (`cover.pdf`, `pages.pdf`) and sending them to a printer. This needs the printer's
  page size, bleed, spine width and colour profile.
- Order updates by WhatsApp, SMS and email: notifications are in the app only.
- The phone designer (those screens are still the design's samples), so books are made on a computer.
- Template upload and publishing in the console (the screen is a sample).
- The offline screen, Memory Cards and shared albums.

**Before any public deployment:**

- The walking crowd on the log-in screen (`components/ui/skiper39.tsx`) is from Skiper UI. Its free
  licence requires visible credit to Skiper UI; Skiper UI Pro does not. The figures are from Open Peeps.

- Waitlist sign-ups are saved to a **private** Vercel Blob store, one file per sign-up under
  `waitlist/`. Connect the store to the project in Vercel (Storage tab). Without one, your own
  computer writes to `.data/waitlist.jsonl` and the live site refuses with an error.
- `/v3` is homepage design B, kept for comparison with `/`. Remove whichever is not chosen.
- `/screens` has no access control.
- Contact details and legal text are the design's placeholders, and the returns policy is a draft.
- The wordmark is set in type; add the official logo SVG files (`components/Logo.tsx`).
