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
library is stand-in stock photos, and the QR codes and book ID on pages are placeholders until the book is
ordered. “From phone” works when logged in. The order total is not shown. The code is in
`components/studio/`.

New books and new pages in the desktop editor start blank, for free design: a photo clicked or dropped
on bare page is placed freely, and can cross to the facing page. Layouts are optional starting points.
The first press on a layout’s photo space turns that page’s spaces into ordinary boxes (`freePage` in
`model.ts`) to move, resize, turn, layer or delete; choosing a layout again takes them back. The phone
designer still starts from layouts.

The desktop editor shows one spread at a time, chosen in the strip below, with move, lock, duplicate,
delete and add above it. A locked spread cannot be changed there until unlocked (the phone designer does not enforce
this). Picked objects can be flipped and made see-through. Clicking the open tool folds its panel away.

**Sizes** gives a page its own shape (poster, invitation, card, social post or a typed size) with white
paper round it; it is still a page of the 28 × 21 cm book. **Remove background** on a photo runs MODNet
(Apache 2.0) in the browser: the photo is not sent anywhere, and the model (about 25 MB) comes from
Hugging Face on first use. It is made for photos of people.

**Download** charges ₦50 through Paystack, then shows the print sheets to save as PDF (pages and cover),
without QR codes. Nothing is stored: `lib/server/download.ts` asks Paystack what the payment was for.
A payment covers the book as it was saved when paid. Desktop only. Not yet run against real Paystack.

Elements can be clicked or dragged onto a page. A picked item can be copied and pasted (Ctrl+C,
Ctrl+V, across pages), lined up with the page, and locked. “Guides” shows where words are safe from
trimming and the fold, and “Check book” (also run on Order) lists empty photo spaces, photos that may
print blurry, leftover cover placeholders and words or codes too near an edge. The margins come from
the print settings (see Print files).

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

1. Supabase: run every file in `supabase/migrations/` in number order. Turn on email and phone log in. Put
   `{{ .Token }}` in the email template so it sends a code, not a link. For Google log in, add the
   provider and allow `<site>/auth/callback` as a redirect address.
2. Cloudflare R2: create a private bucket, and give it a CORS rule allowing `PUT` and `GET` from
   the site's address with the `Content-Type` header.

The Supabase and R2 code has not yet been run against real accounts. Sending codes by WhatsApp
(with Termii SMS as fallback) needs a Supabase "Send SMS" hook, which is not written yet.

Still missing from the library: resuming uploads after the app is closed (adding the files again
skips the saved ones), converting HEIC photos and iPhone video for other browsers (the planned
background worker), low-quality warnings.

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

### Phone designer

`/create` (template, photos, size and cover) then `/design?book=<id>`, logged in. It edits the same
saved book as the Studio, with the same page drawing: add photos from the phone, swap, move, crop and
zoom, filters, layouts, pages, undo, preview and order. Templates, Elements, Backgrounds and the bar
for the picked thing are the Studio's own components, so a change to them shows in both. Tap something
to pick it up, drag it to move it and pull the handles to resize or turn it; tap it again for its words
or photo. “Left” and “Right” show one page at a time, and there are guides and the book check (also
run on Order). Wide screens are sent to the Studio. Code is in `components/phone/`.

Not on the phone: using it without logging in, and the History list. Only the 28 × 21 cm shape can be
chosen.

### Shop and admin

**Customers:** My books (a book with no order can be deleted), ordering (size, cover, copies, address, payment), order status, cancel and
change address, reprint, in-app notifications, delivery information, and the public book page at
`/book?code=NC-XXXX-XXXX` that the QR code opens. Only the cover is public until the owner turns on
viewing, and visitors only ever get small copies of photos.

**Rules:** an order keeps a locked copy of the book, and a reprint keeps the same book ID. Photos in a
paid order can't be deleted. An order is marked paid only after Paystack confirms the amount.
Cancelling is allowed until the order is sent to print; a new address must have the same delivery price.

**Team console** (`/admin`): dashboard, orders (search, filter, CSV, status updates, messages to the
customer, original photo downloads), prices, delivery zones, waitlist and customers, staff. Roles:
owner, operations, support, marketing. Staff log in with an emailed code and must be on the staff list.
Refunds can be sent through Paystack from the order, or made by hand and marked there.

