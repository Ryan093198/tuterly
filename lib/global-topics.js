// The "Stuck on a particular topic?" chips on the tuterly.app home page, and the landing page each one opens
// (tuterly.app/topics/<slug>, app/global/topics/[slug]). A topic gathers every cheat sheet whose `sub` is in
// its list, from both groups (topics and math hacks), so a new sheet shows up on its topic page by itself.
// `line` is Quinn talking, first person.
import { SHEETS } from "@/lib/global-sheets";

export const TOPICS = [
  { slug: "fractions", name: "Fractions", emoji: "🍕", subs: ["Fractions", "Fractions and decimals"],
    order: ["equivalent-fractions", "adding-fractions", "mixed-numbers", "dividing-by-a-fraction"],
    line: "Fractions are just pizza with rules. Here’s everything I’ve got on them!" },
  { slug: "percentages", name: "Percentages", emoji: "💯", subs: ["Percentages"],
    line: "Percent means “out of 100”. Once that clicks, these get easy. Promise!" },
  { slug: "times-tables", name: "Times tables", emoji: "✖️", subs: ["Multiplying", "Multiplication"],
    line: "Shortcuts so you never get stuck on a times table again." },
  { slug: "division", name: "Division", emoji: "➗", subs: ["Dividing", "Division"],
    line: "Bus stops, long division, and the tricks that make it quick." },
  { slug: "divisibility", name: "Divisibility", emoji: "🔍", subs: ["Number properties"],
    line: "Know if a number divides evenly before you even start!" },
  { slug: "place-value", name: "Place value", emoji: "🔢", subs: ["Place value"],
    line: "Big numbers and hopping digits, sorted." },
  { slug: "measurement", name: "Measurement", emoji: "📏", subs: ["Measurement"],
    line: "Big unit to small unit? Multiply. I’ll show you why." },
]
  // school topics before hacks; within that, a topic's own `order` (learning order) first, then list order
  .map((t) => {
    const rank = (s) => (s.group === "topics" ? 0 : 1000) + (t.order?.includes(s.slug) ? t.order.indexOf(s.slug) : 500);
    return { ...t, sheets: SHEETS.filter((s) => t.subs.includes(s.sub)).map((s, i) => [rank(s) + i / 1000, s]).sort((a, b) => a[0] - b[0]).map(([, s]) => s) };
  })
  .filter((t) => t.sheets.length > 0);

export const topicBySlug = (slug) => TOPICS.find((t) => t.slug === slug);
