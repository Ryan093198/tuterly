import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import PolyDivisionCalc from "@/components/maths/PolyDivisionCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: dividing a polynomial by a linear factor
// using long division, missing terms, non-monic divisors, the remainder and
// factor theorems, finding an unknown coefficient and synthetic division.
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator case was recomputed by script (sympy) before publishing.

const PATH = "/maths/polynomial-long-division";
const TITLE = "Polynomial Long Division: Steps, Remainder Theorem, Calculator | Tuterly";
const DESCRIPTION =
  "How to divide a polynomial by x − a or 2x + 3 with long division, then check with the remainder and factor theorems. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you do polynomial long division?", a: "Write both polynomials in descending powers, with 0 for any missing power. Then repeat four steps: divide the leading term of what's left by the leading term of the divisor, multiply the whole divisor by that answer, subtract, and bring down the next term. Stop when what's left has a lower degree than the divisor. That last value is the remainder." },
  { q: "What is the remainder theorem?", a: "When a polynomial P(x) is divided by x − a, the remainder is P(a). So to find the remainder when x³ − 4x² + 2x + 7 is divided by x − 3, substitute x = 3 and get 27 − 36 + 6 + 7 = 4, without doing the division at all. For a divisor like 2x − 1, use the value that makes it zero, x = 1/2." },
  { q: "What is the factor theorem?", a: "If P(a) = 0, then x − a is a factor of P(x), and if x − a is a factor, then P(a) = 0. It is the remainder theorem with a remainder of zero. It is how you find a first factor of a cubic: try small values such as ±1, ±2 and ±3 that divide the constant term until one gives zero." },
  { q: "Why do you put 0x² in for a missing term?", a: "Each column of the working holds one power of x. If the dividend is 2x³ − 7x + 4, there is no x² term, and without a 0x² placeholder the x terms end up subtracted from the x² column. Writing 2x³ + 0x² − 7x + 4 keeps the columns lined up." },
  { q: "How do you write the answer to a polynomial division?", a: "Give the quotient and the remainder, or write P(x) = (divisor)(quotient) + remainder. For example, 2x³ − 7x + 4 = (x + 3)(2x² − 6x + 11) − 29. You can also write the result as 2x² − 6x + 11 − 29/(x + 3)." },
  { q: "Is synthetic division the same as long division?", a: "It gives the same quotient and remainder for a divisor of the form x − a, using only the coefficients. It is quicker, but long division shows why it works and also handles divisors like 2x + 3 directly, which is why most Australian textbooks teach long division first." },
  { q: "What year level learns polynomial division?", a: "In the Victorian Curriculum 2.0 it is Year 10A content (VC2M10AA01): investigate the concept of a polynomial and apply the factor and remainder theorems to solve problems. It leads straight into sketching cubics and quartics, and into VCE Mathematical Methods. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Divide $x^2 + 7x + 12$ by $x + 3$.`, a: R`Quotient **$x + 4$**, remainder **$0$**, so $x^2 + 7x + 12 = (x + 3)(x + 4)$` },
  { q: R`Divide $x^2 - 5x + 9$ by $x - 2$.`, a: R`Quotient **$x - 3$**, remainder **$3$**. Check: $P(2) = 4 - 10 + 9 = 3$` },
  { q: R`Divide $x^3 - 6x^2 + 11x - 6$ by $x - 1$.`, a: R`Quotient **$x^2 - 5x + 6$**, remainder **$0$**` },
  { q: R`Divide $2x^3 + 3x^2 - x + 5$ by $x + 2$.`, a: R`Quotient **$2x^2 - x + 1$**, remainder **$3$**. Check: $P(-2) = -16 + 12 + 2 + 5 = 3$` },
  { q: R`Divide $x^3 - 8$ by $x - 2$. (Two powers are missing.)`, a: R`Write it as $x^3 + 0x^2 + 0x - 8$. Quotient **$x^2 + 2x + 4$**, remainder **$0$**` },
  { q: R`Divide $x^4 + 2x^3 - x - 7$ by $x + 1$.`, a: R`Quotient **$x^3 + x^2 - x$**, remainder **$-7$**. The quotient has no constant term, and that's fine.` },
  { q: R`Find the remainder when $x^3 + 2x^2 - 3x + 1$ is divided by $x - 2$, without dividing.`, a: R`$P(2) = 8 + 8 - 6 + 1 =$ **$11$**` },
  { q: R`Find the remainder when $4x^3 - 2x + 5$ is divided by $2x + 1$.`, a: R`$2x + 1 = 0$ when $x = -\tfrac{1}{2}$. $P(-\tfrac{1}{2}) = -\tfrac{1}{2} + 1 + 5 =$ **$5\tfrac{1}{2}$**` },
  { q: R`Divide $4x^3 + 4x^2 - 5x + 3$ by $2x - 1$.`, a: R`Quotient **$2x^2 + 3x - 1$**, remainder **$2$**. Check: $P(\tfrac{1}{2}) = \tfrac{1}{2} + 1 - \tfrac{5}{2} + 3 = 2$` },
  { q: R`Show that $x - 3$ is a factor of $x^3 - 2x^2 - 5x + 6$, then factorise fully.`, a: R`$P(3) = 27 - 18 - 15 + 6 = 0$, so $x - 3$ is a factor. Dividing gives $x^2 + x - 2$, so $P(x) =$ **$(x - 3)(x + 2)(x - 1)$**` },
  { q: R`$x - 1$ is a factor of $x^3 + ax^2 + 5x - 2$. Find $a$.`, a: R`$P(1) = 1 + a + 5 - 2 = 0$, so **$a = -4$**. (Then $P(x) = (x - 1)^2(x - 2)$.)` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Polynomial long division", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="Polynomial long division, and the remainder and factor theorems"
      lead="Dividing a polynomial by something like x − 2 works the same way as long division with numbers: divide, multiply, subtract, bring down, repeat. Below: the layout step by step, worked examples with a missing term and with a divisor like 2x + 3, how the remainder theorem finds a remainder in one line, how the factor theorem finds factors of a cubic, and a calculator that shows every cycle of the working."
      quickAnswer="To divide a polynomial P(x) by x − a, write P(x) in descending powers with 0 for missing terms. Divide the leading term by x, multiply the divisor by the result, subtract and bring down the next term. Repeat until the remainder is just a number. Check with the remainder theorem: the remainder equals P(a). If P(a) = 0, then x − a is a factor."
      toc={[
        ["words", "The words you need"],
        ["steps", "The four steps"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["remainder", "The remainder theorem"],
        ["factor", "The factor theorem"],
        ["unknown", "Finding an unknown coefficient"],
        ["synthetic", "Synthetic division"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a polynomial question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_poly_division"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Polynomial long division: common questions"
      links={[
        { href: "/worksheets/year-10a-polynomials", label: "Year 10A polynomials, factor and remainder theorem worksheets" },
        { href: "/maths-tests/year-10/polynomials-functions-and-graphs", label: "Year 10 polynomials, functions and graphs practice test" },
        { href: "/worksheets/year-10a-polynomial-graphs", label: "Year 10A polynomial graphs worksheets" },
        { href: "/maths/factorising", label: "Factorising" },
        { href: "/maths/quadratic-equations", label: "Solving quadratic equations" },
        { href: "/maths/expanding-brackets", label: "Expanding brackets" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a division or a factor question?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="words" className="tb-section" aria-labelledby="h-words">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-words" className="tb-h2 pg-h2">The words you need</h2>
          <MathMd md={R`In $17 \div 5 = 3$ remainder $2$, the 17 is the dividend, 5 is the divisor, 3 is the quotient and 2 is the remainder. You can write the same fact as $17 = 5 \times 3 + 2$. Polynomials use the same words:

| Word | Meaning | In $(x^3 + 2x^2 - 5x - 6) \div (x - 2)$ |
|---|---|---|
| Dividend $P(x)$ | the polynomial being divided | $x^3 + 2x^2 - 5x - 6$ |
| Divisor | what you divide by | $x - 2$ |
| Quotient $Q(x)$ | the result of the division | $x^2 + 4x + 3$ |
| Remainder $R$ | what is left over | $0$ |

The result is always written in this form, which is also how you check it:`} />
          <div className="mx-formula"><MathMd md={R`$$P(x) = (\text{divisor}) \times Q(x) + R$$`} /></div>
          <MathMd md={R`When you divide by a linear expression such as $x - 2$, the quotient has degree one less than $P(x)$, and the remainder is a plain number.`} />
        </div>
      </section>

      <section id="steps" className="tb-section" aria-labelledby="h-steps">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-steps" className="tb-h2 pg-h2">The four steps of polynomial long division</h2>
          <MathMd md={R`Before you start, write the dividend in **descending powers** and put in a **0 term for any missing power**. Then repeat:

1. **Divide** the leading term of what's left by the leading term of the divisor. Write the answer on top.
2. **Multiply** the whole divisor by that term and write the result underneath.
3. **Subtract** it. Put brackets around what you subtract, because the signs change.
4. **Bring down** the next term, and go back to step 1.

Stop when what's left is a number (its degree is lower than the divisor's). That number is the remainder. Here is the full layout for $(x^3 + 2x^2 - 5x - 6) \div (x - 2)$:`} />
          <div className="mx-formula"><MathMd md={R`$$\begin{array}{rl} & \phantom{\big)\,x^3 + {}}x^2 + 4x + 3 \\ x - 2 & \big)\,\overline{x^3 + 2x^2 - 5x - 6} \\ & \phantom{\big)\,}\underline{x^3 - 2x^2} \\ & \phantom{\big)\,x^3 + {}}4x^2 - 5x \\ & \phantom{\big)\,x^3 + {}}\underline{4x^2 - 8x} \\ & \phantom{\big)\,x^3 + 2x^2 + {}}3x - 6 \\ & \phantom{\big)\,x^3 + 2x^2 + {}}\underline{3x - 6} \\ & \phantom{\big)\,x^3 + 2x^2 + 3x - {}}0 \end{array}$$`} /></div>
          <MathMd md={R`Each underlined line is subtracted from the line above it. The steps are written out in words in Example 1 below.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a remainder of zero</p>
            <MathMd md={R`Divide $x^3 + 2x^2 - 5x - 6$ by $x - 2$, then factorise $P(x)$ fully.

1. $x^3 \div x = x^2$. Multiply: $x^2(x - 2) = x^3 - 2x^2$. Subtract: $(x^3 + 2x^2) - (x^3 - 2x^2) = 4x^2$. Bring down $-5x$: $4x^2 - 5x$.
2. $4x^2 \div x = 4x$. Multiply: $4x(x - 2) = 4x^2 - 8x$. Subtract: $(4x^2 - 5x) - (4x^2 - 8x) = 3x$. Bring down $-6$: $3x - 6$.
3. $3x \div x = 3$. Multiply: $3(x - 2) = 3x - 6$. Subtract: $0$.

Quotient **$x^2 + 4x + 3$**, remainder **$0$**. A zero remainder means $x - 2$ is a factor, and the quadratic factorises too:
$$\begin{aligned} &x^3 + 2x^2 - 5x - 6 \\ &= (x - 2)(x^2 + 4x + 3) \\ &= (x - 2)(x + 1)(x + 3) \end{aligned}$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a missing term and a remainder</p>
            <MathMd md={R`Divide $2x^3 - 7x + 4$ by $x + 3$.

There is no $x^2$ term, so write the dividend as $2x^3 + 0x^2 - 7x + 4$.

1. $2x^3 \div x = 2x^2$. Multiply: $2x^2(x + 3) = 2x^3 + 6x^2$. Subtract: $(2x^3 + 0x^2) - (2x^3 + 6x^2) = -6x^2$. Bring down $-7x$.
2. $-6x^2 \div x = -6x$. Multiply: $-6x(x + 3) = -6x^2 - 18x$. Subtract: $(-6x^2 - 7x) - (-6x^2 - 18x) = 11x$. Bring down $+4$.
3. $11x \div x = 11$. Multiply: $11(x + 3) = 11x + 33$. Subtract: $(11x + 4) - (11x + 33) = -29$.

Quotient **$2x^2 - 6x + 11$**, remainder **$-29$**:
$$\begin{aligned} &2x^3 - 7x + 4 \\ &= (x + 3)(2x^2 - 6x + 11) - 29 \end{aligned}$$
Step 2 is where most errors happen: $-7x - (-18x)$ is $-7x + 18x = 11x$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: dividing by 2x + 3</p>
            <MathMd md={R`Divide $6x^3 + 5x^2 - 2x + 4$ by $2x + 3$.

The method is the same, but now each division is by $2x$.

1. $6x^3 \div 2x = 3x^2$. Multiply: $3x^2(2x + 3) = 6x^3 + 9x^2$. Subtract: $-4x^2$. Bring down $-2x$.
2. $-4x^2 \div 2x = -2x$. Multiply: $-2x(2x + 3) = -4x^2 - 6x$. Subtract: $(-4x^2 - 2x) - (-4x^2 - 6x) = 4x$. Bring down $+4$.
3. $4x \div 2x = 2$. Multiply: $2(2x + 3) = 4x + 6$. Subtract: $(4x + 4) - (4x + 6) = -2$.

Quotient **$3x^2 - 2x + 2$**, remainder **$-2$**. Check by expanding: $(2x + 3)(3x^2 - 2x + 2) - 2 = 6x^3 + 5x^2 - 2x + 6 - 2$, which is the original polynomial.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Polynomial long division calculator (with working)</h2>
          <p className="pg-intro">Type a polynomial up to x⁶ and a linear divisor. It shows every divide, multiply, subtract and bring down, fills in missing powers, and checks the remainder with the remainder theorem.</p>
          <PolyDivisionCalc placement="concept_poly_division_calc" />
        </div>
      </section>

      <section id="remainder" className="tb-section" aria-labelledby="h-remainder">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-remainder" className="tb-h2 pg-h2">The remainder theorem</h2>
          <MathMd md={R`Put $x = a$ into $P(x) = (x - a)Q(x) + R$. The bracket becomes $0$, so everything except the remainder disappears. When $P(x)$ is divided by $x - a$, the remainder is:`} />
          <div className="mx-formula"><MathMd md={R`$$R = P(a)$$`} /></div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Find the remainder when $P(x) = x^3 - 4x^2 + 2x + 7$ is divided by (a) $x - 3$ and (b) $2x - 1$.

**(a)** Substitute $x = 3$: $P(3) = 27 - 36 + 6 + 7 =$ **$4$**.

**(b)** $2x - 1 = 0$ when $x = \tfrac{1}{2}$, so substitute that:
$$P\left(\tfrac{1}{2}\right) = \tfrac{1}{8} - 1 + 1 + 7 = 7\tfrac{1}{8}$$
The remainder is **$\tfrac{57}{8}$**. Long division would give the same remainder, with a much messier quotient.`} />
          </div>
        </div>
      </section>

      <section id="factor" className="tb-section" aria-labelledby="h-factor">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-factor" className="tb-h2 pg-h2">The factor theorem: factorising a cubic</h2>
          <MathMd md={R`If the remainder is zero, the divisor goes in exactly, so it is a factor. That gives the **factor theorem**: if $P(a) = 0$, then $x - a$ is a factor of $P(x)$.

To factorise a cubic, find one factor by trying small numbers that divide the constant term, divide to get a quadratic, then factorise the quadratic.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Factorise $P(x) = x^3 - 3x^2 - 6x + 8$ and solve $P(x) = 0$.

1. The constant is 8, so try $\pm 1, \pm 2, \pm 4, \pm 8$. $P(1) = 1 - 3 - 6 + 8 = 0$ works, but try $x = -2$ to see a second one: $P(-2) = -8 - 12 + 12 + 8 = 0$. So $x + 2$ is a factor.
2. Divide by $x + 2$: the quotient is $x^2 - 5x + 4$ with remainder $0$.
3. Factorise the quadratic: $x^2 - 5x + 4 = (x - 1)(x - 4)$.

So **$P(x) = (x + 2)(x - 1)(x - 4)$**, and $P(x) = 0$ when **$x = -2, 1$ or $4$**. Watch the sign: $P(-2) = 0$ gives the factor $x + 2$, not $x - 2$.`} />
          </div>
        </div>
      </section>

      <section id="unknown" className="tb-section" aria-labelledby="h-unknown">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-unknown" className="tb-h2 pg-h2">Finding an unknown coefficient</h2>
          <MathMd md={R`Exam questions often give you the remainder and ask for a missing number. Substitute, set it equal to the remainder, and solve.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`When $x^3 + kx^2 - 4x + 3$ is divided by $x - 2$, the remainder is $7$. Find $k$.

By the remainder theorem, $P(2) = 7$:
$$8 + 4k - 8 + 3 = 7$$
$$4k + 3 = 7, \quad 4k = 4, \quad k = 1$$
So **$k = 1$**. If the question said $x - 2$ is a *factor*, you would set $P(2) = 0$ instead.`} />
          </div>
        </div>
      </section>

      <section id="synthetic" className="tb-section" aria-labelledby="h-synthetic">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-synthetic" className="tb-h2 pg-h2">A shortcut: synthetic division</h2>
          <MathMd md={R`For a divisor $x - a$, synthetic division does the same job using only the coefficients. Write $a$ on the left and the coefficients (with 0 for missing powers) along the top. Bring the first coefficient down, then repeatedly multiply by $a$ and add to the next coefficient.

For $(2x^3 - 7x + 4) \div (x + 3)$ from Example 2, $a = -3$ and the coefficients are $2, 0, -7, 4$. Each number on the middle row is the result in the column before it, times $-3$, and each result is the sum of the two numbers above it.`} />
          <div className="mx-formula"><MathMd md={R`$$\begin{array}{r|rrrr} -3 & 2 & 0 & -7 & 4 \\ & & -6 & 18 & -33 \\ \hline & 2 & -6 & 11 & -29 \end{array}$$`} /></div>
          <MathMd md={R`The last number, $-29$, is the remainder, and the others are the quotient's coefficients: $2x^2 - 6x + 11$. It matches the long division. Check with your teacher whether synthetic division is accepted in your course, as many Year 10A tests ask for long division.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Leaving out a missing power.** Dividing $2x^3 - 7x + 4$ without a $0x^2$ puts the $x$ terms in the wrong column. Write $2x^3 + 0x^2 - 7x + 4$ first.
- **Subtracting only the first term.** $(-6x^2 - 7x) - (-6x^2 - 18x)$ is $11x$, not $-25x$. Put the whole line you subtract in brackets and change every sign.
- **Using the wrong sign in the remainder theorem.** For $x + 3$ substitute $x = -3$, not $3$. Solve divisor $= 0$ to get the value.
- **Substituting the wrong value for $2x - 1$.** The value is $x = \tfrac{1}{2}$, not $x = 1$ or $x = 2$.
- **Writing the factor with the wrong sign.** $P(-2) = 0$ means $x + 2$ is a factor.
- **Stopping too early or too late.** Keep going until what's left is a number. A leftover $x$ term means there is another cycle to do.
- **Forgetting the remainder in the answer.** $2x^3 - 7x + 4 \neq (x + 3)(2x^2 - 6x + 11)$. The $-29$ has to be included.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Check each division by substituting into the original polynomial (the remainder theorem) before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on a division or a factor theorem question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Where polynomial division comes up</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-10-quadratic-factorising", text: "Factorising quadratics, which is the last step after dividing a cubic by its first factor." },
              { slug: "year-10a-polynomials", text: "Polynomials in Year 10A: long division, the remainder and factor theorems, and solving cubic equations." },
              { slug: "year-10a-polynomial-graphs", text: "Using the factors to sketch cubics and quartics, with intercepts, repeated roots and end behaviour." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
