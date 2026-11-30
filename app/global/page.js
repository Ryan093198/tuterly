import Image from "next/image";
import Link from "next/link";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GlobalHeader, GlobalFooter, SocialLinks } from "@/components/global/GlobalChrome";
import GlobalWaitlist from "@/components/global/GlobalWaitlist";
import { GLOBAL_URL, TIKTOK_URL, GLOBAL_APP_STORE_URL, FLOW_STEPS } from "@/lib/global-site";
import "../../components/brand/brand.css";
import "./global.css";

// tuterly.app/ (proxy.js rewrites the root of tuterly.app here). The global
// home for the TikTok audience: what Tuterly is, the latest lessons, how to
// play along, and a peek at the Hack Vault. No forms, no prices (the app's
// pricing is Australian and it's still on TestFlight).

const TITLE = "Tuterly: maths lessons that actually make sense";
const DESCRIPTION = "Free maths lessons with Quinn. Short, fun lessons on TikTok (@tuterly) and Instagram (@tuterly.app). We'll make maths enjoyable for everyone.";

export const metadata = {
  metadataBase: new URL(GLOBAL_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: GLOBAL_URL },
  openGraph: {
    type: "website",
    siteName: "Tuterly",
    locale: "en",
    url: GLOBAL_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${GLOBAL_URL}/global/og-tuterly-app.jpg`, width: 1200, height: 630, alt: "Quinn the quokka: maths lessons that actually make sense" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/og-tuterly-app.jpg`] },
};

function AppBadge() {
  if (GLOBAL_APP_STORE_URL) {
    return <a className="tb-btn tb-btn--secondary" href={GLOBAL_APP_STORE_URL}>Get the app</a>;
  }
  return <a className="tg-soon" href="#waitlist">📱 App coming soon · <strong>join the waitlist ↓</strong></a>;
}

