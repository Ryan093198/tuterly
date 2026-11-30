import { GlobalHeader, GlobalFooter, SocialLinks } from "@/components/global/GlobalChrome";
import GlobalWaitlist from "@/components/global/GlobalWaitlist";
import LoopVideo from "@/components/global/LoopVideo";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GLOBAL_URL } from "@/lib/global-site";
import "../../../components/brand/brand.css";
import "../global.css";

// tuterly.app/vault (proxy.js rewrites it here). A teaser for the Hack Vault,
// the part of the app where sharing a Tuterly video in unlocks its full ending,
// a quiz and Quinn gear. Early access is the app waitlist (the same form as the
// home page, with the Golden Vault Key reward), tagged source_page "/vault".

const TITLE = "The Hack Vault | Tuterly";
const DESCRIPTION = "Coming soon to the Tuterly app: the full videos of our best maths clips, unlimited quizzes, special items for Quinn and your notes.";

export const metadata = {
  metadataBase: new URL(GLOBAL_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${GLOBAL_URL}/vault` },
  openGraph: {
    type: "website",
    siteName: "Tuterly",
    locale: "en",
    url: `${GLOBAL_URL}/vault`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${GLOBAL_URL}/global/quinn-vault.jpg`, width: 720, height: 720, alt: "Quinn guarding the Hack Vault" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/quinn-vault.jpg`] },
};

const INSIDE = [
  ["🎬", "The full videos", "Full access to all of our best maths clips."],
  ["⚡", "Quick quizzes", "Unlimited questions on each topic, so you actually learn."],
  ["🎁", "Special items", "In-app items for Quinn, with varying levels of rarity!"],
  ["📒", "Your notes", "Every trick, hack and topic you've unlocked, all saved in one place."],
];

export default function Vault() {
  return (
    <div className="tg">
      <GlobalHeader />
      <main>
        <section className="tg-hero">
          <div className="tb-wrap tg-hero__grid">
            <div>
              <p className="tb-eyebrow">Coming soon</p>
              <h1 className="tb-h1 tg-hero__title">The Hack Vault 🔒</h1>
              <p className="tb-lead">
                Something&rsquo;s coming to the Tuterly app. When it opens, you&rsquo;ll share one of our TikToks into the app to
                unlock what&rsquo;s inside.
              </p>
              <div className="tg-actions">
                <SocialLinks />
              </div>
              <p className="tg-note">
                Want in first? <a href="#early-access">Sign up for early access ↓</a> or comment <strong>VAULT</strong> on our
                latest TikTok.
              </p>
            </div>
            <LoopVideo className="tg-vault__img tg-vault__img--hero" src="/global/quinn-vault.mp4" poster="/global/quinn-vault.jpg" preload="metadata" aria-label="Animation: the Hack Vault opens on golden light and four treasures float out (full videos, quizzes, special items for Quinn, notes), then Quinn says not yet, the door slams and the Coming Soon tape goes back on." />
          </div>
        </section>

        <section className="tb-section tb-section--card" aria-labelledby="inside">
          <div className="tb-wrap">
            <div className="tb-head tb-head--center">
              <p className="tb-eyebrow">What&rsquo;s inside</p>
              <h2 id="inside" className="tb-h2">Planned for the vault</h2>
            </div>
            <ul className="tg-inside">
              {INSIDE.map(([icon, title, text]) => (
                <li key={title} className="tg-inside__item">
                  <span className="tg-inside__icon" aria-hidden="true">{icon}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* EARLY ACCESS: the app waitlist */}
        <section className="tb-section tg-wl-section" aria-labelledby="early-access-title">
          <div className="tb-wrap tb-wrap--narrow">
            <div className="tg-wl-card" id="early-access">
              <QuinnFigure mood="celebrate" size={110} className="tg-wl-card__quinn" />
              <p className="tb-eyebrow">Early access</p>
              <h2 id="early-access-title" className="tb-h2">Be first into the vault 🔓</h2>
              <p className="tb-lead">
                Join the waitlist and we&rsquo;ll email you the moment the Tuterly app and the Hack Vault open.
              </p>
              <GlobalWaitlist sourcePage="/vault" />
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
