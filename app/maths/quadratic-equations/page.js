import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import QuadraticMethodsCalc from "@/components/maths/QuadraticMethodsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a solver: how to solve quadratic equations by
// factorising (null factor law), completing the square and the quadratic
// formula. Built by the daily page task (Dec 2026); not yet read by Ryan,
// so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example and practice
// answer was recomputed by script before publishing.

const PATH = "/maths/quadratic-equations";
const TITLE = "How to Solve Quadratic Equations: 3 Methods with Examples (Years 9 to 10A) | Tuterly";
const DESCRIPTION =
  "How to solve quadratic equations by factorising, completing the square and the quadratic formula, how to pick a method, and a free solver showing each step.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you solve a quadratic equation?", a: "Rearrange it so one side is 0, giving ax² + bx + c = 0. Then factorise and use the null factor law, complete the square, or use the quadratic formula x = (−b ± √(b² − 4ac)) ÷ 2a. For x² − 5x + 6 = 0, factorising gives (x − 2)(x − 3) = 0, so x = 2 or x = 3." },
  { q: "Which method should I use to solve a quadratic?", a: "Try factorising first: it is the quickest when it works. If you can’t find the factors in about 30 seconds, work out the discriminant b² − 4ac. If it is not a perfect square the quadratic won’t factorise with whole numbers, so use the quadratic formula. Complete the square when the question asks for it, or when the x² coefficient is 1 and b is even." },
  { q: "What is the null factor law?", a: "If two things multiply to give 0, at least one of them must be 0. So if (x + 4)(x − 3) = 0, then x + 4 = 0 or x − 3 = 0, which gives x = −4 or x = 3. It only works when one side of the equation is 0." },
  { q: "Why does a quadratic equation have two answers?", a: "Because two different numbers can give the same square. In x² = 49, both 7 and −7 work. On a graph, the solutions are where the parabola crosses the x-axis, and a parabola can cross it twice, touch it once or miss it completely." },
  { q: "How do you know how many solutions a quadratic has?", a: "Work out the discriminant Δ = b² − 4ac. If Δ > 0 there are two solutions, if Δ = 0 there is one (a repeated root), and if Δ < 0 there are no real solutions. For x² − 4x + 7 = 0, Δ = 16 − 28 = −12, so there are none." },
  { q: "Can I divide both sides of a quadratic by x?", a: "No. Dividing by x throws away the solution x = 0. In 3x² = 12x, dividing by x gives x = 4 only. Instead move everything to one side, 3x² − 12x = 0, and factorise: 3x(x − 4) = 0, so x = 0 or x = 4." },
];

