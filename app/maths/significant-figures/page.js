import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import SigFigsCalc from "@/components/maths/SigFigsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a rounder: significant figures. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/significant-figures";
const TITLE = "How to Round to Significant Figures: Rules, Zeros and a Rounder (Years 7 to 10) | Tuterly";
const DESCRIPTION =
  "How to round to significant figures and count them: which zeros count, rounding up with carries, sig figs vs decimal places, and estimating. Worked examples and a rounder that shows each step.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What are significant figures?", a: "The significant figures of a number are the digits that carry meaning about its size and accuracy, starting from the first digit that isn't zero. In 0.00638 the significant figures are 6, 3 and 8. The zeros in front only show the place value, so 0.00638 has 3 significant figures." },
  { q: "How do you round to 2 significant figures?", a: "Find the first non-zero digit, count two digits from there, and look at the next digit. If it's 5 or more, round the second digit up; otherwise leave it. Then fill any places up to the decimal point with zeros. 48 372 to 2 significant figures is 48 000, and 0.05271 is 0.053." },
  { q: "Do zeros count as significant figures?", a: "It depends where they are. Zeros in front of the first non-zero digit never count (0.004 has 1). Zeros between non-zero digits always count (20.05 has 4). Zeros at the end of a decimal count (12.0 has 3). Zeros at the end of a whole number, like 6000, are unclear: they could be placeholders or measured digits." },
  { q: "How many significant figures does 100 have?", a: "Written as 100 with no other information, it could have 1, 2 or 3. If it was rounded to the nearest hundred it has 1; if it was measured to the nearest unit it has 3. Scientific notation removes the doubt: 1 × 10² has 1 significant figure and 1.00 × 10² has 3." },
  { q: "What is the difference between significant figures and decimal places?", a: "Decimal places are counted from the decimal point. Significant figures are counted from the first non-zero digit. For 0.04567, 2 decimal places gives 0.05 but 2 significant figures gives 0.046. Significant figures suit very large and very small numbers, because they keep the same relative accuracy whatever the size." },
  { q: "Why do we round to significant figures?", a: "A measurement can only be as accurate as the tool that made it, so writing every calculator digit claims accuracy you don't have. Rounding a final answer to a sensible number of significant figures, often 3, keeps it honest and readable. Rounding to 1 significant figure is also the quickest way to estimate an answer." },
  { q: "What year level learns significant figures?", a: "Rounding to a given accuracy and estimating are part of Year 7 number in the Victorian Curriculum 2.0. Significant figures come back in Year 9 with scientific notation and measurement, and they are used for answers in measurement and trigonometry questions from then on." },
];

