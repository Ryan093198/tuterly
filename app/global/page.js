import Image from "next/image";
import Link from "next/link";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GlobalHeader, GlobalFooter, TikTokIcon } from "@/components/global/GlobalChrome";
import { GLOBAL_URL, TIKTOK_URL, TIKTOK_HANDLE, GLOBAL_APP_STORE_URL, LESSONS } from "@/lib/global-site";
import "../../components/brand/brand.css";
import "./global.css";

// tuterly.app/ (proxy.js rewrites the root of tuterly.app here). The global
// home for the TikTok audience: what Tuterly is, the latest lessons, how to
// play along, and a peek at the Hack Vault. No forms, no prices (the app's
// pricing is Australian and it's still on TestFlight).

const TITLE = "Tuterly: maths tricks that actually make sense";
const DESCRIPTION = "Short, fun maths lessons with Quinn. Watch a trick, try it yourself and comment your answer. Follow @tuterly on TikTok.";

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
              <div className="tg-actions">
                <a className="tb-btn tb-btn--primary tg-btn-tiktok" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                  <TikTokIcon size={20} /> Follow {TIKTOK_HANDLE}
                </a>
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

        {/* HOW IT WORKS */}
        <section className="tb-section tb-section--card" aria-labelledby="how">
          <div className="tb-wrap">
            <div className="tb-head tb-head--center">
              <p className="tb-eyebrow">How it works</p>
              <h2 id="how" className="tb-h2">Watch. Try. Comment.</h2>
            </div>
            <ol className="tg-steps">
              <li className="tg-step">
                <span className="tg-step__n">1</span>
                <h3>Watch</h3>
                <p>A quick lesson with Quinn, shown with pictures, not just numbers.</p>
              </li>
              <li className="tg-step">
                <span className="tg-step__n">2</span>
                <h3>Try</h3>
                <p>Every video ends with a &ldquo;your turn&rdquo; and a countdown. Beat the clock!</p>
              </li>
              <li className="tg-step">
                <span className="tg-step__n">3</span>
                <h3>Comment</h3>
                <p>Post your answer. The first right answer might just get Quinn&rsquo;s medal 🥇</p>
              </li>
            </ol>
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
