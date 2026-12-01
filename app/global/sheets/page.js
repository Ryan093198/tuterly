import { GlobalHeader, GlobalFooter, SocialLinks } from "@/components/global/GlobalChrome";
import { QuinnFigure } from "@/components/brand/QuinnArt";
import { GLOBAL_URL } from "@/lib/global-site";
import { SHEET_GROUPS, SHEETS } from "@/lib/global-sheets";
import SheetGate from "@/components/global/SheetGate";
import "../../../components/brand/brand.css";
import "../global.css";

// tuterly.app/sheets (proxy.js rewrites it here). Free one-page cheat sheets, one per topic from our
// videos, as printable A4 PDFs. Grouped into Topics and Maths hacks, then by subtopic. Opening one
// asks for an email once (SheetGate), then every sheet opens straight away on that device.

const TITLE = "Maths Cheat Sheets | Tuterly";
const DESCRIPTION = "Free one-page maths cheat sheets from Quinn's videos: maths hacks like × 11 and ÷ 5, and topics like short division, long division and dividing by fractions. Printable PDFs with practice questions and answers, free with your email.";

export const metadata = {
  metadataBase: new URL(GLOBAL_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${GLOBAL_URL}/sheets` },
  openGraph: {
    type: "website",
    siteName: "Tuterly",
    locale: "en",
    url: `${GLOBAL_URL}/sheets`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${GLOBAL_URL}/global/og-tuterly-app.jpg`, width: 1200, height: 630, alt: "Quinn the quokka: maths lessons that actually make sense" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/og-tuterly-app.jpg`] },
};

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// group → [subtopic, sheets[]] in the order the sheets are listed
function bySub(group) {
  const subs = new Map();
  for (const s of SHEETS.filter((x) => x.group === group)) {
    if (!subs.has(s.sub)) subs.set(s.sub, []);
    subs.get(s.sub).push(s);
  }
  return [...subs];
}

export default function Sheets() {
  return (
    <div className="tg">
      <GlobalHeader active="sheets" />
      <main>
        <section className="tg-hero tg-hero--short">
          <div className="tb-wrap tg-sheets__hero">
            <div>
              <p className="tb-eyebrow">Free cheat sheets</p>
              <h1 className="tb-h1 tg-hero__title">Cheat Sheets</h1>
              <p className="tb-lead">
                Every trick and topic from our videos on one page: the steps, a worked example, the common mistake, and six
                questions to try (answers at the bottom, upside down). Free with your email: sign up once and they&rsquo;re all yours.
              </p>
              <nav className="tg-sheets__jump" aria-label="Jump to">
                {SHEET_GROUPS.map((g) => (
                  <a key={g.id} href={`#${g.id}`} className="tg-chip">{g.title}</a>
                ))}
              </nav>
            </div>
            <QuinnFigure mood="celebrate" size={170} className="tg-sheets__quinn" />
          </div>
        </section>

        {SHEET_GROUPS.map((g, gi) => (
          <section key={g.id} className={`tb-section${gi % 2 ? " tb-section--card" : ""}`} aria-labelledby={g.id}>
            <div className="tb-wrap">
              <div className="tb-head">
                <h2 id={g.id} className="tb-h2">{g.title}</h2>
                <p className="tb-lead">{g.blurb}</p>
              </div>
              <nav className="tg-sheets__subs" aria-label={`${g.title} by subtopic`}>
                {bySub(g.id).map(([sub, list]) => (
                  <a key={sub} href={`#${g.id}-${slugify(sub)}`}>{sub} <span>{list.length}</span></a>
                ))}
              </nav>
              <ul className="tg-sheets">
                {bySub(g.id).flatMap(([sub, list]) =>
                  list.map((s, i) => (
                    <li key={s.slug} id={i === 0 ? `${g.id}-${slugify(sub)}` : undefined}>
                      <a className="tg-sheet" href={`/global/sheets/${s.slug}.pdf`} target="_blank" rel="noopener" data-name={s.name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="tg-sheet__thumb" src={`/global/sheets/${s.slug}-thumb.jpg`} alt="" loading="lazy" width="600" height="849" />
                        <span className="tg-sheet__body">
                          <span className="tg-sheet__sub">{sub}</span>
                          <span className="tg-sheet__name">{s.name}</span>
                          <span className="tg-sheet__lead">{s.lead}</span>
                          <span className="tg-sheet__cta">Open the PDF ↓</span>
                        </span>
                      </a>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </section>
        ))}

        <section className="tb-section" aria-labelledby="more">
          <div className="tb-wrap tb-wrap--narrow tg-sheets__more">
            <h2 id="more" className="tb-h2">Want the next one?</h2>
            <p className="tb-lead">New tricks land on TikTok and Instagram first. Comment the topic you want next: Quinn reads them all.</p>
            <div className="tg-actions"><SocialLinks /></div>
          </div>
        </section>
      </main>
      <SheetGate />
      <GlobalFooter />
    </div>
  );
}