const PRACTICE = [
  { q: R`Round $7638$ to $2$ significant figures.`, a: R`The second significant figure is the $6$ (hundreds). The next digit is $3$, so round down: $7600$` },
  { q: R`Round $0.05271$ to $2$ significant figures.`, a: R`Start counting at the $5$. Keep $5$ and $2$; the next digit is $7$, so round up: $0.053$` },
  { q: R`Round $159\,823$ to $3$ significant figures.`, a: R`Keep $1$, $5$, $9$; the next digit is $8$, so the $9$ rounds up and carries: $160\,000$` },
  { q: R`Round $4.0962$ to $3$ significant figures.`, a: R`Keep $4$, $0$, $9$; the next digit is $6$, so $409$ becomes $410$: $4.10$ (keep the zero)` },
  { q: R`How many significant figures are in $0.03080$?`, a: R`$4$. The leading zeros don't count; $3$, $0$, $8$ and the final $0$ do.` },
  { q: R`Round $2904$ to $1$ significant figure.`, a: R`The next digit after the $2$ is $9$, so round up: $3000$` },
  { q: R`Round $0.0004996$ to $3$ significant figures.`, a: R`Keep $4$, $9$, $9$; the next digit is $6$, so $499$ becomes $500$: $0.000500$` },
  { q: R`A garden bed measures $3.47$ m by $2.15$ m. Find its area correct to $3$ significant figures.`, a: R`$3.47 \times 2.15 = 7.4605$, so the area is $7.46$ m²` },
  { q: R`Estimate $48.7 \times 0.213$ by rounding each number to $1$ significant figure.`, a: R`$50 \times 0.2 = 10$. (The exact answer is $10.3731$, so the estimate is close.)` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Significant figures", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 10"
      h1="How to round to significant figures"
      lead="Significant figures are the digits that tell you how big a number is and how accurately it is known. Rounding to them is one rule used two ways: for huge numbers like 48 372 and for tiny ones like 0.006 381. Below: which digits count, how to round with every case covered (including the zero traps), how significant figures differ from decimal places, and a rounder that shows each step."
      quickAnswer="To round to n significant figures, start at the first digit that isn't zero and count n digits. Look at the next digit: 5 or more, round the last kept digit up; less than 5, leave it. For a whole number, fill the places up to the decimal point with zeros so the size stays the same. 48 372 to 2 s.f. is 48 000; 0.006 381 to 3 s.f. is 0.00638."
      toc={[
        ["which", "Which digits count"],
        ["round", "How to round"],
        ["large", "Rounding large numbers"],
        ["small", "Rounding small decimals"],
        ["carry", "When rounding up carries"],
        ["calculator", "Rounder"],
        ["count", "Counting significant figures"],
        ["dp", "Significant figures vs decimal places"],
        ["using", "Answers and estimates"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a rounding question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_significant_figures"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Significant figures: common questions"
      links={[
        { href: "/maths/scientific-notation", label: "Scientific notation" },
        { href: "/worksheets/year-7-rounding-estimation", label: "Year 7 rounding and estimation worksheets" },
        { href: "/worksheets/year-9-scientific-notation", label: "Year 9 scientific notation worksheets" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Losing marks on rounding?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="which" className="tb-section" aria-labelledby="h-which">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-which" className="tb-h2 pg-h2">Which digits are significant?</h2>
          <MathMd md={R`Every digit from 1 to 9 is significant. Zeros are the only tricky digit, and where a zero sits decides whether it counts.

- **Before the first non-zero digit:** never counts. $0.0072$ has $2$ significant figures.
- **Between non-zero digits:** always counts. $5007$ has $4$.
- **At the end of a decimal:** counts. $3.40$ has $3$.
- **At the end of a whole number:** can't tell. $5300$ has $2$, $3$ or $4$.

The first significant figure is always the **first digit that isn't zero**, reading from the left. That's where you start counting.`} />
        </div>
      </section>

      <section id="round" className="tb-section" aria-labelledby="h-round">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-round" className="tb-h2 pg-h2">How to round to significant figures</h2>
          <div className="mx-formula"><MathMd md={R`**Find** the first non-zero digit $\;\to\;$ **count** $n$ digits $\;\to\;$ **check** the next digit $\;\to\;$ **fill** with zeros`} /></div>
          <MathMd md={R`1. **Find** the first significant figure: the first digit that isn't zero.
2. **Count** along to the $n$th significant figure. This is the last digit you keep. Zeros you pass on the way count.
3. **Check** the digit straight after it. If it's $5$ or more, add $1$ to the last kept digit. If it's $0$ to $4$, leave it.
4. **Fill or drop.** Digits after the last kept one to the **left** of the decimal point become zeros. Digits to the **right** of the decimal point are dropped.

Step 4 is what makes significant figures different from just chopping digits off: $48\,372$ to $2$ significant figures is $48\,000$, not $48$. The answer must be about the same size as the number you started with.`} />
        </div>
      </section>

      <section id="large" className="tb-section" aria-labelledby="h-large">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-large" className="tb-h2 pg-h2">Rounding large numbers</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A stadium crowd is recorded as $48\,372$. Round it to $1$, $2$ and $3$ significant figures.

**2 s.f.** Keep $4$ and $8$. The next digit is $3$, less than $5$, so the $8$ stays. The $3$, $7$ and $2$ become zeros:
$$48\,372 \approx 48\,000$$

**1 s.f.** Keep the $4$. The next digit is $8$, so round up to $5$:
$$48\,372 \approx 50\,000$$

**3 s.f.** Keep $4$, $8$, $3$. The next digit is $7$, so the $3$ becomes $4$:
$$48\,372 \approx 48\,400$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a zero in the middle</p>
            <MathMd md={R`Round $3052$ to $2$ and to $3$ significant figures.

The $0$ sits between the $3$ and the $5$, so it is the second significant figure.

**2 s.f.** Keep $3$ and $0$. The next digit is $5$, so the $0$ rounds up to $1$:
$$3052 \approx 3100$$

**3 s.f.** Keep $3$, $0$, $5$. The next digit is $2$, so leave the $5$:
$$3052 \approx 3050$$`} />
          </div>
        </div>
      </section>

      <section id="small" className="tb-section" aria-labelledby="h-small">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-small" className="tb-h2 pg-h2">Rounding small decimals</h2>
          <MathMd md={R`For a number less than $1$, skip every zero at the front. They only hold the place.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`The thickness of a sheet of paper is measured as $0.006\,381$ cm. Round it to $3$ significant figures, then to $1$.

The first non-zero digit is the $6$ in the thousandths place.

**3 s.f.** Keep $6$, $3$, $8$. The next digit is $1$, so leave the $8$ and drop the rest:
$$0.006\,381 \approx 0.00638$$

**1 s.f.** Keep the $6$. The next digit is $3$, so leave it:
$$0.006\,381 \approx 0.006$$`} />
          </div>
          <MathMd md={R`Notice the zeros after the decimal point stay put. Dropping them would change $0.006$ into $0.6$, a number a hundred times bigger.`} />
        </div>
      </section>

      <section id="carry" className="tb-section" aria-labelledby="h-carry">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-carry" className="tb-h2 pg-h2">When rounding up carries over a 9</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A bag of flour on a kitchen scale reads $7.996$ kg. Round this to $3$ significant figures.

Keep $7$, $9$, $9$. The next digit is $6$, so round up. The last $9$ can't become $10$, so it carries, exactly like adding $1$:
$$799 + 1 = 800$$
$$7.996 \approx 8.00 \text{ kg}$$`} />
          </div>
          <MathMd md={R`The answer is $8.00$, **not** $8$. The two zeros are significant figures: they say the mass is accurate to the hundredth of a kilogram. Writing $8$ would only claim $1$ significant figure.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Significant figures rounder (with working)</h2>
          <p className="pg-intro">Type any number and how many significant figures you need. The rounder shades the digits it keeps, underlines the digit that decides the rounding, and writes out each step. Switch to counting mode to find how many significant figures a number has.</p>
          <SigFigsCalc placement="concept_significant_figures_calc" />
        </div>
      </section>

      <section id="count" className="tb-section" aria-labelledby="h-count">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-count" className="tb-h2 pg-h2">How to count significant figures</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`How many significant figures are in each number?

- $506$ has **$3$**: the zero is between $5$ and $6$.
- $0.0400$ has **$3$**: skip the front zeros; the $4$ and the two final zeros count.
- $20.05$ has **$4$**: both zeros are sandwiched.
- $12.0$ has **$3$**: a final zero after the decimal point was written on purpose.
- $0.00710$ has **$3$**: the $7$, the $1$ and the final $0$.
- $6000$ has **between $1$ and $4$**: the zeros might only be placeholders.`} />
          </div>
          <MathMd md={R`For a number like $6000$, the context decides. A crowd "of about $6000$" was rounded, so it has $1$ significant figure. To show a measured value has $4$, write it in [scientific notation](/maths/scientific-notation): $6.000 \times 10^{3}$.`} />
        </div>
      </section>

      <section id="dp" className="tb-section" aria-labelledby="h-dp">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-dp" className="tb-h2 pg-h2">Significant figures vs decimal places</h2>
          <MathMd md={R`Decimal places are counted from the **decimal point**. Significant figures are counted from the **first non-zero digit**. They give different answers, so read the question carefully.

- $0.04567$: to $2$ decimal places is $0.05$; to $2$ significant figures is $0.046$.
- $3856.27$: to $2$ decimal places is $3856.27$; to $2$ significant figures is $3900$.
- $1.2049$: to $2$ decimal places is $1.20$; to $2$ significant figures is $1.2$.

Decimal places suit money and measurements in a fixed unit. Significant figures suit numbers of very different sizes, because they keep the same accuracy relative to the number.`} />
        </div>
      </section>

      <section id="using" className="tb-section" aria-labelledby="h-using">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-using" className="tb-h2 pg-h2">Answers and estimates with significant figures</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: rounding a final answer</p>
            <MathMd md={R`A circular coaster has radius $4.3$ cm. Find its area correct to $3$ significant figures.

$$A = \pi r^2 = \pi \times 4.3^2 = \pi \times 18.49$$
$$A = 58.088\ldots \text{ cm}^2$$

Keep $5$, $8$, $0$; the next digit is $8$, so round up:
$$A \approx 58.1 \text{ cm}^2$$`} />
          </div>
          <MathMd md={R`Keep the full calculator value until the very last step, then round once. Rounding in the middle of a calculation lets the errors build up.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: estimating</p>
            <MathMd md={R`Estimate $\dfrac{6.82 \times 39.7}{0.512}$ by rounding each number to $1$ significant figure.

$$\frac{7 \times 40}{0.5} = \frac{280}{0.5} = 560$$

The exact value is $528.82\ldots$, so the estimate is in the right range. If a calculator showed $52.88$ or $5288$, the estimate would tell you a key was missed.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Chopping off the end of a whole number.** $48\,372$ to $2$ s.f. is $48\,000$, not $48$. Fill the places up to the decimal point with zeros so the size doesn't change.
- **Counting the zeros at the front.** In $0.05271$ the first significant figure is the $5$. Counting the zeros gives $0.05$ for "$3$ s.f.", which is wrong; the answer is $0.0527$.
- **Rounding in stages.** $0.3449$ to $2$ s.f. is $0.34$, because the digit after the $4$ is $4$. Rounding to $0.345$ first and then to $0.35$ gives the wrong answer. Always look only at the one digit after the last kept digit.
- **Dropping zeros that are significant.** $4.0962$ to $3$ s.f. is $4.10$, not $4.1$. The final zero is one of the three figures you were asked for.
- **Mixing up significant figures and decimal places.** "$2$ s.f." for $0.04567$ is $0.046$; "$2$ d.p." is $0.05$.
- **Rounding too early.** In a multi-step question, keep the calculator value and round only the final answer.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Have a go before you open each answer. Use the rounder above to check your working.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost a mark to rounding? Snap that question. It's the one worth studying." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Rounding and accuracy by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-rounding-estimation", text: "Rounding decimals to a given accuracy, and estimating to check whether an answer is reasonable." },
              { slug: "year-9-scientific-notation", text: "Very large and very small numbers in scientific notation, rounded to significant figures." },
              { slug: "year-9-measurement-error", text: "How accurate a measurement is: absolute, relative and percentage error." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
