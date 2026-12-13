import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import PercentageErrorCalc from "@/components/maths/PercentageErrorCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: absolute, relative and percentage error.
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator case was recomputed by script before publishing.

const PATH = "/maths/percentage-error";
const TITLE = "Percentage Error: Formula, Absolute and Relative Error, Calculator | Tuterly";
const DESCRIPTION =
  "How to calculate percentage error: absolute error, relative error, half the smallest unit, limits of accuracy and worked examples. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for percentage error?", a: "Percentage error = (absolute error ÷ actual value) × 100%, where the absolute error is the size of the difference between the measured value and the actual value. If a desk is 120 cm long and you measure 118 cm, the absolute error is 2 cm and the percentage error is 2 ÷ 120 × 100% ≈ 1.67%." },
  { q: "What is the difference between absolute, relative and percentage error?", a: "The absolute error is how far off a measurement is, in the same units as the measurement (for example 2 cm). The relative error divides that by the actual value, so it has no units (2 ÷ 120 ≈ 0.0167). The percentage error is the relative error written as a percentage (about 1.67%)." },
  { q: "What is the absolute error of a measuring instrument?", a: "When you don't know the actual value, the absolute error of a reading is half the smallest unit on the scale. A ruler marked in millimetres has an absolute error of 0.5 mm, so a reading of 143 mm means the length is somewhere from 142.5 mm to 143.5 mm. These are called the limits of accuracy." },
  { q: "Do you divide by the measured value or the actual value?", a: "Divide by the actual (accepted) value when you know it. When you don't, such as a single reading from a ruler or a scale, divide by the measurement itself, because it is the best value you have." },
  { q: "Can percentage error be negative?", a: "Percentage error is usually given as a positive number, because it describes the size of the error. If the direction matters, say whether the measurement was an overestimate (too big) or an underestimate (too small). Some science courses keep the sign instead, so follow what your teacher asks for." },
  { q: "How is percentage error different from percentage change?", a: "Both divide a difference by a starting value and multiply by 100%. Percentage change compares a new value with an original value, such as a price going up. Percentage error compares a measurement with the actual value, to show how accurate the measurement was." },
  { q: "What year level learns percentage error?", a: "In the Victorian Curriculum 2.0, calculating and interpreting absolute, relative and percentage errors in measurements is Year 9 measurement content (VC2M9M04). Some schools meet percentage error earlier, as part of Year 8 percentages. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`A student measures a line as $47$ mm. Its actual length is $50$ mm. Find the percentage error.`, a: R`Absolute error $= 3$ mm, so $\dfrac{3}{50} \times 100\% = 6\%$ (an underestimate)` },
  { q: R`A crowd was estimated at $12\,000$ people. The ticket count showed $12\,750$. Find the percentage error to 2 decimal places.`, a: R`Absolute error $= 750$, so $\dfrac{750}{12\,750} \times 100\% \approx 5.88\%$` },
  { q: R`A thermometer marked in whole degrees reads $23$°C. Find the absolute error, the limits of accuracy and the percentage error.`, a: R`Absolute error $= 0.5$°C, limits $22.5$°C to $23.5$°C, percentage error $= \dfrac{0.5}{23} \times 100\% \approx 2.17\%$` },
  { q: R`A measuring jug is marked every $50$ mL. It shows $650$ mL of water. Find the absolute error and the percentage error.`, a: R`Absolute error $= 25$ mL, percentage error $= \dfrac{25}{650} \times 100\% \approx 3.85\%$` },
  { q: R`A track is measured as $400$ m with an error of $3$ m. A classroom is measured as $12$ m with an error of $0.2$ m. Which measurement is more accurate?`, a: R`Track: $\dfrac{3}{400} \times 100\% = 0.75\%$. Classroom: $\dfrac{0.2}{12} \times 100\% \approx 1.67\%$. The track measurement is more accurate.` },
  { q: R`A length is given as $8.4$ m, correct to 1 decimal place. Find the limits of accuracy and the percentage error.`, a: R`Absolute error $= 0.05$ m, limits $8.35$ m to $8.45$ m, percentage error $= \dfrac{0.05}{8.4} \times 100\% \approx 0.60\%$` },
  { q: R`A bag of rice should hold $250$ g. The packing machine has a relative error of $0.03$. What range of masses could a bag have?`, a: R`Absolute error $= 0.03 \times 250 = 7.5$ g, so from $242.5$ g to $257.5$ g` },
  { q: R`Jack guesses that a $500$ mL bottle holds $450$ mL. Find his percentage error.`, a: R`Absolute error $= 50$ mL, so $\dfrac{50}{500} \times 100\% = 10\%$ (an underestimate)` },
  { q: R`A jug was filled with $3.6$ L of water. The recipe needed $3.75$ L. Find the percentage error.`, a: R`Absolute error $= 0.15$ L, so $\dfrac{0.15}{3.75} \times 100\% = 4\%$` },
  { q: R`A rectangle is measured as $12$ cm by $5$ cm, each to the nearest centimetre. Find the smallest and largest possible area.`, a: R`Smallest: $11.5 \times 4.5 = 51.75$ cm². Largest: $12.5 \times 5.5 = 68.75$ cm².` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Percentage error", path: PATH }]}
      eyebrow="Maths explained · Years 8 and 9"
      h1="How to calculate percentage error"
      lead="No measurement is perfect. A ruler, a set of scales or a stopwatch can only be read so finely, and an estimate can be a long way off. Percentage error tells you how big the error is compared with the thing being measured, so a 2 cm slip on a 120 cm desk and a 2 cm slip on a 10 cm pencil can be compared fairly. Below: the three kinds of error, half the smallest unit, limits of accuracy, worked examples and a calculator that shows each step."
      quickAnswer="Percentage error = (absolute error ÷ actual value) × 100%. The absolute error is the size of the difference between the measured value and the actual value. A desk that is 120 cm long but is measured as 118 cm has an absolute error of 2 cm and a percentage error of 2 ÷ 120 × 100% ≈ 1.67%."
      toc={[
        ["formula", "The formulas"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["instrument", "Half the smallest unit"],
        ["compare", "Comparing accuracy"],
        ["reverse", "Working backwards"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a measurement error question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_percentage_error"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Percentage error: common questions"
      links={[
        { href: "/worksheets/year-9-measurement-error", label: "Year 9 measurement error worksheets" },
        { href: "/maths/percentages", label: "Percentages" },
        { href: "/maths/significant-figures", label: "Significant figures" },
        { href: "/worksheets/year-8-percentages", label: "Year 8 percentages worksheets" },
        { href: "/year-9-maths-test", label: "Year 9 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on measurement error?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">Absolute, relative and percentage error</h2>
          <MathMd md={R`There are three ways to describe the same error. Each one builds on the one before.

**Absolute error** is how far the measurement is from the actual value, in the same units. It equals
$$|\text{measured} - \text{actual}|$$

**Relative error** compares that with the size of the actual value. It has no units. It equals
$$\frac{\text{absolute error}}{\text{actual value}}$$

**Percentage error** is the relative error written as a percentage. It equals`} />
          <div className="mx-formula"><MathMd md={R`$$\frac{\text{absolute error}}{\text{actual value}} \times 100\%$$`} /></div>
          <MathMd md={R`- The bars $|\;|$ mean "the size of", so the absolute error is never negative.
- If you **don't know** the actual value (a single reading from a ruler, say), divide by the measurement instead.
- Both numbers must be in the **same units** before you divide.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: measured value and actual value</p>
            <MathMd md={R`A desk is $120$ cm long. Lena measures it as $118$ cm. Find the absolute, relative and percentage error.

Absolute error:
$$|118 - 120| = 2 \text{ cm}$$

Relative error:
$$\frac{2}{120} = \frac{1}{60} \approx 0.0167$$

Percentage error:
$$\frac{2}{120} \times 100\% \approx 1.67\%$$

Lena's measurement is too small, so it is an underestimate.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: an overestimate</p>
            <MathMd md={R`A walking app records a walk as $5.3$ km. The marked trail is exactly $5$ km. Find the percentage error.

Absolute error:
$$|5.3 - 5| = 0.3 \text{ km}$$

Percentage error:
$$\frac{0.3}{5} \times 100\% = 6\%$$

The app gave a distance that was too big, so it overestimated by $6\%$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: different units</p>
            <MathMd md={R`A parcel is weighed at the post office as $1.2$ kg. Its actual mass is $1250$ g. Find the percentage error.

Convert first: $1.2 \text{ kg} = 1200$ g.

Absolute error:
$$|1200 - 1250| = 50 \text{ g}$$

Percentage error:
$$\frac{50}{1250} \times 100\% = 4\%$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Percentage error calculator (with working)</h2>
          <p className="pg-intro">Compare a measured value with the actual value, find the error of a reading from a scale with a known smallest unit, or start from a measurement written as a value ± its error.</p>
          <PercentageErrorCalc placement="concept_percentage_error_calc" />
        </div>
      </section>

      <section id="instrument" className="tb-section" aria-labelledby="h-instrument">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-instrument" className="tb-h2 pg-h2">When you don't know the actual value: half the smallest unit</h2>
          <MathMd md={R`Most of the time there is no "actual value" to check against. You read a scale, and the reading could be off by up to **half the smallest unit** on it. That half-unit is the absolute error of the instrument.

The reading ± the absolute error gives the **limits of accuracy**: the smallest and largest values the real measurement could be.

Then divide the absolute error by the **measurement** to get the relative and percentage error.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A ruler is marked in millimetres. A pencil measures $14.3$ cm. Find the absolute error, the limits of accuracy and the percentage error.

Smallest unit: $1$ mm $= 0.1$ cm, so the absolute error is
$$\frac{0.1}{2} = 0.05 \text{ cm}$$

Lower limit:
$$14.3 - 0.05 = 14.25 \text{ cm}$$

Upper limit:
$$14.3 + 0.05 = 14.35 \text{ cm}$$

Percentage error:
$$\frac{0.05}{14.3} \times 100\% \approx 0.35\%$$`} />
          </div>
          <MathMd md={R`The same idea works for rounded numbers. A length "correct to the nearest metre" has an absolute error of $0.5$ m, and one "correct to 1 decimal place" has an absolute error of $0.05$.`} />
        </div>
      </section>

      <section id="compare" className="tb-section" aria-labelledby="h-compare">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-compare" className="tb-h2 pg-h2">Using percentage error to compare accuracy</h2>
          <MathMd md={R`A bigger absolute error doesn't always mean a worse measurement. What matters is how big the error is **compared with** what was measured.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A $2$ kg bag of flour is out by $50$ g. A $40$ g letter is out by $5$ g. Which measurement is more accurate?

Flour ($2$ kg $= 2000$ g):
$$\frac{50}{2000} \times 100\% = 2.5\%$$

Letter:
$$\frac{5}{40} \times 100\% = 12.5\%$$

The flour has ten times the absolute error, but a much smaller percentage error, so the flour measurement is more accurate.`} />
          </div>
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Working backwards from a percentage error</h2>
          <MathMd md={R`If you know the percentage error, turn it into an absolute error first, then add and subtract it:

$$\text{absolute error} = \frac{\text{\% error}}{100} \times \text{actual}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A set of bathroom scales is accurate to within $2\%$. Sam's actual mass is $65$ kg. What range of readings could the scales show?

Absolute error:
$$\frac{2}{100} \times 65 = 1.3 \text{ kg}$$

Lowest reading:
$$65 - 1.3 = 63.7 \text{ kg}$$

Highest reading:
$$65 + 1.3 = 66.3 \text{ kg}$$`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Dividing by the wrong value.** When the actual value is known, divide by it, not by the measurement. For the desk, $\frac{2}{118} \times 100\% \approx 1.69\%$ is wrong; $\frac{2}{120} \times 100\% \approx 1.67\%$ is right.
- **Using the whole smallest unit.** A ruler marked in millimetres has an absolute error of $0.5$ mm, not $1$ mm.
- **Forgetting to multiply by 100.** $0.0167$ is the relative error. The percentage error is $1.67\%$.
- **Mixing units.** Compare $1.2$ kg with $1250$ g only after writing both in grams (or both in kilograms).
- **Giving a negative answer.** Percentage error is a size. Write $4\%$ and say "underestimate" rather than $-4\%$, unless your teacher asks for the sign.
- **Rounding too early.** Keep the full relative error in your calculator and round only the final percentage.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Round percentages to 2 decimal places where they don't come out exactly.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on a measurement question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Measurement error by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-rounding-estimation", text: "Rounding decimals and choosing a sensible level of accuracy, the starting point for limits of accuracy." },
              { slug: "year-8-percentages", text: "Percentage increase and decrease, and percentage error as one application." },
              { slug: "year-9-measurement-error", text: "Absolute, relative and percentage error in measurements, and limits of accuracy." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
