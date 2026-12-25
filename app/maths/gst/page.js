import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import GstCalc from "@/components/maths/GstCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: adding and removing Australian GST (10%).
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator test case was recomputed by script before publishing.

const PATH = "/maths/gst";
const TITLE = "How to Calculate GST: Add 10%, Remove GST and Find the GST (Calculator) | Tuterly";
const DESCRIPTION =
  "How to add GST to a price, take GST out of a GST-inclusive price and find the GST on a receipt, with worked examples, common mistakes and a free GST calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you calculate GST in Australia?", a: "GST is 10% of the price before GST. Multiply that price by 0.1 to get the GST, then add it on. Or multiply by 1.1 in one step: $250 before GST becomes $250 × 1.1 = $275, of which $25 is GST." },
  { q: "How do you remove GST from a price?", a: "Divide the GST-inclusive price by 1.1 to get the price before GST. To find just the GST, divide the inclusive price by 11. For $132: $132 ÷ 1.1 = $120 before GST, and $132 ÷ 11 = $12 GST." },
  { q: "Why can't I just take 10% off to remove GST?", a: "Because the GST is 10% of the smaller, pre-GST price, not 10% of the total. Taking 10% off $110 gives $99, but the price before GST is $100. In a GST-inclusive price the GST is one-eleventh of the total, not one-tenth." },
  { q: "Why do you divide by 11 to find the GST?", a: "A GST-inclusive price is 110% of the price before GST, and the GST is 10% of it. So the GST is 10 out of every 110 parts of the total, and 10/110 simplifies to 1/11." },
  { q: "Is GST charged on everything?", a: "No. Some things are GST-free, including most basic food, some education courses and some medical and health products and services. GST is also only charged by businesses registered for GST. A business must register once its GST turnover reaches $75,000 a year ($150,000 for non-profit organisations). For any real tax question, check with the Australian Taxation Office." },
  { q: "What year level learns GST?", a: "GST is a common context for percentages in Years 7 to 9. In the Victorian Curriculum 2.0 it fits Year 7 financial problems with percentages (VC2M7N10), Year 8 percentage increases and financial contexts involving profit and loss (VC2M8N05, VC2M8N06) and Year 9 financial mathematics. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`A haircut costs $\$65$ before GST. Find the GST and the price including GST.`, a: R`GST $= 65 \times 0.1 = \$6.50$. Price including GST $= 65 + 6.50 = \$71.50$` },
  { q: R`A used car is advertised at $\$18\,500$ plus GST. What is the full price?`, a: R`$18\,500 \times 1.1 = \$20\,350$ (the GST is $\$1850$)` },
  { q: R`A gym membership costs $\$77$ including GST. How much of that is GST?`, a: R`$77 \div 11 = \$7$. The price before GST is $\$70$.` },
  { q: R`A pair of headphones costs $\$34.99$ including GST. Find the GST and the price before GST, to the nearest cent.`, a: R`GST $= 34.99 \div 11 \approx \$3.18$. Price before GST $= 34.99 - 3.18 = \$31.81$` },
  { q: R`An electrician charges $\$95$ an hour plus $\$60$ for parts, all before GST. She works for $3$ hours. What is the total bill including GST?`, a: R`Before GST: $3 \times 95 + 60 = \$345$. GST $= \$34.50$. Total $= \$379.50$` },
  { q: R`A receipt says “Total $\$56.10$, includes GST of $\$5.10$”. Is the GST right? What was the price before GST?`, a: R`$56.10 \div 11 = 5.10$, so yes. Price before GST $= 56.10 - 5.10 = \$51.00$` },
  { q: R`Sam removes the GST from $\$220$ by multiplying by $0.9$. What answer does Sam get, and what is the correct price before GST?`, a: R`Sam gets $220 \times 0.9 = \$198$. The correct price is $220 \div 1.1 = \$200$, so Sam is out by $\$2$.` },
  { q: R`A TV costs $\$2750$ including GST. In a sale it is $20\%$ off. Find the sale price and the GST included in it.`, a: R`Sale price $= 2750 \times 0.8 = \$2200$. GST $= 2200 \div 11 = \$200$` },
  { q: R`A shop buys stock for $\$1320$ including GST and sells it for $\$2090$ including GST. How much more GST did it collect than it paid?`, a: R`GST paid $= 1320 \div 11 = \$120$. GST collected $= 2090 \div 11 = \$190$. Difference $= \$70$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "GST", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 9"
      h1="How to calculate GST"
      lead="GST, the goods and services tax, adds 10% to the price of most things you buy in Australia. Adding it is easy. Taking it back out of a price is where most people go wrong, because taking 10% off the total doesn’t work. Here’s how to add GST, remove it, find the GST hidden in a receipt total, and handle discounts and GST-free items, with a calculator that shows every step."
      quickAnswer="To add GST, multiply the price before GST by 1.1: $80 × 1.1 = $88, so the GST is $8. To remove GST, divide the GST-inclusive price by 1.1: $88 ÷ 1.1 = $80. To find just the GST in an inclusive price, divide by 11: $88 ÷ 11 = $8."
      toc={[
        ["what", "What GST is"],
        ["adding", "Adding GST"],
        ["removing", "Removing GST"],
        ["calculator", "Calculator"],
        ["receipts", "Receipts and GST-free items"],
        ["discounts", "Discounts and GST"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a money question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_gst"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="GST: common questions"
      links={[
        { href: "/worksheets/year-8-percentages", label: "Year 8 percentages worksheets (including GST)" },
        { href: "/worksheets/year-8-profit-and-loss", label: "Year 8 profit and loss worksheets" },
        { href: "/maths-tests/year-8/fractions-decimals-and-percentages", label: "Year 8 fractions, decimals and percentages topic test" },
        { href: "/maths-tests/year-9/reviewing-number-and-financial-mathematics", label: "Year 9 number and financial maths topic test" },
        { href: "/maths/percentages", label: "How to calculate a percentage" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a GST question wrong in homework?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What GST is</h2>
          <MathMd md={R`The **goods and services tax** (GST) is a tax of $10\%$ on most goods and services sold in Australia. It started on 1 July 2000. The business adds it to the price, collects it from the customer and passes it on to the Australian Taxation Office.

Three amounts go together, and they always add up:

$$\text{price before GST} + \text{GST} = \text{price including GST}$$

Because the GST is $10\%$ of the price before GST, the price including GST is $110\%$ of it. That one fact gives every method on this page:

| You know | You want | Do this |
|---|---|---|
| Price before GST | GST | $\times\ 0.1$ |
| Price before GST | Price including GST | $\times\ 1.1$ |
| Price including GST | Price before GST | $\div\ 1.1$ |
| Price including GST | GST | $\div\ 11$ |`} />
        </div>
      </section>

      <section id="adding" className="tb-section" aria-labelledby="h-adding">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-adding" className="tb-h2 pg-h2">How to add GST to a price</h2>
          <MathMd md={R`Find $10\%$ of the price and add it on, or multiply by $1.1$ in one step. To find $10\%$ in your head, move the decimal point one place to the left: $10\%$ of $\$240$ is $\$24$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: a plumber’s quote</p>
            <MathMd md={R`A plumber quotes $\$240$ plus GST. How much will the job cost?

1. GST $= 10\%$ of $\$240 = 240 \times 0.1 = \$24$
2. Total $= 240 + 24 = \$264$

One step: $240 \times 1.1 = \$264$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: rounding to the cent</p>
            <MathMd md={R`A phone case is $\$18.95$ before GST. Find the price including GST.

1. GST $= 18.95 \times 0.1 = 1.895$, which rounds to $\$1.90$.
2. Total $= 18.95 + 1.90 = \$20.85$

Round the GST to the nearest cent before you add it on, so the receipt adds up.`} />
          </div>
        </div>
      </section>

      <section id="removing" className="tb-section" aria-labelledby="h-removing">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-removing" className="tb-h2 pg-h2">How to remove GST from a price</h2>
          <MathMd md={R`Most prices in Australian shops already include GST. To work backwards:

- **Price before GST** $= \text{price including GST} \div 1.1$
- **GST** $= \text{price including GST} \div 11$

Dividing by $1.1$ undoes multiplying by $1.1$. Dividing by $11$ works because the GST is $10$ out of every $110$ parts of the total, and $\dfrac{10}{110} = \dfrac{1}{11}$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: a jacket</p>
            <MathMd md={R`A jacket costs $\$129$ including GST. How much GST is in the price, and what is the price before GST?

1. GST $= 129 \div 11 = 11.727\ldots$, which rounds to $\$11.73$.
2. Price before GST $= 129 - 11.73 = \$117.27$

Check: $117.27 + 11.73 = \$129$ ✓ (and $117.27 \times 1.1 = 128.997 \approx \$129$)`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">GST calculator</h2>
          <p className="pg-intro">Add GST to a price before GST, or take it out of a price that includes GST. You’ll get all three amounts and the working, rounded to the cent so the parts add up.</p>
          <GstCalc placement="concept_gst_calc" />
        </div>
      </section>

      <section id="receipts" className="tb-section" aria-labelledby="h-receipts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-receipts" className="tb-h2 pg-h2">Receipts and GST-free items</h2>
          <MathMd md={R`Some things are **GST-free**, such as most basic food (bread, milk, fresh fruit and vegetables). A receipt marks which items include GST, and the GST total only comes from those items.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: a supermarket receipt</p>
            <MathMd md={R`A receipt shows bread $\$4.50$ (GST-free), chocolate $\$6.00$ and dishwashing liquid $\$13.20$. The chocolate and the dishwashing liquid include GST. How much GST was paid?

1. Add the items that include GST: $6.00 + 13.20 = \$19.20$
2. GST $= 19.20 \div 11 = 1.745\ldots$, which rounds to $\$1.75$.

The bread adds nothing to the GST. Dividing the whole total, $\$23.70$, by $11$ would give $\$2.15$, which is too much.`} />
          </div>
        </div>
      </section>

      <section id="discounts" className="tb-section" aria-labelledby="h-discounts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-discounts" className="tb-h2 pg-h2">Discounts and GST</h2>
          <MathMd md={R`A discount and GST are both multipliers, so it doesn’t matter which you apply first. A $15\%$ discount multiplies by $0.85$ and GST multiplies by $1.1$, and multiplying works in either order.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5: a discounted laptop</p>
            <MathMd md={R`A laptop is $\$1200$ before GST. A student discount takes $15\%$ off. What does the student pay, including GST?

**Discount first:** $1200 \times 0.85 = \$1020$, then $1020 \times 1.1 = \$1122$.

**GST first:** $1200 \times 1.1 = \$1320$, then $1320 \times 0.85 = \$1122$.

Both give $\$1122$, of which $1122 \div 11 = \$102$ is GST.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Taking 10% off to remove GST.** $\$110 \times 0.9 = \$99$, but the price before GST is $\$110 \div 1.1 = \$100$. The GST is a tenth of the price *before* GST, which is an eleventh of the total.
- **Dividing by 10 to find the GST in a total.** The GST in $\$88$ is $88 \div 11 = \$8$, not $88 \div 10 = \$8.80$.
- **Adding GST twice.** Check whether a price is “plus GST” or “including GST” before you multiply by $1.1$. Shop shelf prices almost always include it already.
- **Rounding too early.** Keep all the digits until the last step, then round to the nearest cent.
- **Charging GST on GST-free items.** Only the items that include GST count towards the GST total on a receipt.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Decide first whether each price is before or including GST.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks for taking 10% off instead of dividing by 1.1? Snap it and fix that step for good." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">GST and financial maths by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-percentages", text: "Finding percentages of amounts, the skill behind adding 10% GST." },
              { slug: "year-7-best-buys", text: "Unit prices and comparing value when shopping." },
              { slug: "year-8-percentages", text: "Percentage increases and decreases, including adding and removing GST." },
              { slug: "year-8-profit-and-loss", text: "Profit, loss, discounts and mark-ups in business problems." },
              { slug: "year-9-wages-and-overtime", text: "Pay, overtime, tax and net pay in Year 9 financial maths." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