**Messages** (owner and marketing): a site-wide announcement banner, and messages to customers,
the waitlist or one person, in the app or by email, with preview, a test to yourself, scheduling and
retrying failed emails. News goes only to people who agreed to marketing, with an unsubscribe link.
A scheduled message goes when its time has passed and the site next has a visitor, or at the daily
run in `vercel.json` (set `CRON_SECRET` to lock that address).

**Also in the console:** the team is emailed about new paid orders and refunds due; staff can cancel,
undo a status, fix an address, record courier and tracking, refund through Paystack and email a job
sheet (no print files) to the printer. Sales figures, order search by customer and date, customer
pages, discount codes, an activity log, and taking down shared albums, events, cards and books.

**Local mode:** made-up test prices, a stand-in payment page where no money moves, and the first
person to log in at `/admin/login` becomes owner. Orders are kept in `.data/shop.json`.

**Real services:**

1. Supabase: run `supabase/migrations/0010_shop.sql`.
2. Set `NCHETA_OWNER_EMAIL` (the first owner), `NCHETA_SITE_URL` and `PAYSTACK_SECRET_KEY`. In
   Paystack, set the webhook to `<site>/api/paystack/webhook`. Optionally set `NCHETA_WHATSAPP`
   (digits with country code) to show the WhatsApp help buttons.
3. In the console, enter real prices and delivery prices. Nothing can be ordered until you do.

The Paystack and Supabase code has not yet been run against real accounts.

### Memory Cards

`/cards` shows your own cards and the templates to start from. A card has a name, To, From, a message,
up to 10 photos and 3 videos (200 MB each) from the library or the device, with a few words on each,
and one voice note of up to a minute. Share it by link, QR image or WhatsApp; the person opens
`/c/<code>` without an account. The link can be turned off, and the card deleted.

- **Adding a template:** add an entry to `TEMPLATES` in `lib/cards.ts`. There is one so far, Birthday.
- Photos are sent as copies up to 1600 px, redrawn by the maker's browser, so they carry no location
  or camera details. Where a copy can't be made, the small preview is sent. **Videos are sent as the
  original file**, which can include where it was filmed.
- Cards are kept with the shop's records (`shop_docs`), so they need `0010_shop.sql`. With R2, the
  `GET` rule in its CORS settings is needed to make the photo copies.
- Voice notes and copies don't count towards the 5 GB limit. A card's photos can still be deleted from
  the library, and then come off the card.
- Not yet run on real Supabase and R2, or on a real phone.

### Account, notifications and team notes

- Account: orders, notifications, log-in methods (add a phone number or email), saved addresses, email updates,
  and deleting the account. Deleting keeps order records and is refused while a book is on its way or a refund is owed.
- Email updates need the Resend settings. WhatsApp updates need `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID` and an approved
  template named in `NCHETA_WHATSAPP_TEMPLATE`; without them the switch is hidden. Neither WhatsApp sending nor
  Supabase's log-in method and account removal calls have been run against real accounts.
- With the Resend settings, the code for adding an email goes through Resend. Without them, Supabase's
  "change email" template also needs `{{ .Token }}`.
- Console: internal notes on orders, search and filters on waitlist and customers, template switches, and an
  invitation email to new staff.

### Shared albums and offline

- An album's “Invite family” page makes a link (`/a/<code>`). People with it see small copies of the photos; if the
  owner allows adding, they log in and add photos, which are saved in the owner's library and use the owner's space.
  Videos show as a still picture, and guests can't add videos. The owner can remove a person or stop sharing.
- `public/sw.js` shows `/offline` when a page can't load, and the app shows a notice while the connection is down.
  It works only in a production build, and uploads still need Ncheta to stay open.
- Not yet run against real Supabase and R2.

### Event QR codes, phone upload and scanning

- `/events`: create an event, print its table card, and guests who scan it add photos at `/e/<code>` with no
  account. Photos go into an album in the host's library and use the host's space. The host can approve or hide
  them, stop taking photos, or delete the event. Each guest can add 100 photos and an event holds 2,000,
  25 MB each. Uploads are limited in the app (`lib/server/drop-limit.ts`): 600 photos an hour from one
  address and 1,000 an hour through one link.
