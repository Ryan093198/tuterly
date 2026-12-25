import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import MixedNumbersCalc from "@/components/maths/MixedNumbersCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: improper fractions to mixed numbers and
// back. Built by the daily page task (Dec 2026); not yet read by Ryan, so
// it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice
// answer and converter test case was recomputed by script before publishing.

const PATH = "/maths/improper-fractions-and-mixed-numbers";
const TITLE = "Improper Fractions to Mixed Numbers (and Back): Steps and Converter | Tuterly";
const DESCRIPTION =
  "How to change an improper fraction to a mixed number and a mixed number to an improper fraction, with negatives, simplifying, worked examples and a converter.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you change an improper fraction to a mixed number?", a: "Divide the numerator by the denominator. The answer is the whole number, and the remainder goes over the original denominator. For 23/4: 23 ÷ 4 = 5 remainder 3, so 23/4 = 5¾." },
  { q: "How do you change a mixed number to an improper fraction?", a: "Multiply the whole number by the denominator, add the numerator, and put the result over the same denominator. For 4⅔: 4 × 3 + 2 = 14, so 4⅔ = 14/3." },
  { q: "What is the difference between a proper and an improper fraction?", a: "In a proper fraction the numerator is smaller than the denominator, so it is less than 1, like 3/8. In an improper fraction the numerator is equal to or bigger than the denominator, so it is 1 or more, like 11/8 or 8/8." },
  { q: "Is an improper fraction wrong?", a: "No. An improper fraction is a perfectly good way to write a number, and it is usually the easier form for multiplying, dividing and algebra. Mixed numbers are easier to picture and compare, so questions about lengths, recipes and times often ask for the answer as a mixed number. Give whichever form the question asks for." },
  { q: "How do I convert a negative mixed number?", a: "Convert it as if it were positive, then put the negative sign in front. −2⅗ means −(2 + ⅗), so it equals −13/5. Don't work out −2 × 5 + 3, which gives −7 and the wrong answer." },
  { q: "What year level learns mixed numbers and improper fractions?", a: "Mixed numbers and improper fractions start in upper primary school. In the Victorian Curriculum 2.0, Year 7 students represent mixed numbers on a number line (VC2M7N03) and use them in all four operations with fractions (VC2M7N06). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Write $\dfrac{19}{4}$ as a mixed number.`, a: R`$19 \div 4 = 4$ remainder $3$, so $\dfrac{19}{4} = 4\tfrac{3}{4}$` },
  { q: R`Write $\dfrac{50}{7}$ as a mixed number.`, a: R`$50 \div 7 = 7$ remainder $1$, so $\dfrac{50}{7} = 7\tfrac{1}{7}$` },
  { q: R`Write $\dfrac{42}{8}$ as a mixed number in simplest form.`, a: R`$42 \div 8 = 5$ remainder $2$, so $5\tfrac{2}{8} = 5\tfrac{1}{4}$` },
  { q: R`Write $6\tfrac{2}{3}$ as an improper fraction.`, a: R`$6 \times 3 + 2 = 20$, so $6\tfrac{2}{3} = \dfrac{20}{3}$` },
  { q: R`Write $9\tfrac{5}{12}$ as an improper fraction.`, a: R`$9 \times 12 + 5 = 113$, so $9\tfrac{5}{12} = \dfrac{113}{12}$` },
  { q: R`Write $-3\tfrac{4}{9}$ as an improper fraction.`, a: R`Convert $3\tfrac{4}{9}$: $3 \times 9 + 4 = 31$. Put the sign back: $-\dfrac{31}{9}$` },
  { q: R`Which is bigger, $\dfrac{29}{6}$ or $4\tfrac{7}{8}$?`, a: R`$\dfrac{29}{6} = 4\tfrac{5}{6}$. Compare $\tfrac{5}{6} = \tfrac{20}{24}$ with $\tfrac{7}{8} = \tfrac{21}{24}$, so $4\tfrac{7}{8}$ is bigger.` },
  { q: R`Between which two whole numbers does $\dfrac{-17}{5}$ lie on a number line?`, a: R`$\dfrac{17}{5} = 3\tfrac{2}{5}$, so $-\dfrac{17}{5} = -3\tfrac{2}{5}$, which lies between $-4$ and $-3$.` },
  { q: R`Work out $1\tfrac{3}{4} \times 2\tfrac{2}{7}$. Give your answer as a whole number.`, a: R`$\dfrac{7}{4} \times \dfrac{16}{7} = \dfrac{112}{28} = 4$` },
  { q: R`A recipe needs $\dfrac{11}{3}$ cups of flour. How many full cups is that, and what fraction of a cup is left over?`, a: R`$11 \div 3 = 3$ remainder $2$: $3$ full cups and $\tfrac{2}{3}$ of a cup ($3\tfrac{2}{3}$ cups).` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Improper fractions and mixed numbers", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Improper fractions and mixed numbers"
      lead="Nine quarters of a pizza is the same amount as two whole pizzas and one quarter. Written as fractions, 9/4 = 2¼. The first is an improper fraction and the second is a mixed number. Here’s how to change one into the other in both directions, how to handle simplifying and negative numbers, when to use each form, and a converter that shows every step."
      quickAnswer="Improper fraction to mixed number: divide the top by the bottom. The answer is the whole number and the remainder goes over the same denominator, so 17/5 = 3⅖ because 17 ÷ 5 = 3 remainder 2. Mixed number to improper fraction: multiply the whole number by the denominator and add the numerator, so 3⅖ = (3 × 5 + 2)/5 = 17/5."
      toc={[
        ["what", "What they are"],
        ["to-mixed", "Improper to mixed"],
        ["to-improper", "Mixed to improper"],
        ["calculator", "Converter"],
        ["negative", "Negative mixed numbers"],
        ["comparing", "Comparing and the number line"],
        ["when", "Which form to use"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a fractions question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_mixed_numbers"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Improper fractions and mixed numbers: common questions"
      links={[
        { href: "/worksheets/year-7-fraction-operations", label: "Year 7 fraction operations worksheets" },
        { href: "/worksheets/year-7-fractions-on-a-number-line", label: "Year 7 fractions on a number line worksheets" },
        { href: "/maths-tests/year-7/fractions-and-percentages", label: "Year 7 fractions and percentages topic test" },
        { href: "/maths/simplifying-fractions", label: "How to simplify fractions" },
        { href: "/maths/fractions-to-decimals", label: "Fractions to decimals and percentages" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a fractions question wrong in homework?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What improper fractions and mixed numbers are</h2>
          <MathMd md={R`- A **proper fraction** has a numerator (top) smaller than its denominator (bottom), so it is less than $1$: $\dfrac{3}{8}$.
- An **improper fraction** has a numerator equal to or bigger than its denominator, so it is $1$ or more: $\dfrac{11}{8}$.
- A **mixed number** is a whole number and a proper fraction written together: $1\tfrac{3}{8}$, which means $1 + \tfrac{3}{8}$.

$\dfrac{11}{8}$ and $1\tfrac{3}{8}$ are the same amount: eleven eighths is one whole (eight eighths) and three eighths more.`} />
        </div>
      </section>

      <section id="to-mixed" className="tb-section" aria-labelledby="h-to-mixed">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-to-mixed" className="tb-h2 pg-h2">How to change an improper fraction to a mixed number</h2>
          <MathMd md={R`1. **Divide** the numerator by the denominator.
2. The **quotient** (how many times it goes in) is the whole number.
3. The **remainder** goes over the original denominator.
4. **Simplify** the fraction part if you can.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1</p>
            <MathMd md={R`Write $\dfrac{23}{4}$ as a mixed number.

1. $23 \div 4 = 5$ remainder $3$, because $5 \times 4 = 20$ and $23 - 20 = 3$.
2. The whole number is $5$, and $3$ quarters are left over.

$$\frac{23}{4} = 5\tfrac{3}{4}$$

Check: $5 \times 4 + 3 = 23$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: simplifying the fraction part</p>
            <MathMd md={R`Write $\dfrac{38}{10}$ as a mixed number in simplest form.

1. $38 \div 10 = 3$ remainder $8$, so $\dfrac{38}{10} = 3\tfrac{8}{10}$.
2. The HCF of $8$ and $10$ is $2$: $\tfrac{8}{10} = \tfrac{4}{5}$.

$$\frac{38}{10} = 3\tfrac{4}{5}$$

You could simplify first instead: $\dfrac{38}{10} = \dfrac{19}{5}$, and $19 \div 5 = 3$ remainder $4$. Same answer.`} />
          </div>
          <MathMd md={R`If there is no remainder, the fraction is a whole number: $\dfrac{24}{6} = 4$.`} />
        </div>
      </section>

      <section id="to-improper" className="tb-section" aria-labelledby="h-to-improper">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-to-improper" className="tb-h2 pg-h2">How to change a mixed number to an improper fraction</h2>
          <MathMd md={R`1. **Multiply** the whole number by the denominator. This counts the parts in the wholes.
2. **Add** the numerator.
3. Write the total over the **same denominator**.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3</p>
            <MathMd md={R`Write $4\tfrac{2}{3}$ as an improper fraction.

1. Each whole is $3$ thirds, so $4$ wholes is $4 \times 3 = 12$ thirds.
2. Add the $2$ thirds: $12 + 2 = 14$ thirds.

$$4\tfrac{2}{3} = \frac{14}{3}$$

Check: $14 \div 3 = 4$ remainder $2$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: a bigger denominator</p>
            <MathMd md={R`A rope is $7\tfrac{5}{12}$ m long. Write the length as an improper fraction.

$$7\tfrac{5}{12} = \frac{7 \times 12 + 5}{12} = \frac{84 + 5}{12} = \frac{89}{12}\ \text{m}$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Improper fraction and mixed number converter</h2>
          <p className="pg-intro">Choose the direction, type the numbers and you’ll get the answer in simplest form, with the division or the multiply-and-add shown and a check at the end.</p>
          <MixedNumbersCalc placement="concept_mixed_numbers_calc" />
        </div>
      </section>

      <section id="negative" className="tb-section" aria-labelledby="h-negative">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-negative" className="tb-h2 pg-h2">Negative mixed numbers</h2>
          <MathMd md={R`The negative sign belongs to the **whole** mixed number: $-2\tfrac{3}{5}$ means $-\left(2 + \tfrac{3}{5}\right)$, not $-2 + \tfrac{3}{5}$. So convert the positive version first and put the sign back at the end.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`Write $-2\tfrac{3}{5}$ as an improper fraction, and write $-\dfrac{29}{8}$ as a mixed number.

- $2\tfrac{3}{5} = \dfrac{2 \times 5 + 3}{5} = \dfrac{13}{5}$, so $-2\tfrac{3}{5} = -\dfrac{13}{5}$.
- $29 \div 8 = 3$ remainder $5$, so $\dfrac{29}{8} = 3\tfrac{5}{8}$ and $-\dfrac{29}{8} = -3\tfrac{5}{8}$.`} />
          </div>
        </div>
      </section>

      <section id="comparing" className="tb-section" aria-labelledby="h-comparing">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-comparing" className="tb-h2 pg-h2">Comparing and placing them on a number line</h2>
          <MathMd md={R`The whole-number part of a mixed number tells you straight away which two whole numbers it sits between. That makes mixed numbers the easier form for ordering and for number lines.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6: putting fractions in order</p>
            <MathMd md={R`Order from smallest to largest: $\dfrac{13}{4}$, $\ 2\tfrac{5}{6}$, $\ \dfrac{10}{3}$.

1. Change the improper fractions to mixed numbers: $\dfrac{13}{4} = 3\tfrac{1}{4}$ and $\dfrac{10}{3} = 3\tfrac{1}{3}$.
2. $2\tfrac{5}{6}$ is between $2$ and $3$, so it is the smallest.
3. The other two both start with $3$. Compare $\tfrac{1}{4}$ and $\tfrac{1}{3}$: a third is bigger than a quarter.

Smallest to largest: $2\tfrac{5}{6},\ \dfrac{13}{4},\ \dfrac{10}{3}$.`} />
          </div>
        </div>
      </section>

      <section id="when" className="tb-section" aria-labelledby="h-when">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-when" className="tb-h2 pg-h2">Which form should you use?</h2>
          <MathMd md={R`- **Multiplying and dividing:** change mixed numbers to improper fractions first. $1\tfrac{1}{2} \times 2\tfrac{2}{3} = \dfrac{3}{2} \times \dfrac{8}{3} = \dfrac{24}{6} = 4$. Multiplying the parts separately ($1 \times 2$ and $\tfrac{1}{2} \times \tfrac{2}{3}$) gives $2\tfrac{1}{3}$, which is wrong.
- **Algebra and formulas:** improper fractions are tidier. Write $x = \dfrac{7}{2}$ rather than $x = 3\tfrac{1}{2}$, which can be misread as $3 \times \tfrac{1}{2}$.
- **Measurements, recipes and final answers:** mixed numbers are easier to picture. $2\tfrac{1}{4}$ cups says more than $\dfrac{9}{4}$ cups.
- **Adding and subtracting:** either works. Adding the whole numbers and the fractions separately is often quicker, as in $1\tfrac{1}{4} + 2\tfrac{1}{2} = 3\tfrac{3}{4}$. The [fraction operations worksheets](/worksheets/year-7-fraction-operations) practise both.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Putting the remainder over the wrong number.** $\dfrac{23}{4} = 5\tfrac{3}{4}$, not $5\tfrac{3}{5}$ or $5\tfrac{3}{23}$. The denominator stays the same.
- **Adding instead of multiplying.** $4\tfrac{2}{3}$ is not $\dfrac{4 + 2}{3} = \dfrac{6}{3}$. Multiply first: $4 \times 3 + 2 = 14$, so $\dfrac{14}{3}$.
- **Changing the denominator.** In $4\tfrac{2}{3} \to \dfrac{14}{3}$ the bottom stays $3$. Only the top changes.
- **Splitting the negative sign.** $-2\tfrac{3}{5}$ is $-\dfrac{13}{5}$, not $\dfrac{-10 + 3}{5} = -\dfrac{7}{5}$.
- **Leaving the fraction part unsimplified.** $3\tfrac{8}{10}$ is correct but not finished: write $3\tfrac{4}{5}$.
- **Multiplying mixed numbers part by part.** Convert to improper fractions first (see above).`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer, then check it with the converter.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Keep putting the remainder over the wrong number? Snap the question and fix that one step." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Mixed numbers by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-fractions-on-a-number-line", text: "Placing proper fractions, improper fractions and mixed numbers, including negatives, on a number line." },
              { slug: "year-7-fraction-operations", text: "Adding, subtracting, multiplying and dividing fractions and mixed numbers." },
              { slug: "year-7-fractions-decimals", text: "Equivalent fractions, decimals and percentages." },
              { slug: "year-8-integer-operations", text: "The 4 operations with integers and rational numbers, including negative fractions." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
