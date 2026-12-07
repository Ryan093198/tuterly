import Image from "next/image";
import { GlobalHeader, GlobalFooter } from "@/components/global/GlobalChrome";
import GlobalWaitlist from "@/components/global/GlobalWaitlist";
import LoopVideo from "@/components/global/LoopVideo";
import { GLOBAL_URL, TIKTOK_URL, GLOBAL_APP_STORE_URL, FLOW_STEPS } from "@/lib/global-site";
import { TOPICS } from "@/lib/global-topics";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import "../../components/brand/brand.css";
import "./global.css";

// tuterly.app/ (proxy.js rewrites the root of tuterly.app here). The global
// home for the TikTok audience. Its job is the app waitlist, which sits in the
// hero; then snapping a question (the app's key feature), the free cheat
// sheets, the lessons, and a peek at the Hack Vault. No prices
// (the app's pricing is Australian and it's still on TestFlight).

const TITLE = "Tuterly: the math app you'll actually want to open";
const DESCRIPTION = "Snap a math question and Quinn walks you through it, then practice until it sticks. Join the waitlist for the Tuterly app and get an exclusive reward for Quinn.";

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
    images: [{ url: `${GLOBAL_URL}/global/og-tuterly-app.jpg`, width: 1200, height: 630, alt: "Quinn the quokka: math lessons that actually make sense" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/og-tuterly-app.jpg`] },
};

// How snapping works, in the order it happens in the app (tuterly-study SPEC.md:
// photo, camera roll or typed; handwriting read; worked solution; a similar
// question with Another one / Harder one; every snap kept in the bank).
const SNAP_STEPS = [
  { title: "Snap it", body: "Take a photo of the question from your homework, a worksheet or your textbook. Messy handwriting is fine, and you can type it in instead." },
  { title: "Quinn walks you through it", body: "Every step of the working, with pictures, just like in her videos. Not just the answer, so you see why it works." },
  { title: "Try one yourself", body: "Then you get a fresh question like it. Got it right? Take another one, or a harder one, and earn XP." },
  { title: "It’s saved for later", body: "Every question you snap stays in your question bank, ready to practice again before a test." },
];

function AppBadge() {
  if (GLOBAL_APP_STORE_URL) {
    return <a className="tb-btn tb-btn--secondary" href={GLOBAL_APP_STORE_URL}>Get the app</a>;
  }
  return <a className="tg-soon" href="#waitlist">📱 App coming soon · <strong>join the waitlist ↑</strong></a>;
}

export default function GlobalHome() {
  return (
    <div className="tg">
      <GlobalHeader active="home" />
      <main>
        {/* HERO */}
        <section className="tg-hero">
          <div className="tb-wrap tg-hero__grid tg-hero__grid--wl">
            <div className="tg-hero__copy">
              <p className="tb-eyebrow">The Tuterly app · coming soon</p>
              <h1 className="tb-h1 tg-hero__title">
                The math app you&rsquo;ll <span className="tg-hl">actually want to open.</span>
              </h1>
              <p className="tb-lead">
                Snap a math question and Quinn walks you through it, then practice until it sticks. Join the waitlist to be
                first in.
              </p>
              <p className="tg-proof">
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">10,000+ followers</a> already learn math with Quinn on TikTok
              </p>
              {/* for people arriving from a video's "Your turn" question: its answer opens a chest at /early */}
              <form className="tg-unlock" action="/early" method="get">
                <span className="tg-unlock__chest" aria-hidden="true">🎁</span>
                <div className="tg-unlock__body">
                  <p className="tg-unlock__tag">From our TikTok &amp; Instagram videos</p>
                  <label className="tg-unlock__title" htmlFor="home-answer">Got the answer? Unlock a reward for Quinn</label>
                  <div className="tg-unlock__row">
                    <input id="home-answer" name="a" className="tg-unlock__input" inputMode="decimal" autoComplete="off" placeholder="Your answer" maxLength={30} required />
                    <input type="hidden" name="from" value="home" />
                    <button className="tg-unlock__btn" type="submit">Unlock 🔓</button>
                  </div>
                </div>
              </form>
            </div>
            {/* THE WAITLIST: the page's main call to action */}
            <div className="tg-hero__wl" id="waitlist">
              <GlobalWaitlist />
            </div>
          </div>
        </section>

        {/* SNAP A QUESTION: the app's key feature, straight under the hero (Ryan, 6 Dec), with how it works */}
        <section className="tb-section tb-section--card" aria-labelledby="solver">
          <div className="tb-wrap tg-solver">
            <div>
              <p className="tb-eyebrow">In the Tuterly app · coming soon</p>
              <h2 id="solver" className="tb-h2">Stuck on a question? Snap it. Quinn explains.</h2>
              <p className="tb-lead">
                Take a photo of any math question and Quinn walks you through it, step by step. Then you try one like it
                yourself, so next time you won&rsquo;t need the help.
              </p>
              <ol className="tg-snap-steps">
                {SNAP_STEPS.map((step, i) => (
                  <li key={step.title} className="tg-snap-step">
                    <span className="tg-snap-step__n" aria-hidden="true">{i + 1}</span>
                    <span>
                      <span className="tg-snap-step__title">{step.title}</span>
                      <span className="tg-snap-step__body">{step.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="tg-snap-note">A whole page of questions? Snap the lot and pick the ones you need help with.</p>
              <div className="tg-actions">
                <AppBadge />
              </div>
            </div>
            <div className="tg-demo">
              <LoopVideo
                className="tg-demo__video"
                src="/global/quinn-solver-demo.mp4"
                poster="/global/quinn-solver-demo.jpg"
                preload="metadata"
                aria-label="Demo: snap a photo of Find 15% of 60 without a calculator. Quinn answers 9 and explains it two ways: as a fraction, 15 over 100 times 60 is 900 over 100, which is 9; and the mental math trick, 10% of 60 is 6, 5% is half of that, 3, and 6 plus 3 is 9. Then the app gives a fresh one of the same type, Find 35% of 80, and the student answers 28: correct, plus 10 XP, with Another one and Harder one to keep going."
              />
            </div>
          </div>
        </section>

        {/* FREE CHEAT SHEETS BY TOPIC: Quinn asks; each chip opens that topic's landing page of cheat sheets */}
        <section className="tb-section tg-stuck" aria-labelledby="stuck">
          <div className="tb-wrap tg-stuck__inner">
            <QuinnFigure mood="thinking" size={150} className="tg-stuck__quinn" />
            <div>
              <h2 id="stuck" className="tb-h2">Free cheat sheets, by topic</h2>
              <p className="tb-lead">Stuck on a particular topic? Tap it and I’ll show you everything I’ve got on it.</p>
              <nav className="tg-stuck__chips" aria-label="Topics">
                {TOPICS.map((t, i) => (
                  <a key={t.slug} className="tg-stuck__chip tg-stuck__chip--pop" style={{ animationDelay: `${0.15 + i * 0.07}s` }} href={`/topics/${t.slug}`}>
                    <span aria-hidden="true">{t.emoji}</span> {t.name} <span className="tg-stuck__count">{t.sheets.length} {t.sheets.length === 1 ? "sheet" : "sheets"}</span>
                  </a>
                ))}
              </nav>
              <p className="tg-stuck__all"><a className="tb-link" href="/sheets">See all cheat sheets →</a></p>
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
                    <LoopVideo
                      className="tg-lesson__clip"
                      src={`/global/${l.slug}.mp4`}
                      poster={`/global/${l.slug}.jpg`}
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

        {/* HACK VAULT TEASER */}
        <section className="tb-section" aria-labelledby="vault">
          <div className="tb-wrap">
            <div className="tg-vault">
              <LoopVideo className="tg-vault__img" src="/global/quinn-vault.mp4" poster="/global/quinn-vault.jpg" preload="metadata" aria-label="Animation: the Hack Vault opens on golden light and four treasures float out (full endings, quizzes, Quinn gear, hack notes), then Quinn says not yet, the door slams and the Coming Soon tape goes back on." />
              <div>
                <p className="tb-eyebrow">Coming soon</p>
                <h2 id="vault" className="tb-h2">The Hack Vault 🔒</h2>
                <p className="tb-lead">
                  Something&rsquo;s coming to the Tuterly app: the full endings of our tricks, quick quizzes, and Quinn gear to unlock.
                  Quinn&rsquo;s keeping it locked for now.
                </p>
                <div className="tg-actions">
                  <a className="tb-btn tb-btn--secondary" href="/vault">Peek inside →</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE CLOSING ASK: a second waitlist at the end, so nobody scrolls back to the top to join */}
        <section className="tb-section tg-wl-section" aria-labelledby="join-title">
          <div className="tb-wrap">
            <div className="tg-wl-card tg-wl-card--flow" id="join">
              <QuinnFigure mood="happy" size={130} className="tg-wl-card__quinn" />
              <div className="tg-wl-card__main">
                <h2 id="join-title" className="tb-h2">Be first in when the app launches</h2>
                <p className="tb-lead">Join the waitlist and claim your Golden Vault Key 🔑</p>
                <GlobalWaitlist sourcePage="/global#join" />
              </div>
              {/* the whole flow on one iPhone: watch a lesson, try a question, win a reward for Quinn
                  (an 18.5-second silent loop, tuterly-videos/quinn-flow-hero) */}
              <div className="tg-wl-card__flow">
                <LoopVideo
                  className="tg-hero__flow-video"
                  src="/global/hero-flow.mp4"
                  poster="/global/hero-flow.jpg"
                  preload="metadata"
                  aria-label="Animation of the Tuterly app on an iPhone: 1, watch a lesson on dividing by 5; 2, try a question and get it right; 3, score 8 out of 8 and win a bow tie for Quinn."
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