const PRACTICE = [
  { q: R`Solve $x^2 - 7x + 10 = 0$.`, a: R`Two numbers that multiply to $10$ and add to $-7$ are $-2$ and $-5$. $(x - 2)(x - 5) = 0$, so $x = 2$ or $x = 5$.` },
  { q: R`Solve $x^2 - 81 = 0$.`, a: R`$x^2 = 81$, so $x = \pm 9$ (that is, $x = 9$ or $x = -9$). Factorising as $(x + 9)(x - 9) = 0$ gives the same answers.` },
  { q: R`Solve $5x^2 + 20x = 0$.`, a: R`Take out $5x$: $5x(x + 4) = 0$, so $x = 0$ or $x = -4$.` },
  { q: R`Solve $(x + 1)^2 = 16$.`, a: R`$x + 1 = \pm 4$, so $x = -1 + 4 = 3$ or $x = -1 - 4 = -5$.` },
  { q: R`Solve $3x^2 - 10x - 8 = 0$ by factorising.`, a: R`$ac = -24$, and $-12 \times 2 = -24$, $-12 + 2 = -10$. $3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (3x + 2)(x - 4) = 0$, so $x = -\dfrac{2}{3}$ or $x = 4$.` },
  { q: R`Solve $x^2 + 8x + 3 = 0$ by completing the square. Give exact answers and answers to 2 decimal places.`, a: R`$x^2 + 8x = -3$. Add $\left(\dfrac{8}{2}\right)^2 = 16$: $(x + 4)^2 = 13$, so $x = -4 \pm \sqrt{13}$, which is $x \approx -0.39$ or $x \approx -7.61$.` },
  { q: R`Solve $2x^2 - x - 5 = 0$ with the quadratic formula. Give exact answers and answers to 2 decimal places.`, a: R`$a = 2$, $b = -1$, $c = -5$. $\Delta = (-1)^2 - 4 \times 2 \times (-5) = 41$. $x = \dfrac{1 \pm \sqrt{41}}{4}$, so $x \approx 1.85$ or $x \approx -1.35$.` },
  { q: R`How many real solutions does $x^2 - 4x + 7 = 0$ have?`, a: R`$\Delta = (-4)^2 - 4 \times 1 \times 7 = 16 - 28 = -12$. The discriminant is negative, so there are no real solutions.` },
  { q: R`A ball is thrown upwards and its height after $t$ seconds is $h = 20t - 5t^2$ metres. When is the ball $15$ m above the ground?`, a: R`$20t - 5t^2 = 15$, so $5t^2 - 20t + 15 = 0$. Divide by $5$: $t^2 - 4t + 3 = 0$, $(t - 1)(t - 3) = 0$. The ball is at $15$ m at $t = 1$ s (going up) and $t = 3$ s (coming down).` },
  { q: R`Two consecutive whole numbers multiply to $132$. Find them.`, a: R`$n(n + 1) = 132$, so $n^2 + n - 132 = 0$ and $(n + 12)(n - 11) = 0$. $n = 11$ (or $n = -12$). The numbers are $11$ and $12$ (or $-12$ and $-11$ if negatives are allowed).` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Quadratic equations", path: PATH }]}
      eyebrow="Maths explained · Years 9 to 10A"
      h1="How to solve quadratic equations"
      lead="A quadratic equation has an x² term, which means it can have two answers, one answer or none at all. There are three main ways to solve one: factorising, completing the square and the quadratic formula. Here’s each method step by step, how to choose between them in a test, and a solver that shows the working for whichever method you pick."
      quickAnswer="To solve a quadratic equation: (1) rearrange it to ax² + bx + c = 0, (2) factorise and use the null factor law, or if it won’t factorise, use the quadratic formula x = (−b ± √(b² − 4ac)) ÷ 2a, (3) check each answer by substituting it back. For x² + x − 12 = 0: (x + 4)(x − 3) = 0, so x = −4 or x = 3."
      toc={[
        ["what", "What a quadratic equation is"],
        ["choose", "Which method to use"],
        ["factorise", "Method 1: factorising"],
        ["square", "Method 2: completing the square"],
        ["formula", "Method 3: the quadratic formula"],
        ["discriminant", "How many solutions?"],
        ["calculator", "Solver"],
        ["worded", "Worded problems"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a quadratic equation?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_quadratic_equations"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Quadratic equations: common questions"
      links={[
        { href: "/calculators/quadratic-formula", label: "Quadratic formula calculator" },
        { href: "/worksheets/year-10-quadratic-equations", label: "Year 10 quadratic equations worksheets" },
        { href: "/worksheets/year-10-quadratic-formula", label: "Year 10 quadratic formula worksheets" },
        { href: "/maths/factorising", label: "How to factorise" },
        { href: "/year-10-maths-test", label: "Year 10 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a quadratic?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What a quadratic equation is</h2>
          <MathMd md={R`A quadratic equation is one where the highest power of the pronumeral is $2$. Written in **standard form** it looks like
$$ax^2 + bx + c = 0, \qquad a \ne 0$$
For $3x^2 - 2x - 8 = 0$, $a = 3$, $b = -2$ and $c = -8$. If a term is missing, its coefficient is $0$: in $x^2 - 16 = 0$, $b = 0$.

Every method below starts the same way: **get everything on one side so the other side is $0$.** An equation like $x^2 = 5x - 6$ becomes $x^2 - 5x + 6 = 0$ before you do anything else.

The solutions are sometimes called **roots**. On a graph of $y = ax^2 + bx + c$ they are the $x$-intercepts, the points where the parabola crosses the $x$-axis.`} />
        </div>
      </section>

      <section id="choose" className="tb-section" aria-labelledby="h-choose">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-choose" className="tb-h2 pg-h2">Which method to use</h2>
          <div className="mx-table">
            <table>
              <thead>
                <tr><th>The equation looks like</th><th>Best method</th></tr>
              </thead>
              <tbody>
                <tr><td>No constant term, like 4x² − 10x = 0</td><td>Take out the common factor x</td></tr>
                <tr><td>No x term, like x² − 25 = 0 or (x − 2)² = 9</td><td>Square root both sides (remember ±)</td></tr>
                <tr><td>Factorises with whole numbers</td><td>Factorise, then null factor law</td></tr>
                <tr><td>Won’t factorise, or you can’t see it</td><td>Quadratic formula</td></tr>
                <tr><td>Question says “exact form” and b is even</td><td>Completing the square or the formula</td></tr>
              </tbody>
            </table>
          </div>
          <MathMd md={R`A quick test tells you whether factorising will work: if $b^2 - 4ac$ is a perfect square ($0, 1, 4, 9, 16, \ldots$) and $a$, $b$, $c$ are whole numbers, the quadratic factorises. If it isn’t, go straight to the formula.`} />
        </div>
      </section>

      <section id="factorise" className="tb-section" aria-labelledby="h-factorise">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-factorise" className="tb-h2 pg-h2">Method 1: factorising and the null factor law</h2>
          <MathMd md={R`The **null factor law** says that if $A \times B = 0$, then $A = 0$ or $B = 0$. So once the quadratic is written as two brackets multiplied together, each bracket gives one answer.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: a monic quadratic</p>
            <MathMd md={R`Solve $x^2 + x - 12 = 0$.

Find two numbers that multiply to $-12$ and add to $+1$: they are $4$ and $-3$.

$$(x + 4)(x - 3) = 0$$

$$x + 4 = 0 \quad\text{or}\quad x - 3 = 0$$

$$x = -4 \quad\text{or}\quad x = 3$$

Check $x = 3$: $9 + 3 - 12 = 0$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: a common factor (don’t divide by x)</p>
            <MathMd md={R`Solve $3x^2 = 12x$.

Move everything to one side, then take out the highest common factor, $3x$:

$$3x^2 - 12x = 0$$
$$3x(x - 4) = 0$$

$$3x = 0 \quad\text{or}\quad x - 4 = 0$$
$$x = 0 \quad\text{or}\quad x = 4$$

Dividing both sides by $x$ at the start would have given only $x = 4$ and lost $x = 0$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: a non-monic quadratic (Year 10A)</p>
            <MathMd md={R`Solve $2x^2 + 5x - 12 = 0$.

Multiply $a \times c = 2 \times (-12) = -24$. Find two numbers that multiply to $-24$ and add to $5$: they are $8$ and $-3$. Split the middle term and group in pairs:

$$2x^2 + 8x - 3x - 12 = 0$$
$$2x(x + 4) - 3(x + 4) = 0$$
$$(2x - 3)(x + 4) = 0$$

$$2x - 3 = 0 \quad\text{or}\quad x + 4 = 0$$
$$x = \tfrac{3}{2} \quad\text{or}\quad x = -4$$

Check $x = \tfrac{3}{2}$: $2 \times \tfrac{9}{4} + \tfrac{15}{2} - 12 = 4.5 + 7.5 - 12 = 0$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: no x term, so square root</p>
            <MathMd md={R`Solve $(x - 2)^2 = 9$.

The left side is already a square, so take the square root of both sides. Both $3$ and $-3$ square to $9$:

$$x - 2 = \pm 3$$
$$x = 2 + 3 = 5 \quad\text{or}\quad x = 2 - 3 = -1$$`} />
          </div>
        </div>
      </section>

      <section id="square" className="tb-section" aria-labelledby="h-square">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-square" className="tb-h2 pg-h2">Method 2: completing the square</h2>
          <MathMd md={R`Completing the square works on every quadratic, including ones that don’t factorise. The idea is to rewrite the left side as a perfect square, $(x + p)^2$, so you can square root both sides like worked example 4.

1. Make sure the $x^2$ coefficient is $1$ (divide every term by $a$ if it isn’t).
2. Move the constant to the right-hand side.
3. Halve the coefficient of $x$, square it, and add that to **both** sides.
4. Write the left side as a perfect square, square root both sides (with $\pm$) and solve.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`Solve $x^2 - 6x + 2 = 0$. Give exact answers, then answers to 2 decimal places.

$$x^2 - 6x = -2$$

Half of $-6$ is $-3$, and $(-3)^2 = 9$. Add $9$ to both sides:

$$x^2 - 6x + 9 = -2 + 9$$
$$(x - 3)^2 = 7$$
$$x - 3 = \pm\sqrt{7}$$
$$x = 3 \pm \sqrt{7}$$

So $x = 3 + \sqrt{7} \approx 5.65$ or $x = 3 - \sqrt{7} \approx 0.35$.`} />
          </div>
        </div>
      </section>

      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">Method 3: the quadratic formula</h2>
          <div className="mx-formula"><MathMd md={R`$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$`} /></div>
          <MathMd md={R`The quadratic formula is completing the square done once for every quadratic, so it always works. Write down $a$, $b$ and $c$ with their signs first, and put negative numbers in brackets when you substitute.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6</p>
            <MathMd md={R`Solve $2x^2 + 3x - 4 = 0$. Give exact answers, then answers to 2 decimal places.

$a = 2$, $b = 3$, $c = -4$. Work out the part under the square root first:

$$b^2 - 4ac = 3^2 - 4 \times 2 \times (-4) = 9 + 32 = 41$$

$$x = \frac{-3 \pm \sqrt{41}}{2 \times 2} = \frac{-3 \pm \sqrt{41}}{4}$$

So $x \approx 0.85$ or $x \approx -2.35$. Because $41$ is not a perfect square, this quadratic would never have factorised with whole numbers.`} />
          </div>
        </div>
      </section>

      <section id="discriminant" className="tb-section" aria-labelledby="h-discriminant">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-discriminant" className="tb-h2 pg-h2">How many solutions? The discriminant</h2>
          <MathMd md={R`The part under the square root, $\Delta = b^2 - 4ac$, is called the **discriminant**. It tells you how many solutions to expect before you solve anything:

- $\Delta > 0$: two solutions (the parabola crosses the $x$-axis twice).
- $\Delta = 0$: one solution, a repeated root (the parabola just touches the $x$-axis).
- $\Delta < 0$: no real solutions (the parabola misses the $x$-axis).

For $4x^2 - 12x + 9 = 0$: $\Delta = (-12)^2 - 4 \times 4 \times 9 = 144 - 144 = 0$, so there is one solution, $x = \frac{12}{8} = \frac{3}{2}$. It factorises as $(2x - 3)^2 = 0$.

For $x^2 + x + 3 = 0$: $\Delta = 1 - 12 = -11$, so there are no real solutions.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Quadratic equation solver (choose the method)</h2>
          <p className="pg-intro">Enter a, b and c, then pick a method to see the working for that method. It also tells you which method suits the equation. Use it to check homework after you’ve had a go yourself.</p>
          <QuadraticMethodsCalc placement="concept_quadratic_equations_calc" />
        </div>
      </section>

      <section id="worded" className="tb-section" aria-labelledby="h-worded">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-worded" className="tb-h2 pg-h2">Worded problems</h2>
          <MathMd md={R`In a worded problem, define a pronumeral, write the equation, solve it, then ask whether each answer makes sense. Lengths, times and numbers of people can’t be negative.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 7: a garden bed</p>
            <MathMd md={R`A rectangular garden bed is $3$ m longer than it is wide, and its area is $40$ m². Find its dimensions.

Let the width be $w$ m, so the length is $(w + 3)$ m.

$$w(w + 3) = 40$$
$$w^2 + 3w - 40 = 0$$
$$(w + 8)(w - 5) = 0$$
$$w = -8 \quad\text{or}\quad w = 5$$

A width can’t be negative, so reject $w = -8$. The bed is $5$ m wide and $8$ m long. Check: $5 \times 8 = 40$ ✓`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using the null factor law when the right side isn’t 0.** $(x - 1)(x + 2) = 4$ does **not** mean $x - 1 = 4$. Expand, rearrange to $x^2 + x - 6 = 0$, then factorise: $(x + 3)(x - 2) = 0$, so $x = -3$ or $x = 2$.
- **Dividing by x.** As in worked example 2, dividing by $x$ loses the answer $x = 0$. Take out $x$ as a common factor instead.
- **Forgetting the ±.** $x^2 = 81$ has two answers, $9$ and $-9$. The calculator’s $\sqrt{\ }$ button only gives the positive one.
- **Sign slips in the formula.** With $b = -6$, $-b$ is $+6$ and $b^2$ is $(-6)^2 = 36$, not $-36$. Brackets around negative numbers stop most of these.
- **Dividing only part of the top by 2a.** In $x = \dfrac{-3 \pm \sqrt{41}}{4}$ the whole numerator is divided by $4$, not just $\sqrt{41}$.
- **Getting the sign of the answer wrong from a bracket.** $(x + 4) = 0$ gives $x = -4$, not $x = 4$. Substituting your answer back catches this in seconds.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Rearrange to equal 0, decide on a method, then solve. Open the answer to check.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Keep losing the second answer? Study the mistake, not just the answer." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Quadratic equations by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-quadratics", text: "Graphing parabolas and using the null factor law on monic quadratics with whole-number answers." },
              { slug: "year-10-quadratic-equations", text: "Solving simple quadratic equations with a range of strategies, including the null factor law." },
              { slug: "year-10-quadratic-formula", text: "The quadratic formula, exact surd answers and the discriminant." },
              { slug: "year-10a-non-monic-quadratics", text: "Factorising non-monic quadratics like 2x² + 5x − 12 and solving a wide range of quadratic equations." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