- Studio “From phone” shows a QR code, good for 15 minutes, that opens `/p/<code>`.
- QR codes are drawn with `qrcode.react` and read in “Find a book” with `qr-scanner`.
- A phone can't reach `localhost`, so try the codes on a deployed site. Not yet run against real Supabase and R2.

### Print files

For a paid order, staff open `cover.pdf` and `pages.pdf` from the order in `/admin` and choose
“Save as PDF”, or run this on a computer with Google Chrome:

```
npm run print -- NC-12345     # writes print-files/NC-12345/ (customer photos: never commit)
```

The command needs `NCHETA_PRINT_KEY` (24 random characters or more) set both on the site and on this
computer, and `NCHETA_PRINT_FROM` if the site is not `http://localhost:3000`. The site also needs
`NCHETA_SITE_URL`, which the printed QR codes point to.

| File | What is in it |
| --- | --- |
| `pages.pdf` | One page per sheet, 20–80 pages, 286 × 216 mm: a 280 × 210 page with 3 mm bleed |
| `cover.pdf` | One flat sheet: back, spine, front, with 3 mm bleed (softcover) or 18 mm wrap (hardcover) |

Photos come from the original uploads at up to 300 dpi, and anything below 200 dpi is reported.
Words belong 10 mm inside the cut edge and 15 mm from the binding. All of these figures, and the
spine width, are in `lib/print.ts`.

**Check with the printer before the first real order:** whether the two pages shown together on
screen face each other in the bound book (page 1 often sits alone on the right), the spine width for
each page count, the hardcover wrap, the bleed, paper and colour profile. The files are **RGB**: they
are not converted to CMYK, so the printer must convert them or a conversion step must be added. A
HEIC photo cannot be drawn and holds the file back. Some lettering is embedded as Type 3 fonts, which
some printers' checks reject. In the fonts used, a tone mark over a dotted letter (as in Yoruba “ọ́”)
sits slightly to the side, on screen and in print.

### Not built yet

- Sending print files to the printer automatically, and CMYK conversion.
- Order updates by SMS. Email and WhatsApp copies of notifications are sent only when set up (see below).
- Square page shapes: the designers draw 28 × 21 cm pages, so only that size can be ordered.
- Template upload in the console. Templates can be switched on and off.
- Sending print files to the printer again from an order.
- Recap, gifts, family tree, WhatsApp upload and the other growth screens (G-20 to G-31). Their screens are still the design's samples
  (listed at `/screens`).

**Before any public deployment:**

- The walking crowd on the log-in screen (`components/ui/skiper39.tsx`) is from Skiper UI. Its free
  licence requires visible credit to Skiper UI; Skiper UI Pro does not. The figures are from Open Peeps.

- Waitlist sign-ups are saved in the database with the shop's records (`shop_docs`, one per email;
  `.data/shop.json` in local mode) and listed in the console under Waitlist & customers. Each new
  sign-up gets a confirmation email when `RESEND_API_KEY` and `NCHETA_EMAIL_FROM` are set. Sign-ups
  saved earlier to a Vercel Blob store still show while that store stays connected. The form has a
  hidden bot trap, and a Vercel firewall rule limits `POST /api/waitlist` to 10 a minute per address.
- With those two email settings, log-in codes sent to an email address also go through Resend, at
  most 5 an hour per address.
- Every email uses the design file's "Emails" page: the shell and blocks are in
  `lib/server/mail/layout.ts`, the wording in `lib/server/mail/templates.ts`, and its two pictures in
  `public/email/`. Links and pictures use `NCHETA_SITE_URL` (or Vercel's production address). Set
  `NCHETA_REPLY_TO` only if someone reads replies; the emails then say so. Built so far: waitlist,
  log-in and add-email codes, staff invite, order updates, storage warning and team messages. The
  rest of that page waits for the features that would send them.
- `/v3` is homepage design B, kept for comparison with `/`. Remove whichever is not chosen.
- `/screens` has no access control.
- Contact details and legal text are the design's placeholders, and the returns policy is a draft.
- The wordmark is set in type; add the official logo SVG files (`components/Logo.tsx`).
