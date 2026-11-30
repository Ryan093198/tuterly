// tuterly.app: the global home for the TikTok audience (most of it outside
// Australia). proxy.js serves app/global/* at the root of tuterly.app, so
// tuterly.app/ is app/global/page.js and tuterly.app/vault is
// app/global/vault/page.js. Everything else on tuterly.app redirects to the
// same path on tuterly.com.au. See proxy.js.
//
// The audience is mostly 10 to 16, so these pages collect nothing: no forms,
// no email capture, and no Meta Pixel (components/analytics/MetaPixel.jsx
// skips them). Keep it that way unless the children's privacy rules have
// been checked first.

export const GLOBAL_URL = "https://tuterly.app";
export const GLOBAL_HOSTS = ["tuterly.app", "www.tuterly.app"];

export const TIKTOK_HANDLE = "@tuterly";
export const TIKTOK_URL = "https://www.tiktok.com/@tuterly";
export const INSTAGRAM_HANDLE = "@tuterly.app";
export const INSTAGRAM_URL = "https://www.instagram.com/tuterly.app/";

// The app is on TestFlight. When it's live in the App Store, set this to its
// region-neutral link (https://apps.apple.com/app/id...) and the "coming soon"
// badge on tuterly.app becomes a download button.
export const GLOBAL_APP_STORE_URL = null;

// The lesson cards on tuterly.app/, newest first. Each clip is a few silent
// seconds cut from the TikTok video (public/global/*.mp4, ~50 KB each) with a
// poster frame (*.jpg). Add a card when a new lesson is posted.
export const LESSONS = [
  {
    slug: "day1-chocolate",
    tag: "Day 1",
    title: "Mental multiplication",
    hook: "4 × 14? Snap it like a chocolate bar.",
    working: "4 × 10 + 4 × 4 = 40 + 16 = 56",
  },
  {
    slug: "divide-by-five",
    tag: "Trick",
    title: "Dividing by 5",
    hook: "Double it, then hop the decimal one spot left.",
    working: "43 ÷ 5 → 86 → 8.6",
  },
  {
    slug: "times-101",
    tag: "Trick",
    title: "Times 101",
    hook: "Any 2-digit number × 101? Copy and paste it.",
    working: "47 × 101 = 4747",
  },
];
