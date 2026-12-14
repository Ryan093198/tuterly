import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import RootsCalc from "@/components/maths/RootsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: square roots and cube roots, perfect squares
// and cubes, and estimating roots between whole numbers. Built by the daily
// page task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and checker case was
// recomputed by script before publishing.

const PATH = "/maths/square-roots-and-cube-roots";
const TITLE = "Square Roots and Cube Roots: Perfect Squares, Estimating, Checker | Tuterly";
const DESCRIPTION =
  "How to find square roots and cube roots: perfect squares and cubes, roots of negatives and decimals, estimating between whole numbers. Free checker.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const N = Array.from({ length: 15 }, (_, i) => i + 1);

const FAQS = [
  { q: "What is the difference between a square root and a cube root?", a: "The square root of a number is the number that multiplies by itself to give it: √36 = 6 because 6 × 6 = 36. The cube root is the number that multiplies by itself three times to give it: ∛64 = 4 because 4 × 4 × 4 = 64. Squaring and taking the square root undo each other, and so do cubing and taking the cube root." },
  { q: "How do you find a square root without a calculator?", a: "If the number is a perfect square you may know it from the times tables, like √81 = 9. For bigger numbers, write the number as a product of prime factors and halve every power: 1296 = 2⁴ × 3⁴, so √1296 = 2² × 3² = 36. If the number isn't a perfect square, find the perfect squares either side of it to estimate the root." },
  { q: "How do you estimate a square root?", a: "Find the two perfect squares the number sits between. 40 is between 36 and 49, so √40 is between 6 and 7. To see which end it is closer to, square the halfway value: 6.5² = 42.25. 40 is less than 42.25, so √40 is closer to 6. A calculator gives √40 ≈ 6.32." },
  { q: "Can you find the square root of a negative number?", a: "Not with real numbers. A positive number times itself is positive, and a negative number times itself is also positive, so no real number squares to give a negative. Cube roots of negatives are fine: ∛(−27) = −3, because (−3) × (−3) × (−3) = −27." },
  { q: "Is the square root of 25 equal to 5 or ±5?", a: "The square root sign √ means the positive root, so √25 = 5. The equation x² = 25 has two solutions, x = 5 and x = −5, because both square to give 25. That is why you write ± when you take the square root of both sides of an equation." },
  { q: "Why is the square root of 0.9 not 0.3?", a: "Because 0.3 × 0.3 = 0.09, not 0.9. A square root has half as many decimal places as a perfect square decimal, so √0.09 = 0.3 and √0.0009 = 0.03. The number 0.9 is not a perfect square decimal at all; √0.9 ≈ 0.95." },
  { q: "What year level learns square roots and cube roots?", a: "In the Victorian Curriculum 2.0, the link between perfect squares and square roots is Year 7 number content (VC2M7N01). In Year 8, students meet square roots of numbers that aren't perfect squares as irrational numbers (VC2M8N01), which leads on to surds in Years 9 and 10. Cube roots usually appear alongside these or with index notation, depending on the school, so check your course." },
];

