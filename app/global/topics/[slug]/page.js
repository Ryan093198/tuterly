import { notFound } from "next/navigation";
import { GlobalHeader, GlobalFooter } from "@/components/global/GlobalChrome";
import GlobalWaitlist from "@/components/global/GlobalWaitlist";
import SheetGate from "@/components/global/SheetGate";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GLOBAL_URL } from "@/lib/global-site";
import { TOPICS, topicBySlug } from "@/lib/global-topics";
import "../../../../components/brand/brand.css";
import "../../global.css";

// tuterly.app/topics/<slug> (proxy.js rewrites it here): where a "Stuck on a particular topic?" chip on the
// home page lands. Quinn's line for the topic, every cheat sheet for it (opening one goes through the same
// email gate as /sheets), then the app waitlist and the other topics.

export const dynamicParams = false;
export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const t = topicBySlug((await params).slug);
  if (!t) return {};
  const title = `${t.name} Cheat Sheets | Tuterly`;
  const description = `Stuck on ${t.name.toLowerCase()}? Free one-page cheat sheets from Quinn: the steps, a worked example, the common mistake and practice questions with answers.`;
  const url = `${GLOBAL_URL}/topics/${t.slug}`;
  return {
    metadataBase: new URL(GLOBAL_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Tuterly", url, title, description, images: [{ url: `${GLOBAL_URL}/global/og-tuterly-app.jpg`, width: 1200, height: 630 }] },
  };
}

export default async function TopicPage({ params }) {
  const t = topicBySlug((await params).slug);
  if (!t) notFound();
  const others = TOPICS.filter((o) => o.slug !== t.slug);
  return (
    <div className="tg">
      <GlobalHeader active="sheets" />
      <main>
        <section className="tg-hero tg-hero--short">
          <div className="tb-wrap tg-sheets__hero">
            <div>
              <p className="tb-eyebrow">Stuck on {t.name.toLowerCase()}?</p>
              <h1 className="tb-h1 tg-hero__title">{t.emoji} {t.name}</h1>
              <p className="tg-topic__quote">“{t.line}”</p>
              <p className="tb-lead">
                {t.sheets.length === 1 ? "One free cheat sheet" : `${t.sheets.length} free cheat sheets`}: the steps, a worked example, the
                common mistake, and six questions to try. Free with your email.
              </p>
            </div>
            <QuinnFigure mood="happy" size={170} className="tg-sheets__quinn" />
          </div>
        </section>

        <section className="tb-section">
          <div className="tb-wrap">
            <ul className="tg-sheets">
              {t.sheets.map((s) => (
                <li key={s.slug}>
                  <a className="tg-sheet" href={`/global/sheets/${s.slug}.pdf`} target="_blank" rel="noopener" data-name={s.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="tg-sheet__thumb" src={`/global/sheets/${s.slug}-thumb.jpg`} alt="" loading="lazy" width="600" height="849" />
                    <span className="tg-sheet__body">
                      <span className="tg-sheet__sub">{s.group === "hacks" ? "Math hack" : s.sub}</span>
                      <span className="tg-sheet__name">{s.name}</span>
                      <span className="tg-sheet__lead">{s.lead}</span>
                      <span className="tg-sheet__cta">Open the PDF ↓</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="tb-section tb-section--card" aria-labelledby="still-stuck">
          <div className="tb-wrap tb-wrap--narrow">
            <div className="tb-head">
              <h2 id="still-stuck" className="tb-h2">Still stuck on a question?</h2>
              <p className="tb-lead">In the Tuterly app you snap it and I walk you through it, step by step. Join the waitlist to be first in.</p>
            </div>
            <GlobalWaitlist />
          </div>
        </section>

        <section className="tb-section" aria-labelledby="other-topics">
          <div className="tb-wrap tb-wrap--narrow">
            <h2 id="other-topics" className="tb-h2">Other topics</h2>
            <nav className="tg-stuck__chips" aria-label="Other topics">
              {others.map((o) => (
                <a key={o.slug} className="tg-stuck__chip" href={`/topics/${o.slug}`}>
                  <span aria-hidden="true">{o.emoji}</span> {o.name} <span className="tg-stuck__count">{o.sheets.length}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <SheetGate />
      <GlobalFooter />
    </div>
  );
}
