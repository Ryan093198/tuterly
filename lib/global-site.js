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
// "Watch a trick. Then try it yourself.": the flow, one card per step. Step 1 is a real TikTok lesson; steps 2 and 3
// are animated mock-ups of the app (a Decimals topic test question, then 8 / 8 unlocking that topic's reward for Quinn,
// the Decimal-point bow tie, as the app does for a perfect topic test).
export const FLOW_STEPS = [
  {
    slug: "divide-by-five",
    tag: "1 · Watch",
    title: "Watch the trick",
    hook: "Dividing by 5? Double it, then move the decimal one spot left.",
    working: "43 ÷ 5 → 86 → 8.6",
    cta: "Watch on TikTok →",
    href: "tiktok",
  },
  {
    slug: "try-it-quiz",
    tag: "2 · Try",
    title: "Try it in the Tuterly app",
    hook: "Answer questions on the same skill. Tap the right answer.",
    working: "32 ÷ 5 = 6.4 ✓",
    cta: "Join the waitlist →",
    href: "#waitlist",
  },
  {
    slug: "win-reward",
    tag: "3 · Win",
    title: "Score 100%, win a reward",
    hook: "Ace the Decimals test and Quinn unlocks the Decimal-point bow tie.",
    working: "8 / 8 · 100% 🎁",
    cta: "Join the waitlist →",
    href: "#waitlist",
  },
];
