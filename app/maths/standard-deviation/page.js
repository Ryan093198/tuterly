import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import StdDevTableCalc from "@/components/maths/StdDevTableCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: how to calculate standard deviation by
// hand, from a list and from a frequency table, and what it means. The
// quick calculator lives at /calculators/standard-deviation; this page is
// the "how to" for students learning the method. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example and practice answer was recomputed by
// script before publishing.

const PATH = "/maths/standard-deviation";
const TITLE = "How to Calculate Standard Deviation by Hand, Step by Step (Year 10) | Tuterly";
const DESCRIPTION =
  "How to calculate standard deviation step by step: the deviation table, frequency tables, population vs sample, and what the answer means. With a working-out calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you calculate standard deviation step by step?", a: "Find the mean. Subtract the mean from every value and square each answer. Add the squares. Divide by the number of values n (or by n − 1 for a sample). Take the square root. For 6, 8, 10, 11 and 15 the mean is 10, the squares add to 46, and the population standard deviation is √(46 ÷ 5) ≈ 3.03." },
  { q: "Why do you square the deviations?", a: "The deviations from the mean always add to zero, because the values above the mean balance the values below it. Squaring makes every deviation positive so they can't cancel out, and it gives more weight to values that are far from the mean. The square root at the end brings the answer back to the original units." },
  { q: "Should I divide by n or n − 1?", a: "Divide by n when your data is the whole group you're describing (the population standard deviation, σ). Divide by n − 1 when your data is a sample used to estimate a bigger group (the sample standard deviation, s). Many Year 10 courses use σ; check which one your teacher and textbook use." },
  { q: "What is a good or a high standard deviation?", a: "There's no single cut-off. Compare it with the mean and with other data sets measured in the same units. Two basketballers both averaging 15 points, one with σ = 2 and the other with σ = 7.07, have the same average, but the first is far more consistent." },
  { q: "Can the standard deviation be zero or negative?", a: "It can be zero, but only when every value is the same, such as 7, 7, 7, 7. It can never be negative, because it's the square root of an average of squares." },
  { q: "What happens to the standard deviation if you add the same number to every value?", a: "Nothing. Adding 5 to every value moves the whole data set up by 5 but doesn't change how spread out it is, so the standard deviation stays the same. Multiplying every value by 2 does double the standard deviation." },
];

