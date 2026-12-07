import { GlobalHeader, GlobalFooter } from "@/components/global/GlobalChrome";
import EarlyChest from "@/components/global/EarlyChest";
import { GLOBAL_URL } from "@/lib/global-site";
import { liveChests } from "@/lib/early";
import "../../../components/brand/brand.css";
import "../global.css";

// tuterly.app/early (proxy.js rewrites it here). Each video ends with a "Your turn" question; its
// answer opens that video's treasure chest, which holds an accessory for Quinn. Signed-in visitors
// (an emailed code, no age question) build a collection that the app hands over at
// launch. The chests live in the early_chests table; see lib/early.js.

export const dynamic = "force-dynamic";

const TITLE = "Unlock the treasure chest | Tuterly";
const DESCRIPTION = "Got the answer to the question at the end of our TikTok or Instagram video? Type it in to open Quinn's treasure chest and unlock an exclusive item for the Tuterly app.";

export const metadata = {
  metadataBase: new URL(GLOBAL_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${GLOBAL_URL}/early` },
  openGraph: {
    type: "website",
    siteName: "Tuterly",
    locale: "en",
    url: `${GLOBAL_URL}/early`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${GLOBAL_URL}/global/quinn-vault-key.jpg`, width: 720, height: 720, alt: "Quinn with the Golden Vault Key" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${GLOBAL_URL}/global/quinn-vault-key.jpg`] },
};

export default async function Early({ searchParams }) {
  const params = (await searchParams) || {};
  const chests = (await liveChests().catch(() => [])).map((c) => ({
    id: c.id, video: c.video, question: c.question, hint: c.hint, name: c.item_name, emoji: c.item_emoji, image: c.item_image, cover: c.cover, url: c.video_url,
  }));
  const fromLink = chests.find((c) => c.id === params.chest);
  const prefill = typeof params.a === "string" ? params.a.trim().slice(0, 30) : "";
  return (
    <div className="tg">
      <GlobalHeader active="early" />
      <main>
        <section className="tg-hero tg-early">
          <div className="tb-wrap tb-wrap--narrow">
            <p className="tb-eyebrow">From our TikTok &amp; Instagram videos</p>
            <h1 className="tb-h1 tg-early__title">Unlock the treasure chest 🗝️</h1>
            <p className="tb-lead">Each of our TikTok and Instagram videos ends with a &ldquo;Your turn&rdquo; question. Get it right and you unlock an exclusive item for Quinn.</p>
            {/* the same order the page goes in: the answer box (any video's answer), the chest, then saving the item */}
            <ol className="tg-early__steps">
              <li><span>1</span>Type the answer from any of our videos</li>
              <li><span>2</span>Tap Unlock to open its chest</li>
              <li><span>3</span>Save your item with your email. It&rsquo;s yours when the app launches</li>
            </ol>
            {chests.length ? <EarlyChest chests={chests} initial={(fromLink || chests[0]).id} pickedAtStart={!!fromLink} prefill={prefill} from={typeof params.from === "string" ? params.from.slice(0, 20) : ""} /> : <p className="tb-lead">The next chest is on its way. Check back after our next video!</p>}
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