export default function GlobalHome() {
  return (
    <div className="tg">
      <GlobalHeader />
      <main>
        {/* HERO */}
        <section className="tg-hero">
          <div className="tb-wrap tg-hero__grid">
            <div>
              <p className="tb-eyebrow">Free maths lessons</p>
              <h1 className="tb-h1 tg-hero__title">
                Maths lessons that <span className="tg-hl">actually make sense.</span>
              </h1>
              <p className="tb-lead">
                Short, fun lessons with Quinn. Follow along on our TikTok or Instagram, and we&rsquo;ll make maths enjoyable
                for everyone.
              </p>
              <p className="tg-follow">Follow along on</p>
              <SocialLinks />
              <div className="tg-actions tg-actions--tight">
                <AppBadge />
              </div>
            </div>
            <div className="tg-hero__art" aria-hidden="true">
              <span className="tg-sym tg-sym--1">×</span>
              <span className="tg-sym tg-sym--2">÷</span>
              <span className="tg-sym tg-sym--3">%</span>
              <span className="tg-sym tg-sym--4">+</span>
              <QuinnFigure mood="celebrate" size={260} className="tg-hero__quinn" />
            </div>
          </div>
        </section>

        {/* THE LESSONS */}
        <section className="tb-section" aria-labelledby="lessons">
          <div className="tb-wrap">
            <div className="tb-head">
              <p className="tb-eyebrow">How it works</p>
              <h2 id="lessons" className="tb-h2">Watch a trick. Then try it yourself.</h2>
            </div>
            <ul className="tg-lessons">
              {FLOW_STEPS.map((l) => (
                <li key={l.slug} className="tg-lesson">
                  <a href={l.href === "tiktok" ? TIKTOK_URL : l.href} {...(l.href === "tiktok" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="tg-lesson__link">
                    <video
                      className="tg-lesson__clip"
                      src={`/global/${l.slug}.mp4`}
                      poster={`/global/${l.slug}.jpg`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    />
                    <span className="tg-lesson__tag">{l.tag}</span>
                    <span className="tg-lesson__body">
                      <span className="tg-lesson__title">{l.title}</span>
                      <span className="tg-lesson__hook">{l.hook}</span>
                      <span className="tg-lesson__working">{l.working}</span>
                      <span className="tg-lesson__cta">{l.cta}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* THE SOLVER, in the app */}
        <section className="tb-section tb-section--card" aria-labelledby="solver">
          <div className="tb-wrap tg-solver">
            <div>
              <p className="tb-eyebrow">In the Tuterly app · coming soon</p>
              <h2 id="solver" className="tb-h2">Stuck on a question? Snap it. Quinn explains.</h2>
              <p className="tb-lead">
                Take a photo of a maths question and Quinn walks you through the working. Explained in an easy to understand
                way, along with visual examples, just like our social media videos!
              </p>
              <div className="tg-actions">
                <AppBadge />
              </div>
            </div>
            <div className="tg-demo">
              <video
                className="tg-demo__video"
                src="/global/quinn-solver-demo.mp4"
                poster="/global/quinn-solver-demo.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Demo: snap a photo of Find 15% of 60 without a calculator. Quinn answers 9 and explains it two ways: as a fraction, 15 over 100 times 60 is 900 over 100, which is 9; and the mental maths trick, 10% of 60 is 6, 5% is half of that, 3, and 6 plus 3 is 9. Then the app gives a fresh one of the same type, Find 35% of 80, and the student answers 28: correct, plus 10 XP, with Another one and Harder one to keep going."
              />
            </div>
          </div>
        </section>

        {/* THE WAITLIST */}
        <section className="tb-section tg-wl-section" aria-labelledby="waitlist-title">
          <div className="tb-wrap tb-wrap--narrow">
            <div className="tg-wl-card" id="waitlist">
              <QuinnFigure mood="celebrate" size={110} className="tg-wl-card__quinn" />
              <p className="tb-eyebrow">The Tuterly app</p>
              <h2 id="waitlist-title" className="tb-h2">Be first to try it 🎉</h2>
              <p className="tb-lead">
                The app is on its way. Join the waitlist and we&rsquo;ll email you the moment it&rsquo;s out.
              </p>
              <div className="tg-reward">
                <Image className="tg-reward__img" src="/global/quinn-vault-key.jpg" alt="Quinn wearing the Golden Vault Key on a gold chain" width={480} height={480} sizes="128px" />
                <div className="tg-reward__text">
                  <p className="tg-reward__tag">🎁 Early sign-up reward</p>
                  <p className="tg-reward__title">The Golden Vault Key 🔑</p>
                  <p className="tg-reward__body">
                    Sign up now and Quinn gets an exclusive gold key, only for early sign-ups. It unlocks in the app when it
                    launches.
                  </p>
                </div>
              </div>
              <GlobalWaitlist />
            </div>
          </div>
        </section>

        {/* HACK VAULT TEASER */}
        <section className="tb-section" aria-labelledby="vault">
          <div className="tb-wrap">
            <div className="tg-vault">
              <video className="tg-vault__img" src="/global/quinn-vault.mp4" poster="/global/quinn-vault.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Animation: the Hack Vault opens on golden light and four treasures float out (full endings, quizzes, Quinn gear, hack notes), then Quinn says not yet, the door slams and the Coming Soon tape goes back on." />
              <div>
                <p className="tb-eyebrow">Coming soon</p>
                <h2 id="vault" className="tb-h2">The Hack Vault 🔒</h2>
                <p className="tb-lead">
                  Something&rsquo;s coming to the Tuterly app: the full endings of our tricks, quick quizzes, and Quinn gear to unlock.
                  Quinn&rsquo;s keeping it locked for now.
                </p>
                <div className="tg-actions">
                  <Link className="tb-btn tb-btn--secondary" href="/vault">Peek inside →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <GlobalFooter />
    </div>
  );
}
