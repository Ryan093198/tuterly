import Image from "next/image";
import { GlobalHeader, GlobalFooter, TikTokIcon } from "@/components/global/GlobalChrome";
import { GLOBAL_URL, TIKTOK_URL, TIKTOK_HANDLE } from "@/lib/global-site";
import "../../../components/brand/brand.css";
import "../global.css";

// tuterly.app/vault (proxy.js rewrites it here). A teaser for the Hack Vault,
// the part of the app where sharing a Tuterly video in unlocks its full ending,
// a quiz and Quinn gear. Nothing to fill in: the way to "sign up" is to follow
// on TikTok and comment VAULT.

const TITLE = "The Hack Vault | Tuterly";
const DESCRIPTION = "Coming soon to the Tuterly app: unlock the full endings of our maths tricks, quick quizzes and Quinn gear.";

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
  ["🎬", "The full endings", "Some tricks will save the best bit for the vault."],
  ["⚡", "Quick quizzes", "A few questions on each trick, so it actually sticks."],
  ["🎓", "Quinn gear", "Unlock caps, glasses and more for Quinn as you go."],
  ["📒", "Your hack notes", "Every trick you've unlocked, saved in one place."],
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
                <a className="tb-btn tb-btn--primary tg-btn-tiktok" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                  <TikTokIcon size={20} /> Follow {TIKTOK_HANDLE}
                </a>
              </div>
              <p className="tg-note">Want in first? Comment <strong>VAULT</strong> on our latest TikTok.</p>
            </div>
            <Image className="tg-vault__img tg-vault__img--hero" src="/global/quinn-vault.jpg" alt="Quinn guarding a locked vault with Coming Soon tape across it" width={720} height={720} priority sizes="(min-width: 900px) 460px, 92vw" />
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
      </main>
      <GlobalFooter />
    </div>
  );
}
