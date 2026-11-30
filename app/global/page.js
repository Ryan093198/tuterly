import Image from "next/image";
import Link from "next/link";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GlobalHeader, GlobalFooter, SocialLinks } from "@/components/global/GlobalChrome";
import { GLOBAL_URL, TIKTOK_URL, GLOBAL_APP_STORE_URL, LESSONS } from "@/lib/global-site";
import "../../components/brand/brand.css";
import "./global.css";

// tuterly.app/ (proxy.js rewrites the root of tuterly.app here). The global
// home for the TikTok audience: what Tuterly is, the latest lessons, how to
// play along, and a peek at the Hack Vault. No forms, no prices (the app's
// pricing is Australian and it's still on TestFlight).

const TITLE = "Tuterly: maths tricks that actually make sense";
const DESCRIPTION = "Short, fun maths lessons with Quinn. Watch a trick, try it yourself and comment your answer. Follow @tuterly on TikTok and @tuterly.app on Instagram.";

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
    images: [{ url: `${GLOBAL_URL}/global/og-tuterly-app.jpg`, width: 1200, height: 630, alt: "Quinn the quokka: maths tricks that actually make sense" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/og-tuterly-app.jpg`] },
};

function AppBadge() {
  if (GLOBAL_APP_STORE_URL) {
    return <a className="tb-btn tb-btn--secondary" href={GLOBAL_APP_STORE_URL}>Get the app</a>;
  }
  return <span className="tg-soon">📱 App coming soon to the App Store</span>;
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
              <p className="tb-eyebrow">Free maths lessons on TikTok</p>
              <h1 className="tb-h1 tg-hero__title">
                Maths tricks that <span className="tg-hl">actually make sense.</span>
              </h1>
              <p className="tb-lead">
                Short, fun lessons with Quinn. Watch a trick, try the &ldquo;your turn&rdquo; and comment your answer.
                Follow along, even just one video a day.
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
              <p className="tb-eyebrow">The lessons</p>
              <h2 id="lessons" className="tb-h2">Watch a trick. Then try it yourself.</h2>
            </div>
            <ul className="tg-lessons">
              {LESSONS.map((l) => (
                <li key={l.slug} className="tg-lesson">
                  <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="tg-lesson__link">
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
                      <span className="tg-lesson__cta">Watch on TikTok →</span>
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
                Take a photo of a maths question and Quinn walks you through the working, one step at a time, in plain words.
                There&rsquo;s a free version to try, with a daily limit.
              </p>
              <div className="tg-actions">
                <AppBadge />
              </div>
            </div>
            <div className="tg-chat" aria-label="An example of Quinn explaining a question">
              <p className="tg-chat__label">Example</p>
              <div className="tg-chat__snap">
                <span className="tg-chat__cam" aria-hidden="true">📷</span>
                <span>Solve <strong>3x + 5 = 20</strong></span>
              </div>
              <div className="tg-chat__row">
                <QuinnFigure mood="happy" size={44} className="tg-chat__quinn" />
                <p className="tg-chat__bubble">Ooh, a good one! Let&rsquo;s get <strong>x</strong> on its own. First, take 5 from both sides: <strong>3x = 15</strong></p>
              </div>
              <div className="tg-chat__row">
                <QuinnFigure mood="happy" size={44} className="tg-chat__quinn" />
                <p className="tg-chat__bubble">Now 15 shared into 3 groups is 5, so <strong>x = 5</strong> 🎉 Check it: 3 × 5 + 5 = 20 ✓</p>
              </div>
            </div>
          </div>
        </section>

        {/* HACK VAULT TEASER */}
        <section className="tb-section" aria-labelledby="vault">
          <div className="tb-wrap">
            <div className="tg-vault">
              <Image className="tg-vault__img" src="/global/quinn-vault.jpg" alt="Quinn guarding a locked vault with Coming Soon tape across it" width={720} height={720} sizes="(min-width: 900px) 360px, 92vw" />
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

        {/* FOR PARENTS */}
        <section className="tb-section tb-section--soft" aria-labelledby="parents">
          <div className="tb-wrap tb-wrap--narrow">
            <h2 id="parents" className="tb-h2 tg-parents__title">For parents</h2>
            <p className="tb-lead">
              Tuterly is made by Tuterly Pty Ltd in Melbourne, Australia. Our TikTok lessons are free to watch, and this site
              doesn&rsquo;t ask your child for any details. Our Years 7 to 10 maths app is in testing now.
              For school maths support in Australia, visit <a href="https://tuterly.com.au">tuterly.com.au</a>.
            </p>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
