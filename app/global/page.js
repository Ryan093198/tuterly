import Image from "next/image";
import { GlobalHeader, GlobalFooter } from "@/components/global/GlobalChrome";
import GlobalWaitlist from "@/components/global/GlobalWaitlist";
import LoopVideo from "@/components/global/LoopVideo";
import { GLOBAL_URL, TIKTOK_URL, GLOBAL_APP_STORE_URL, FLOW_STEPS } from "@/lib/global-site";
import { SHEETS } from "@/lib/global-sheets";
import "../../components/brand/brand.css";
import "./global.css";

// tuterly.app/ (proxy.js rewrites the root of tuterly.app here). The global
// home for the TikTok audience. Its job is the app waitlist, which sits in the
// hero; then how it works, the solver, and a peek at the Hack Vault. No prices
// (the app's pricing is Australian and it's still on TestFlight).

const TITLE = "Tuterly: the maths app you'll actually want to open";
const DESCRIPTION = "Snap a maths question and Quinn walks you through it, then practise until it sticks. Join the waitlist for the Tuterly app and get an exclusive reward for Quinn.";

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
            <div className="tg-hero__copy">
              <p className="tb-eyebrow">The Tuterly app · coming soon</p>
              <h1 className="tb-h1 tg-hero__title">
                The maths app you&rsquo;ll <span className="tg-hl">actually want to open.</span>
              </h1>
              <p className="tb-lead">
                Snap a maths question and Quinn walks you through it, then practise until it sticks. Join the waitlist to be
                first in.
              </p>
              {/* THE WAITLIST: the page's main call to action */}
              <div className="tg-hero__wl" id="waitlist">
                <GlobalWaitlist />
              </div>
            </div>
            {/* the whole flow on one iPhone: watch a lesson, try a question, win a reward for Quinn
                (an 18.5-second silent loop, tuterly-videos/quinn-flow-hero) */}
            <div className="tg-hero__flow">
              <LoopVideo
                className="tg-hero__flow-video"
                src="/global/hero-flow.mp4"
                eager
                poster="/global/hero-flow.jpg"
                preload="auto"
                aria-label="Animation of the Tuterly app on an iPhone: 1, watch a lesson on dividing by 5; 2, try a question and get it right; 3, score 8 out of 8 and win a bow tie for Quinn."
              />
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
              <LoopVideo
                className="tg-demo__video"
                src="/global/quinn-solver-demo.mp4"
                poster="/global/quinn-solver-demo.jpg"
                preload="metadata"
                aria-label="Demo: snap a photo of Find 15% of 60 without a calculator. Quinn answers 9 and explains it two ways: as a fraction, 15 over 100 times 60 is 900 over 100, which is 9; and the mental maths trick, 10% of 60 is 6, 5% is half of that, 3, and 6 plus 3 is 9. Then the app gives a fresh one of the same type, Find 35% of 80, and the student answers 28: correct, plus 10 XP, with Another one and Harder one to keep going."
              />
            </div>
          </div>
        </section>

        {/* FREE CHEAT SHEETS: a peek, the full list is on /sheets */}
        <section className="tb-section" aria-labelledby="sheets">
          <div className="tb-wrap">
            <div className="tb-head">
              <p className="tb-eyebrow">Free · no sign-up</p>
              <h2 id="sheets" className="tb-h2">One-page cheat sheets</h2>
              <p className="tb-lead">Every trick from our videos on one printable page, with questions to try. {SHEETS.length} so far.</p>
            </div>
            <ul className="tg-sheets">
              {["times-11", "divide-by-5", "short-division", "percent-flip"].map((slug) => SHEETS.find((s) => s.slug === slug)).map((s) => (
                <li key={s.slug}>
                  <a className="tg-sheet" href={`/global/sheets/${s.slug}.pdf`} target="_blank" rel="noopener">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="tg-sheet__thumb" src={`/global/sheets/${s.slug}-thumb.jpg`} alt="" loading="lazy" width="600" height="849" />
                    <span className="tg-sheet__body">
                      <span className="tg-sheet__name">{s.name}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="tg-actions">
              <a className="tb-btn tb-btn--secondary" href="/sheets">See all the cheat sheets →</a>
            </div>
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

      </main>
      <GlobalFooter />
    </div>
  );
}