const PRACTICE = [
  { q: R`Find the population standard deviation of $2, 4, 6, 8, 10$. Give your answer correct to $2$ decimal places.`, a: R`$\bar{x} = 6$. Squared deviations: $16, 4, 0, 4, 16$, which add to $40$. $\sigma = \sqrt{\dfrac{40}{5}} = \sqrt{8} \approx 2.83$` },
  { q: R`Find the sample standard deviation $s$ of $3, 9, 10, 12, 16$, correct to $2$ decimal places.`, a: R`$\bar{x} = \dfrac{50}{5} = 10$. Squared deviations: $49, 1, 0, 4, 36$, which add to $90$. $s = \sqrt{\dfrac{90}{4}} = \sqrt{22.5} \approx 4.74$` },
  { q: R`A survey asked $20$ students how many hours of sport they played on the weekend. Hours $x$: $1, 2, 3, 4$ with frequencies $3, 5, 8, 4$. Find the mean and the population standard deviation, correct to $2$ decimal places.`, a: R`$\sum fx = 3 + 10 + 24 + 16 = 53$, so $\bar{x} = \dfrac{53}{20} = 2.65$. $\sum f(x - \bar{x})^2 = 18.55$, so $\sigma = \sqrt{\dfrac{18.55}{20}} = \sqrt{0.9275} \approx 0.96$` },
  { q: R`What is the standard deviation of $7, 7, 7, 7$? Explain without calculating.`, a: R`$0$. Every value equals the mean, so there is no spread at all.` },
  { q: R`A data set has a mean of $20$ and a standard deviation of $4$. (a) Every value is increased by $3$. (b) Every value is multiplied by $3$. Give the new mean and standard deviation each time.`, a: R`(a) Mean $23$, standard deviation $4$ (adding shifts the data but doesn't spread it). (b) Mean $60$, standard deviation $12$ (multiplying scales the spread too).` },
  { q: R`Four values have a sum of squared deviations $\sum(x - \bar{x})^2 = 36$. Find $\sigma$ and $s$, correct to $2$ decimal places where needed.`, a: R`$\sigma = \sqrt{\dfrac{36}{4}} = \sqrt{9} = 3$ and $s = \sqrt{\dfrac{36}{3}} = \sqrt{12} \approx 3.46$` },
  { q: R`Two Year 10 classes sat the same test. Class A: mean $72$, $\sigma = 6.5$. Class B: mean $72$, $\sigma = 11.2$. Which class’s results were more consistent? Explain.`, a: R`Class A. The means are the same, but A’s smaller standard deviation means its marks were bunched more closely around $72$.` },
  { q: R`Daily maximum temperatures in a town in March had a mean of $24$°C and a standard deviation of $3$°C. Between which two temperatures does “within one standard deviation of the mean” lie?`, a: R`$24 - 3 = 21$°C and $24 + 3 = 27$°C, so from $21$°C to $27$°C.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Standard deviation", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="How to calculate standard deviation, step by step"
      lead="The mean tells you the centre of a data set. The standard deviation tells you how tightly the values cluster around that centre. Calculators give it in one button press, but tests often ask you to show the working, and you need to know what the number means once you have it. Here’s the hand method, the version for frequency tables, and a calculator that fills in the working table for you."
      quickAnswer="To calculate standard deviation: (1) find the mean, (2) subtract the mean from each value and square the result, (3) add the squares, (4) divide by n for a population, or n − 1 for a sample, (5) take the square root. For 6, 8, 10, 11, 15: the mean is 10, the squares add to 46, so σ = √(46 ÷ 5) ≈ 3.03."
      toc={[
        ["meaning", "What it measures"],
        ["steps", "The five steps"],
        ["examples", "Worked examples"],
        ["frequency", "From a frequency table"],
        ["calculator", "Calculator"],
        ["shortcut", "The shortcut formula"],
        ["compare", "Comparing data sets"],
        ["changes", "When the data changes"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a standard deviation question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_standard_deviation"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Standard deviation: common questions"
      links={[
        { href: "/calculators/standard-deviation", label: "Quick standard deviation calculator" },
        { href: "/worksheets/year-10a-standard-deviation", label: "Year 10A mean and standard deviation worksheets" },
        { href: "/worksheets/year-10-statistics", label: "Year 10 statistics worksheets" },
        { href: "/maths/mean-median-mode", label: "Mean, median, mode and IQR" },
        { href: "/year-10-maths-test", label: "Year 10 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a statistics question?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="meaning" className="tb-section" aria-labelledby="h-meaning">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-meaning" className="tb-h2 pg-h2">What standard deviation measures</h2>
          <MathMd md={R`Standard deviation is a measure of **spread**: roughly, the typical distance of a value from the mean. A small standard deviation means the data is bunched close to the mean. A large one means it is scattered further away.

Unlike the range, which only looks at the two most extreme values, the standard deviation uses every value in the data set. Unlike the interquartile range, it is measured from the mean, so it pairs with the mean the way the IQR pairs with the median.

It is always in the same units as the data. If you measure heights in centimetres, the standard deviation is in centimetres too.`} />
        </div>
      </section>

      <section id="steps" className="tb-section" aria-labelledby="h-steps">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-steps" className="tb-h2 pg-h2">The five steps</h2>
          <div className="mx-formula"><MathMd md={R`$$\sigma = \sqrt{\frac{\sum (x - \bar{x})^2}{n}}$$
$$s = \sqrt{\frac{\sum (x - \bar{x})^2}{n - 1}}$$`} /></div>
          <MathMd md={R`1. **Find the mean**, $\bar{x}$: add the values and divide by how many there are, $n$.
2. **Find each deviation**, $x - \bar{x}$. Values below the mean give negative deviations. As a check, the deviations should add to $0$.
3. **Square each deviation**, so every one is positive.
4. **Add the squares** and divide: by $n$ for the population standard deviation $\sigma$, or by $n - 1$ for the sample standard deviation $s$. This average of the squares is called the **variance**.
5. **Take the square root** to get back to the original units.

Use $\sigma$ when the data is the whole group you care about, such as every student in one class. Use $s$ when the data is a sample standing in for a bigger group, such as $30$ students surveyed to describe a whole school. Dividing by the smaller number makes $s$ slightly larger, which allows for the fact that a sample usually misses the most extreme values.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: the deviation table</p>
            <MathMd md={R`Ella recorded how many minutes late her bus was on five mornings: $6, 8, 10, 11, 15$. Find the population and sample standard deviations, correct to $2$ decimal places.

**Step 1.** $\bar{x} = \dfrac{6 + 8 + 10 + 11 + 15}{5} = \dfrac{50}{5} = 10$

**Steps 2 and 3.** Set the working out in a table.

| $x$ | $x - \bar{x}$ | $(x - \bar{x})^2$ |
|---|---|---|
| $6$ | $-4$ | $16$ |
| $8$ | $-2$ | $4$ |
| $10$ | $0$ | $0$ |
| $11$ | $1$ | $1$ |
| $15$ | $5$ | $25$ |
| **Total** | $0$ ✓ | $46$ |

**Steps 4 and 5.**

$$\sigma = \sqrt{\frac{46}{5}} = \sqrt{9.2} \approx 3.03 \text{ minutes}$$
$$s = \sqrt{\frac{46}{4}} = \sqrt{11.5} \approx 3.39 \text{ minutes}$$

A typical morning, the bus was about $3$ minutes either side of its average lateness of $10$ minutes.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: an outlier</p>
            <MathMd md={R`On a sixth morning the bus broke down and was $40$ minutes late. Find the new mean and population standard deviation.

$$\bar{x} = \frac{50 + 40}{6} = \frac{90}{6} = 15$$

| $x$ | $6$ | $8$ | $10$ | $11$ | $15$ | $40$ |
|---|---|---|---|---|---|---|
| $(x - 15)^2$ | $81$ | $49$ | $25$ | $16$ | $0$ | $625$ |

The squares add to $796$.

$$\sigma = \sqrt{\frac{796}{6}} \approx 11.52 \text{ minutes}$$

One extreme value almost quadrupled the standard deviation, from about $3.03$ to $11.52$. Because the deviations are squared, values far from the mean have a big effect. When a data set has outliers, the median and IQR are often a fairer summary.`} />
          </div>
        </div>
      </section>

      <section id="frequency" className="tb-section" aria-labelledby="h-frequency">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-frequency" className="tb-h2 pg-h2">Standard deviation from a frequency table</h2>
          <MathMd md={R`When values repeat, a frequency table saves writing the same row over and over. Multiply by the frequency $f$ at two points: once to find the mean, and again on the squared deviations.

$$\bar{x} = \frac{\sum fx}{\sum f} \qquad \sigma = \sqrt{\frac{\sum f(x - \bar{x})^2}{\sum f}}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3</p>
            <MathMd md={R`Twenty students were asked how many pets live at their house.

| Pets $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Students $f$ | $2$ | $4$ | $8$ | $4$ | $2$ |

Find the mean and the population standard deviation, correct to $2$ decimal places.

**Mean.** $n = 2 + 4 + 8 + 4 + 2 = 20$ and $\sum fx = 0 + 4 + 16 + 12 + 8 = 40$, so $\bar{x} = \dfrac{40}{20} = 2$.

| $x$ | $f$ | $x - \bar{x}$ | $(x - \bar{x})^2$ | $f(x - \bar{x})^2$ |
|---|---|---|---|---|
| $0$ | $2$ | $-2$ | $4$ | $8$ |
| $1$ | $4$ | $-1$ | $1$ | $4$ |
| $2$ | $8$ | $0$ | $0$ | $0$ |
| $3$ | $4$ | $1$ | $1$ | $4$ |
| $4$ | $2$ | $2$ | $4$ | $8$ |
| **Total** | $20$ | | | $24$ |

$$\sigma = \sqrt{\frac{24}{20}} = \sqrt{1.2} \approx 1.10 \text{ pets}$$

Divide by $20$, the number of students, not by $5$, the number of rows.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Standard deviation calculator with the working table</h2>
          <p className="pg-intro">Type a list of values, or switch to a frequency table. You’ll get the same table you’d write by hand, then both σ and s. Use it to check your own working line by line.</p>
          <StdDevTableCalc placement="concept_standard_deviation_calc" />
        </div>
      </section>

      <section id="shortcut" className="tb-section" aria-labelledby="h-shortcut">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-shortcut" className="tb-h2 pg-h2">The shortcut formula</h2>
          <MathMd md={R`When the mean is an awkward decimal, subtracting it from every value is slow and easy to get wrong. This version of the population formula gives the same answer using the values themselves:

$$\sigma = \sqrt{\frac{\sum x^2}{n} - \bar{x}^2}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4</p>
            <MathMd md={R`Find $\sigma$ for $3, 7, 7, 9, 14$ using the shortcut, then check it with the table method.

$\bar{x} = \dfrac{40}{5} = 8$ and $\sum x^2 = 9 + 49 + 49 + 81 + 196 = 384$.

$$\sigma = \sqrt{\frac{384}{5} - 8^2} = \sqrt{76.8 - 64} = \sqrt{12.8} \approx 3.58$$

**Check.** Deviations $-5, -1, -1, 1, 6$ give squares $25, 1, 1, 1, 36$, which add to $64$, and $\sqrt{\dfrac{64}{5}} = \sqrt{12.8}$ ✓

Square the mean **after** dividing, and don’t round $\bar{x}$ before you square it.`} />
          </div>
        </div>
      </section>

      <section id="compare" className="tb-section" aria-labelledby="h-compare">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-compare" className="tb-h2 pg-h2">Using standard deviation to compare data sets</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`Two basketballers scored these points over five games.

- Jordan: $12, 14, 15, 16, 18$
- Priya: $5, 10, 15, 20, 25$

Both have a mean of $15$ points. Compare their consistency.

Jordan’s deviations are $-3, -1, 0, 1, 3$. The squares add to $9 + 1 + 0 + 1 + 9 = 20$, so $\sigma = \sqrt{\dfrac{20}{5}} = \sqrt{4} = 2$.

Priya’s deviations are $-10, -5, 0, 5, 10$. The squares add to $250$, so $\sigma = \sqrt{\dfrac{250}{5}} = \sqrt{50} \approx 7.07$.

Same average, very different players: Jordan’s scores stay within a few points of $15$, while Priya’s swing widely. A coach wanting a reliable scorer would pick Jordan; one chasing a big game might gamble on Priya. A good comparison names **both** the centre and the spread, in context.`} />
          </div>
          <MathMd md={R`For data with a roughly symmetric, bell-shaped distribution, most of the values lie within one standard deviation of the mean ($\bar{x} - \sigma$ to $\bar{x} + \sigma$), and nearly all lie within two. In senior maths this becomes the 68–95–99.7% rule for normal distributions.`} />
        </div>
      </section>

      <section id="changes" className="tb-section" aria-labelledby="h-changes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-changes" className="tb-h2 pg-h2">What happens when the data changes</h2>
          <MathMd md={R`- **Add or subtract the same number from every value:** the mean moves, the standard deviation doesn’t. $6, 8, 10, 11, 15$ and $11, 13, 15, 16, 20$ both have $\sigma \approx 3.03$.
- **Multiply every value by the same positive number:** the standard deviation is multiplied too. Doubling to $12, 16, 20, 22, 30$ gives $\sigma \approx 6.07$.
- **Add a value far from the mean:** the standard deviation goes up, often a lot (worked example 2).
- **Add a value equal to the mean:** the spread is shared over more values, so the standard deviation goes down slightly.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Forgetting the square root.** $\dfrac{46}{5} = 9.2$ is the variance, not the standard deviation. The answer to worked example 1 is $\sqrt{9.2} \approx 3.03$.
- **Squaring a negative on the calculator without brackets.** Typing $-4^2$ gives $-16$, because the calculator squares first. Type $(-4)^2 = 16$, or just square the size of the deviation.
- **Dividing by the number of rows in a frequency table.** In worked example 3 there are $5$ rows but $20$ students. Divide by $\sum f = 20$.
- **Forgetting to multiply by $f$ on the squared deviations.** Every student in a row counts, so a squared deviation of $4$ with frequency $2$ contributes $8$, not $4$.
- **Rounding the mean too early.** If $\bar{x} = 2.65$, don’t use $2.7$ in the deviations. Keep the full value and round only the final answer.
- **Mixing up σ and s.** On a scientific calculator, $\sigma x$ (or $\sigma_n$) divides by $n$; $sx$ (or $\sigma_{n-1}$) divides by $n - 1$. Read the question to see which one is wanted.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Set up a deviation table for each calculation question, then open the answer to check. The calculator above will show the full table if you get stuck.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Forgot the square root again? Study the mistake, not just the answer." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Standard deviation by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-histograms", text: "Grouped data, class centres and estimating the mean: the set-up for frequency-table standard deviation." },
              { slug: "year-10-statistics", text: "Comparing data sets with box plots, the interquartile range and scatterplots." },
              { slug: "year-10a-standard-deviation", text: "Calculating and interpreting the mean and standard deviation, and the effect of outliers." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