const PRACTICE = [
  { q: R`Find $\sqrt{196}$.`, a: R`$14$, because $14 \times 14 = 196$` },
  { q: R`Find $\sqrt[3]{343}$.`, a: R`$7$, because $7 \times 7 \times 7 = 343$` },
  { q: R`Find $\sqrt[3]{-64}$.`, a: R`$-4$, because $(-4) \times (-4) \times (-4) = -64$` },
  { q: R`Find $\sqrt{0.36}$.`, a: R`$0.6$, because $0.6 \times 0.6 = 0.36$` },
  { q: R`Find $\sqrt{\dfrac{25}{81}}$.`, a: R`$\dfrac{5}{9}$, because $\sqrt{25} = 5$ and $\sqrt{81} = 9$` },
  { q: R`Between which two whole numbers is $\sqrt{90}$? Which one is it closer to?`, a: R`$81 < 90 < 100$, so between $9$ and $10$. $9.5^2 = 90.25$, so it is closer to $9$ ($\sqrt{90} \approx 9.49$).` },
  { q: R`Between which two whole numbers is $\sqrt[3]{50}$? Which one is it closer to?`, a: R`$27 < 50 < 64$, so between $3$ and $4$. $3.5^3 = 42.875$, so it is closer to $4$ ($\sqrt[3]{50} \approx 3.68$).` },
  { q: R`Use prime factors to find $\sqrt{576}$.`, a: R`$576 = 2^6 \times 3^2$, so $\sqrt{576} = 2^3 \times 3 = 24$` },
  { q: R`Evaluate $\sqrt{9 + 16}$.`, a: R`$\sqrt{25} = 5$ (add first: it is not $3 + 4 = 7$)` },
  { q: R`A cube-shaped storage box has a volume of $3375$ cm³. How long is each edge?`, a: R`$\sqrt[3]{3375} = 15$ cm` },
  { q: R`A square vegetable patch has an area of $289$ m². How much fencing goes around it?`, a: R`Side $= \sqrt{289} = 17$ m, so the fencing is $4 \times 17 = 68$ m` },
  { q: R`Write $\sqrt{50}$, $7.2$ and $\sqrt[3]{343}$ in order from smallest to largest.`, a: R`$\sqrt[3]{343} = 7$ and $\sqrt{50} \approx 7.07$, so $\sqrt[3]{343}$, $\sqrt{50}$, $7.2$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Square roots and cube roots", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 9"
      h1="Square roots and cube roots"
      lead="Squaring a number and taking its square root undo each other, and so do cubing and taking the cube root. Once you know the perfect squares and cubes, you can find exact roots in your head, use prime factors for bigger numbers, and say which two whole numbers any other root sits between. Below: the perfect squares and cubes, worked examples, roots of negatives, decimals and fractions, and a checker that shows each step."
      quickAnswer="The square root of a number is the number that multiplies by itself to give it: √49 = 7 because 7 × 7 = 49. The cube root is the number that multiplies by itself three times to give it: ∛125 = 5 because 5 × 5 × 5 = 125. If the number isn't a perfect square or cube, its root lies between two whole numbers: √50 is between 7 and 8, because 49 < 50 < 64."
      toc={[
        ["meaning", "What the symbols mean"],
        ["table", "Perfect squares and cubes"],
        ["examples", "Worked examples"],
        ["estimate", "Estimating a root"],
        ["checker", "Checker"],
        ["primes", "Using prime factors"],
        ["decimals", "Decimals and fractions"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a square root question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_square_roots_cube_roots"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Square roots and cube roots: common questions"
      links={[
        { href: "/worksheets/year-7-square-roots", label: "Year 7 squares and square roots worksheets" },
        { href: "/worksheets/year-8-irrational-numbers", label: "Year 8 irrational numbers worksheets" },
        { href: "/maths/prime-factorisation", label: "Prime factorisation" },
        { href: "/maths/surds", label: "Surds" },
        { href: "/year-7-maths-test", label: "Year 7 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Mixing up squares and roots?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="meaning" className="tb-section" aria-labelledby="h-meaning">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-meaning" className="tb-h2 pg-h2">What the symbols mean</h2>
          <MathMd md={R`**Squaring** multiplies a number by itself: $6^2 = 6 \times 6 = 36$. The **square root** goes back the other way:`} />
          <div className="mx-formula"><MathMd md={R`$$\sqrt{36} = 6 \quad \text{because} \quad 6 \times 6 = 36$$`} /></div>
          <MathMd md={R`**Cubing** multiplies a number by itself three times: $4^3 = 4 \times 4 \times 4 = 64$. The **cube root** undoes it, and has a small $3$ in the tick of the root sign:`} />
          <div className="mx-formula"><MathMd md={R`$$\sqrt[3]{64} = 4 \quad \text{because} \quad 4 \times 4 \times 4 = 64$$`} /></div>
          <MathMd md={R`- A number like $36$ that is a whole number squared is a **perfect square**. A number like $64$ that is a whole number cubed is a **perfect cube**. ($64$ happens to be both: $8^2$ and $4^3$.)
- The sign $\sqrt{\;}$ on its own always means the **positive** square root, so $\sqrt{36} = 6$, not $-6$.
- The name comes from shapes: a square with area $36$ cm² has sides of $\sqrt{36} = 6$ cm, and a cube with volume $64$ cm³ has edges of $\sqrt[3]{64} = 4$ cm.`} />
        </div>
      </section>

      <section id="table" className="tb-section" aria-labelledby="h-table">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-table" className="tb-h2 pg-h2">Perfect squares and perfect cubes</h2>
          <p className="pg-intro">Knowing these by heart makes every root question faster. Read the table backwards to find a root: 169 is in the squares column next to 13, so √169 = 13.</p>
          <div className="mx-table mx-table--tight">
            <table>
              <thead>
                <tr><th>Number</th><th>Square</th><th>Cube</th></tr>
              </thead>
              <tbody>
                {N.map((n) => (
                  <tr key={n}><td>{n}</td><td>{n}² = {n * n}</td><td>{n}³ = {(n * n * n).toLocaleString("en-AU")}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: exact roots</p>
            <MathMd md={R`Find $\sqrt{169}$ and $\sqrt[3]{216}$.

For $\sqrt{169}$, look for a number that squares to $169$. Since $13 \times 13 = 169$,
$$\sqrt{169} = 13$$

For $\sqrt[3]{216}$, look for a number that cubes to $216$. Since $6 \times 6 \times 6 = 36 \times 6 = 216$,
$$\sqrt[3]{216} = 6$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: negative numbers</p>
            <MathMd md={R`Find $\sqrt[3]{-27}$. What about $\sqrt{-27}$?

Three negatives multiplied together give a negative:
$$(-3) \times (-3) = 9$$
$$9 \times (-3) = -27$$
So $\sqrt[3]{-27} = -3$.

There is no real $\sqrt{-27}$. Any number times itself is positive (or $0$), so nothing squares to give $-27$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: a word problem</p>
            <MathMd md={R`A square courtyard is paved with $324$ tiles, each $1$ m by $1$ m. How long is each side of the courtyard, and what is its perimeter?

The area is $324$ m², so each side is
$$\sqrt{324} = 18 \text{ m} \quad (18 \times 18 = 324)$$

Perimeter:
$$4 \times 18 = 72 \text{ m}$$`} />
          </div>
        </div>
      </section>

      <section id="estimate" className="tb-section" aria-labelledby="h-estimate">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-estimate" className="tb-h2 pg-h2">Estimating a root between two whole numbers</h2>
          <MathMd md={R`When a number isn't a perfect square, its square root isn't a whole number. You can still say which two whole numbers it lies between:

1. Find the perfect squares just below and just above the number.
2. Their square roots are the two whole numbers either side.
3. To see which one it is closer to, square the halfway value and compare.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a square root</p>
            <MathMd md={R`Between which two whole numbers is $\sqrt{40}$? Which is it closer to?

$40$ is between the perfect squares $36$ and $49$:
$$36 < 40 < 49$$
$$6 < \sqrt{40} < 7$$

Halfway is $6.5$, and $6.5^2 = 42.25$. Since $40 < 42.25$, $\sqrt{40}$ is less than $6.5$, so it is closer to $6$.

A calculator confirms $\sqrt{40} \approx 6.32$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a cube root</p>
            <MathMd md={R`Between which two whole numbers is $\sqrt[3]{30}$?

$30$ is between the perfect cubes $3^3 = 27$ and $4^3 = 64$:
$$27 < 30 < 64$$
$$3 < \sqrt[3]{30} < 4$$

$3.5^3 = 42.875$ and $30$ is well below that, so $\sqrt[3]{30}$ is much closer to $3$. A calculator gives $\sqrt[3]{30} \approx 3.11$.`} />
          </div>
          <MathMd md={R`Roots like $\sqrt{40}$ and $\sqrt[3]{30}$ are **irrational**: their decimals go on forever without repeating, so any decimal you write is an approximation.`} />
        </div>
      </section>

      <section id="checker" className="tb-section" aria-labelledby="h-checker">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-checker" className="tb-h2 pg-h2">Square root and cube root checker (with working)</h2>
          <p className="pg-intro">Type any number to see whether it is a perfect square or cube. You get the exact root if there is one, or the two whole numbers the root sits between and an estimate if there isn't.</p>
          <RootsCalc placement="concept_square_roots_cube_roots_calc" />
        </div>
      </section>

      <section id="primes" className="tb-section" aria-labelledby="h-primes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-primes" className="tb-h2 pg-h2">Bigger numbers: using prime factors</h2>
          <MathMd md={R`For a number too big to recognise, write it as a product of prime factors in index form.

- It is a **perfect square** when every power is even. Halve each power to get the square root.
- It is a **perfect cube** when every power is a multiple of $3$. Divide each power by $3$ to get the cube root.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Find $\sqrt{1296}$ and $\sqrt[3]{2744}$ without a calculator.

$1296 = 2^4 \times 3^4$. Both powers are even, so
$$\sqrt{1296} = 2^2 \times 3^2 = 4 \times 9 = 36$$

$2744 = 2^3 \times 7^3$. Both powers are multiples of $3$, so
$$\sqrt[3]{2744} = 2 \times 7 = 14$$`} />
          </div>
          <MathMd md={R`This also tells you when a number is **not** a perfect square. $72 = 2^3 \times 3^2$, and the power of $2$ is odd, so $\sqrt{72}$ is not a whole number. The [prime factorisation page](/maths/prime-factorisation) shows how to find the factors with a factor tree.`} />
        </div>
      </section>

      <section id="decimals" className="tb-section" aria-labelledby="h-decimals">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-decimals" className="tb-h2 pg-h2">Roots of decimals and fractions</h2>
          <MathMd md={R`**Fractions:** take the root of the top and the bottom separately.
$$\sqrt{\frac{49}{100}} = \frac{\sqrt{49}}{\sqrt{100}} = \frac{7}{10}$$

**Decimals:** a square root has **half** as many decimal places, and a cube root has a **third** as many.
$$\sqrt{0.64} = 0.8 \quad (0.8 \times 0.8 = 0.64)$$
$$\sqrt[3]{0.027} = 0.3 \quad (0.3 \times 0.3 \times 0.3 = 0.027)$$

If the number of decimal places doesn't split evenly, the decimal isn't a perfect square (or cube). $0.4$ has one decimal place, so $\sqrt{0.4}$ is not a tidy decimal: it is about $0.63$, and it is certainly not $0.2$, because $0.2^2 = 0.04$.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Halving instead of square rooting.** $\sqrt{16} = 4$, not $8$. Check by squaring: $8^2 = 64$.
- **Dividing by 3 for a cube root.** $\sqrt[3]{27} = 3$, not $9$. Check: $9^3 = 729$.
- **Confusing $x^2$ with $2x$.** $5^2 = 5 \times 5 = 25$, not $5 \times 2 = 10$.
- **Splitting a root across a plus sign.** $\sqrt{9 + 16} = \sqrt{25} = 5$, not $\sqrt{9} + \sqrt{16} = 7$. Work out what is under the root sign first.
- **Getting the decimal places wrong.** $\sqrt{0.9}$ is not $0.3$, because $0.3^2 = 0.09$. Count decimal places: the square has twice as many as the root.
- **Writing ± in front of the root sign.** $\sqrt{25} = 5$. The $\pm$ only appears when you solve an equation like $x^2 = 25$, which has two answers, $5$ and $-5$.
- **Saying a negative has no cube root.** $\sqrt[3]{-8} = -2$. It is only square roots of negatives that don't exist (as real numbers).`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one without a calculator first, then open the answer. Use a calculator only to check estimates.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a square root question wrong? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Squares, roots and surds by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-square-roots", text: "Perfect squares, square roots of perfect squares and the link between them." },
              { slug: "year-7-prime-factors", text: "Prime factors in index notation, the quick way to find roots of bigger numbers." },
              { slug: "year-8-irrational-numbers", text: "Square roots that aren't whole numbers, estimating them and placing them on a number line." },
              { slug: "year-9-surds", text: "Simplifying surds like √72 = 6√2, using the largest perfect square factor." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
