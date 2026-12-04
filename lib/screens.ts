export type ScreenInfo = { code: string; title: string; route: string; stage: string };

export const SCREENS: ScreenInfo[] = [
  {
    "code": "A-01",
    "title": "Staff log in",
    "route": "/admin/login",
    "stage": "admin"
  },
  {
    "code": "A-02",
    "title": "Dashboard",
    "route": "/admin",
    "stage": "admin"
  },
  {
    "code": "A-03",
    "title": "Orders",
    "route": "/admin/orders",
    "stage": "admin"
  },
  {
    "code": "A-04",
    "title": "Order detail",
    "route": "/admin/orders/detail",
    "stage": "admin"
  },
  {
    "code": "A-05",
    "title": "Pricing",
    "route": "/admin/pricing",
    "stage": "admin"
  },
  {
    "code": "A-06",
    "title": "Delivery zones",
    "route": "/admin/zones",
    "stage": "admin"
  },
  {
    "code": "A-07",
    "title": "Templates",
    "route": "/admin/templates",
    "stage": "admin"
  },
  {
    "code": "A-08",
    "title": "Waitlist & customers",
    "route": "/admin/customers",
    "stage": "admin"
  },
  {
    "code": "A-09",
    "title": "Staff & roles",
    "route": "/admin/staff",
    "stage": "admin"
  },
  {
    "code": "S1",
    "title": "You're on the list — mobile",
    "route": "/waitlist/confirmed",
    "stage": "1"
  },
  {
    "code": "G-01",
    "title": "Recap ready",
    "route": "/recap",
    "stage": "3"
  },
  {
    "code": "G-02",
    "title": "Recap · intro",
    "route": "/recap/intro",
    "stage": "3"
  },
  {
    "code": "G-03",
    "title": "Recap · numbers",
    "route": "/recap/stats",
    "stage": "3"
  },
  {
    "code": "G-04",
    "title": "Recap · top moment",
    "route": "/recap/moments",
    "stage": "3"
  },
  {
    "code": "G-05",
    "title": "Recap · music",
    "route": "/recap/music",
    "stage": "3"
  },
  {
    "code": "G-06",
    "title": "Recap · edit",
    "route": "/recap/edit",
    "stage": "3"
  },
  {
    "code": "G-07",
    "title": "Recap · print your year",
    "route": "/recap/print",
    "stage": "3"
  },
  {
    "code": "G-10",
    "title": "Create event",
    "route": "/events/new",
    "stage": "3"
  },
  {
    "code": "G-11",
    "title": "Event table card (print)",
    "route": "/events/card",
    "stage": "3"
  },
  {
    "code": "G-12",
    "title": "Guest upload (no app)",
    "route": "/events/upload",
    "stage": "3"
  },
  {
    "code": "G-13",
    "title": "Guest done",
    "route": "/events/done",
    "stage": "3"
  },
  {
    "code": "G-14",
    "title": "Host dashboard",
    "route": "/events/host",
    "stage": "3"
  },
  {
    "code": "G-20",
    "title": "Upload by WhatsApp",
    "route": "/whatsapp",
    "stage": "3"
  },
  {
    "code": "G-21",
    "title": "Family chip-in",
    "route": "/chip-in",
    "stage": "3"
  },
  {
    "code": "G-22",
    "title": "Pay my share",
    "route": "/chip-in/pay",
    "stage": "3"
  },
  {
    "code": "G-23",
    "title": "Auto-clean",
    "route": "/clean-up",
    "stage": "3"
  },
  {
    "code": "G-24",
    "title": "On this day & occasions",
    "route": "/on-this-day",
    "stage": "3"
  },
  {
    "code": "G-25",
    "title": "Send as a gift",
    "route": "/gift",
    "stage": "3"
  },
  {
    "code": "G-26",
    "title": "Elders’ voices",
    "route": "/voices",
    "stage": "3"
  },
  {
    "code": "G-27",
    "title": "Restore old photo",
    "route": "/restore",
    "stage": "3"
  },
  {
    "code": "G-28",
    "title": "Family tree page",
    "route": "/family-tree",
    "stage": "3"
  },
  {
    "code": "G-29",
    "title": "Order from abroad",
    "route": "/abroad",
    "stage": "3"
  },
  {
    "code": "G-30",
    "title": "Language & data saver",
    "route": "/language",
    "stage": "3"
  },
  {
    "code": "G-31",
    "title": "Invite friends",
    "route": "/invite",
    "stage": "3"
  },
  {
    "code": "S1",
    "title": "Homepage — desktop",
    "route": "/",
    "stage": "1"
  },
  {
    "code": "S1-04",
    "title": "About",
    "route": "/about",
    "stage": "1"
  },
  {
    "code": "S1-05",
    "title": "FAQs",
    "route": "/faqs",
    "stage": "1"
  },
  {
    "code": "S1-06",
    "title": "Contact",
    "route": "/contact",
    "stage": "1"
  },
  {
    "code": "S1-07",
    "title": "Privacy notice",
    "route": "/privacy",
    "stage": "1"
  },
  {
    "code": "S1-08",
    "title": "Terms",
    "route": "/terms",
    "stage": "1"
  },
  {
    "code": "S1-09",
    "title": "Page not found",
    "route": "/not-found-preview",
    "stage": "1"
  },
  {
    "code": "S1-10",
    "title": "Mobile menu",
    "route": "/menu",
    "stage": "1"
  },
  {
    "code": "S2-01",
    "title": "Sign up / log in",
    "route": "/signin",
    "stage": "2"
  },
  {
    "code": "S2-02",
    "title": "Enter code",
    "route": "/signin/code",
    "stage": "2"
  },
  {
    "code": "S2-03",
    "title": "Welcome",
    "route": "/welcome",
    "stage": "2"
  },
  {
    "code": "S2-04",
    "title": "Library — empty",
    "route": "/library/empty",
    "stage": "2"
  },
  {
    "code": "S2-05",
    "title": "Uploading",
    "route": "/library/uploading",
    "stage": "2"
  },
  {
    "code": "S2-06",
    "title": "Library — albums",
    "route": "/library",
    "stage": "2"
  },
  {
    "code": "S2-07",
    "title": "Library — by date",
    "route": "/library/date",
    "stage": "2"
  },
  {
    "code": "S2-08",
    "title": "Photo viewer",
    "route": "/library/photo",
    "stage": "2"
  },
  {
    "code": "S2-09",
    "title": "Choose a template",
    "route": "/create",
    "stage": "2"
  },
  {
    "code": "S2-10",
    "title": "Select photos",
    "route": "/create/photos",
    "stage": "2"
  },
  {
    "code": "S2-11",
    "title": "Size & cover",
    "route": "/create/format",
    "stage": "2"
  },
  {
    "code": "S2-12",
    "title": "Designer",
    "route": "/design",
    "stage": "2"
  },
  {
    "code": "S2-13",
    "title": "Edit photo",
    "route": "/design/photo",
    "stage": "2"
  },
  {
    "code": "S2-14",
    "title": "Change layout",
    "route": "/design/layout",
    "stage": "2"
  },
  {
    "code": "S2-15",
    "title": "Cover & text",
    "route": "/design/cover",
    "stage": "2"
  },
  {
    "code": "S2-16",
    "title": "Preview",
    "route": "/design/preview",
    "stage": "2"
  },
  {
    "code": "S2-17",
    "title": "Order setup",
    "route": "/order",
    "stage": "2"
  },
  {
    "code": "S2-18",
    "title": "Delivery",
    "route": "/order/delivery",
    "stage": "2"
  },
  {
    "code": "S2-19",
    "title": "Review & pay",
    "route": "/order/review",
    "stage": "2"
  },
  {
    "code": "S2-20",
    "title": "Order confirmed",
    "route": "/order/confirmed",
    "stage": "2"
  },
  {
    "code": "S2-21",
    "title": "Order status",
    "route": "/order/status",
    "stage": "2"
  },
  {
    "code": "S2-22",
    "title": "Find a book",
    "route": "/scan",
    "stage": "2"
  },
  {
    "code": "S2-23",
    "title": "Public book page",
    "route": "/book",
    "stage": "2"
  },
  {
    "code": "S2-24",
    "title": "My books",
    "route": "/books",
    "stage": "2"
  },
  {
    "code": "S2-25",
    "title": "Book detail",
    "route": "/books/detail",
    "stage": "2"
  },
  {
    "code": "S2-26",
    "title": "Orders",
    "route": "/orders",
    "stage": "2"
  },
  {
    "code": "S2-27",
    "title": "Account",
    "route": "/account",
    "stage": "2"
  },
  {
    "code": "S2-28",
    "title": "Delivery information",
    "route": "/delivery",
    "stage": "2"
  },
  {
    "code": "S2-29",
    "title": "Returns & reprints",
    "route": "/returns",
    "stage": "2"
  },
  {
    "code": "S2-30",
    "title": "Payment failed",
    "route": "/order/failed",
    "stage": "2"
  },
  {
    "code": "S2-31",
    "title": "Notifications",
    "route": "/notifications",
    "stage": "2"
  },
  {
    "code": "S2-32",
    "title": "Offline",
    "route": "/offline",
    "stage": "2"
  },
  {
    "code": "S2-33",
    "title": "Upload failed",
    "route": "/library/upload-failed",
    "stage": "2"
  },
  {
    "code": "S2-34",
    "title": "My books — empty",
    "route": "/books/empty",
    "stage": "2"
  },
  {
    "code": "S2-35",
    "title": "Cancel order",
    "route": "/order/cancel",
    "stage": "2"
  },
  {
    "code": "S2-36",
    "title": "Edit address",
    "route": "/order/address",
    "stage": "2"
  },
  {
    "code": "S25-01",
    "title": "Choose a card",
    "route": "/cards",
    "stage": "2.5"
  },
  {
    "code": "S25-02",
    "title": "Card builder",
    "route": "/cards/build",
    "stage": "2.5"
  },
  {
    "code": "S25-03",
    "title": "Voice note",
    "route": "/cards/voice",
    "stage": "2.5"
  },
  {
    "code": "S25-04",
    "title": "Card preview",
    "route": "/cards/preview",
    "stage": "2.5"
  },
  {
    "code": "S25-05",
    "title": "Share card",
    "route": "/cards/share",
    "stage": "2.5"
  },
  {
    "code": "S25-06",
    "title": "Receiver view",
    "route": "/c/demo",
    "stage": "2.5"
  },
  {
    "code": "S25-07",
    "title": "Invite to album",
    "route": "/albums/invite",
    "stage": "2.5"
  },
  {
    "code": "S25-08",
    "title": "Guest album view",
    "route": "/albums/guest",
    "stage": "2.5"
  },
  {
    "code": "S1",
    "title": "Join the waitlist — mobile",
    "route": "/waitlist",
    "stage": "1"
  },
  {
    "code": "D-01",
    "title": "Studio — desktop editor (D-01 to D-07)",
    "route": "/studio",
    "stage": "studio"
  }
];
