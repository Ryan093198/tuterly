import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import InequalityCalc from "@/components/maths/InequalityCalc";
import NumberLine from "@/components/maths/NumberLine";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: reading inequality signs, number lines,
// solving linear inequalities, when the sign flips, double inequalities and
// word problems. Built by the daily page task (Dec 2026); not yet read by
// Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example,
// practice answer and checker case was recomputed by script before
// publishing.

const PATH = "/maths/linear-inequalities";
const TITLE = "How to Solve Linear Inequalities (When to Flip the Sign) | Tuterly";
const DESCRIPTION =
  "Solve linear inequalities step by step: when to flip the sign, open and closed circles, double inequalities and word problems. Free checker and practice.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "When do you flip the inequality sign?", a: "Only when you multiply or divide both sides by a negative number. Adding or subtracting never changes the sign, even if the number you add or subtract is negative. The sign also reverses if you swap the two sides around, because 3 < x says the same thing as x > 3." },
  { q: "Why does dividing by a negative flip the sign?", a: "Multiplying by a negative reflects every number across zero on the number line, so their order reverses. 2 is less than 6, but −2 is greater than −6. Dividing by a negative does the same thing, so the sign has to turn around to stay true." },
  { q: "Can I avoid flipping the sign altogether?", a: "Usually, yes. Collect the letter on whichever side has the larger coefficient, so it ends up positive. For 2x + 12 < 5x − 9, subtract 2x and add 9 to get 21 < 3x, then 7 < x, which you write as x > 7. You never divided by a negative." },
  { q: "What is the difference between an open and a closed circle?", a: "An open circle means the number itself is not included, which goes with < and >. A closed (filled) circle means the number is included, which goes with ≤ and ≥. For x ≥ 5 you draw a closed circle at 5 with an arrow to the right." },
  { q: "How do I check my answer to an inequality?", a: "Substitute the boundary number first: it should make both sides equal. Then test one number inside your answer, which should make the original inequality true, and one outside it, which should make it false. If the inside number fails, your sign is probably the wrong way around." },
  { q: "What is a double inequality?", a: "It puts the unknown between two numbers, like −5 < 2x + 3 ≤ 11. Solve it by doing the same thing to all three parts at once. The answer is a segment on the number line, here −4 < x ≤ 4, rather than an arrow going off in one direction." },
  { q: "What year level learns linear inequalities?", a: "In the Victorian Curriculum 2.0, Year 8 students solve one-variable inequalities using graphical and algebraic techniques (VC2M8A02). Year 10 students solve linear inequalities and graph their solutions on a number line (VC2M10A08). Schools order topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Solve $x + 9 < 4$.`, a: R`Subtract $9$ from both sides: $x < -5$.` },
  { q: R`Solve $6x \ge -27$.`, a: R`Divide both sides by $6$, which is positive, so the sign stays: $x \ge -4.5$.` },
  { q: R`Solve $\dfrac{x}{5} - 2 > 1$.`, a: R`Add $2$: $\dfrac{x}{5} > 3$. Multiply by $5$: $x > 15$.` },
  { q: R`Solve $-4x \le 28$.`, a: R`Divide by $-4$ and reverse the sign: $x \ge -7$.` },
  { q: R`Solve $9 - 2x < 3$.`, a: R`Subtract $9$: $-2x < -6$. Divide by $-2$ and reverse the sign: $x > 3$.` },
  { q: R`Solve $3(2x - 1) \ge 4x + 7$.`, a: R`Expand: $6x - 3 \ge 4x + 7$. Subtract $4x$: $2x - 3 \ge 7$. Add $3$: $2x \ge 10$, so $x \ge 5$.` },
  { q: R`Solve $\dfrac{5 - x}{2} \le 4$.`, a: R`Multiply by $2$: $5 - x \le 8$. Subtract $5$: $-x \le 3$. Multiply by $-1$ and reverse the sign: $x \ge -3$.` },
  { q: R`Solve $1 \le 3x - 2 < 13$ and list the integers that work.`, a: R`Add $2$ to all three parts: $3 \le 3x < 15$. Divide by $3$: $1 \le x < 5$. The integers are $1, 2, 3$ and $4$.` },
  { q: R`A number line has an open circle at $-2$ and the line is shaded to the right. Write the inequality.`, a: R`Open circle means $-2$ isn't included, and shaded right means bigger numbers, so $x > -2$.` },
  { q: R`Which of $-3$, $0$, $2.5$ and $4$ satisfy $7 - 2x > 1$?`, a: R`Solve it: $-2x > -6$, so $x < 3$. That makes $-3$, $0$ and $2.5$ solutions, and $4$ not one.` },
  { q: R`At the show, Max pays \$7.50 to get in and \$4.50 for each ride. He can spend at most \$60. What is the greatest number of rides he can go on?`, a: R`$7.5 + 4.5r \le 60$, so $4.5r \le 52.5$ and $r \le 11.67$ (to 2 decimal places). Rides come in whole numbers and $12$ would cost too much, so the most is $11$ rides.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Linear inequalities", path: PATH }]}
      eyebrow="Maths explained · Years 8 to 10"
      h1="How to solve linear inequalities"
      lead="An inequality is an equation that has given up on one exact answer. Instead of x = 5 you get x ≤ 5: five, and every number below it. You solve it almost exactly like an equation. There is one extra rule, and it’s the one that costs most of the marks."
      quickAnswer="To solve a linear inequality, use the same steps as an equation: expand, collect the x terms on one side and the numbers on the other, then divide by the coefficient. If you multiply or divide both sides by a negative number, reverse the sign (< becomes >, ≤ becomes ≥). Show the answer on a number line with an open circle for < or > and a closed circle for ≤ or ≥."
      toc={[
        ["signs", "Reading the signs"],
        ["number-line", "Number lines"],
        ["solve", "Solving step by step"],
        ["flip", "When the sign flips"],
        ["both-sides", "Letters on both sides"],
        ["checker", "Inequality checker"],
        ["double", "Double inequalities"],
        ["word", "Word problems"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on an inequality?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_linear_inequalities"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Linear inequalities: common questions"
      links={[
        { href: "/worksheets/year-8-inequalities", label: "Year 8 inequalities worksheets" },
        { href: "/worksheets/year-10-linear-inequalities", label: "Year 10 linear inequalities worksheets" },
        { href: "/maths/solving-linear-equations", label: "Solving linear equations" },
        { href: "/maths/negative-numbers", label: "Negative numbers" },
        { href: "/maths/expanding-brackets", label: "Expanding brackets" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on an inequality?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="signs" className="tb-section" aria-labelledby="h-signs">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-signs" className="tb-h2 pg-h2">The four inequality signs</h2>
          <div className="mx-table">
            <table style={{ minWidth: 0 }}>
              <thead><tr><th>Sign</th><th>Read it as</th><th>Circle</th></tr></thead>
              <tbody>
                <tr><td>x &lt; 3</td><td>x is less than 3</td><td>open</td></tr>
                <tr><td>x &gt; 3</td><td>x is greater than 3</td><td>open</td></tr>
                <tr><td>x ≤ 3</td><td>x is less than or equal to 3</td><td>closed</td></tr>
                <tr><td>x ≥ 3</td><td>x is greater than or equal to 3</td><td>closed</td></tr>
              </tbody>
            </table>
          </div>
          <MathMd md={R`The narrow end of the sign points at the smaller side. In $x < 3$ it points at $x$, so $x$ is the smaller one. Real life is full of these: "at least $16$ years old" is $a \ge 16$, and "under $2$ kg" is $m < 2$.`} />
        </div>
      </section>

      <section id="number-line" className="tb-section" aria-labelledby="h-number-line">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-number-line" className="tb-h2 pg-h2">Showing an inequality on a number line</h2>
          <MathMd md={R`Put a circle on the boundary number. Leave it **open** if the number isn't included ($<$ or $>$) and **fill it in** if it is ($\le$ or $\ge$). Then shade towards the numbers that work: left for smaller, right for bigger.`} />
          <p className="mx-calc__label" style={{ marginTop: 12 }}>x &gt; −1: open circle, shaded right</p>
          <NumberLine line={{ kind: "ray", at: -1, closed: false, dir: "right" }} label="Number line for x greater than negative 1: an open circle at negative 1 with an arrow to the right" />
          <p className="mx-calc__label">x ≤ 2: closed circle, shaded left</p>
          <NumberLine line={{ kind: "ray", at: 2, closed: true, dir: "left" }} label="Number line for x less than or equal to 2: a closed circle at 2 with an arrow to the left" />
        </div>
      </section>

      <section id="solve" className="tb-section" aria-labelledby="h-solve">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-solve" className="tb-h2 pg-h2">How to solve a linear inequality</h2>
          <MathMd md={R`1. **Expand** any brackets and clear any fractions.
2. **Collect** the letter on one side and the numbers on the other, by adding or subtracting.
3. **Divide** by the number in front of the letter. If it's negative, reverse the sign.
4. **Check** with a number from your answer, then draw the number line if the question asks for it.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a two-step inequality</p>
            <MathMd md={R`Solve $4x - 7 \le 13$.

**Add $7$ to both sides:**
$$4x \le 20$$

**Divide both sides by $4$.** It's positive, so the sign stays the same.
$$x \le 5$$

**Check:** $x = 5$ gives $20 - 7 = 13$, which equals the right side, so $5$ is the boundary. $x = 0$ gives $-7 \le 13$, which is true, so the solutions go below $5$ ✓`} />
            <NumberLine line={{ kind: "ray", at: 5, closed: true, dir: "left" }} label="Number line for x less than or equal to 5: a closed circle at 5 with an arrow to the left" />
          </div>
        </div>
      </section>

      <section id="flip" className="tb-section" aria-labelledby="h-flip">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-flip" className="tb-h2 pg-h2">When to flip the inequality sign</h2>
          <MathMd md={R`Start with something true: $2 < 6$. Multiply both sides by $-1$ and you get $-2$ and $-6$. On a number line, $-2$ is to the **right** of $-6$, so now $-2 > -6$. The sign had to turn around to stay true.`} />
          <div className="mx-formula"><MathMd md={R`Multiply or divide by a negative $\Rightarrow$ reverse the sign`} /></div>
          <MathMd md={R`Adding or subtracting never changes the sign, even when the number is negative. Only multiplying and dividing by a negative does.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 2: dividing by a negative</p>
            <MathMd md={R`Solve $5 - 3x > 17$.

**Subtract $5$ from both sides:**
$$-3x > 12$$

**Divide both sides by $-3$ and reverse the sign:**
$$x < -4$$

**Check:** try $x = -5$, which is less than $-4$. Then $5 - 3 \times (-5) = 5 + 15 = 20$, and $20 > 17$ ✓. Try $x = 0$ as well: $5 > 17$ is false, which is right, because $0$ isn't in the answer.`} />
            <NumberLine line={{ kind: "ray", at: -4, closed: false, dir: "left" }} label="Number line for x less than negative 4: an open circle at negative 4 with an arrow to the left" />
          </div>
        </div>
      </section>

      <section id="both-sides" className="tb-section" aria-labelledby="h-both-sides">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-both-sides" className="tb-h2 pg-h2">Brackets, fractions and letters on both sides</h2>
          <MathMd md={R`When the letter is on both sides, collect it on the side where it has the **bigger** coefficient. It stays positive, so you never divide by a negative.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 3: brackets and x on both sides</p>
            <MathMd md={R`Solve $2(x + 6) < 5x - 9$.

**Expand:**
$$2x + 12 < 5x - 9$$

$5x$ is bigger than $2x$, so gather the $x$ terms on the right. **Subtract $2x$ and add $9$:**
$$21 < 3x$$

**Divide by $3$:**
$$7 < x$$

Read it as "$7$ is less than $x$", which is the same as $x > 7$. If you swap the sides, the sign turns around with them.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: a fraction</p>
            <MathMd md={R`Solve $\dfrac{2x + 1}{3} > x - 2$.

**Multiply both sides by $3$.** It's positive, so the sign stays. Put brackets around the right side so every term gets multiplied:
$$2x + 1 > 3(x - 2)$$
$$2x + 1 > 3x - 6$$

**Subtract $2x$ and add $6$:**
$$7 > x$$

So $x < 7$. **Check** with $x = 4$: the left side is $\frac{9}{3} = 3$ and the right side is $2$, and $3 > 2$ ✓`} />
          </div>
        </div>
      </section>

      <section id="checker" className="tb-section" aria-labelledby="h-checker">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-checker" className="tb-h2 pg-h2">Linear inequality checker</h2>
          <p className="pg-intro">Type an inequality to see every step and the number line. It always gathers the letter on the left, so you can watch the sign flip when it divides by a negative. Add a test value to see whether it’s a solution.</p>
          <InequalityCalc placement="concept_linear_inequalities_calc" />
        </div>
      </section>

      <section id="double" className="tb-section" aria-labelledby="h-double">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-double" className="tb-h2 pg-h2">Double inequalities</h2>
          <MathMd md={R`A double inequality traps the letter between two numbers. Keep the letter in the middle and do the same thing to **all three parts**.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 5: solving and listing the integers</p>
            <MathMd md={R`Solve $-5 < 2x + 3 \le 11$ and list the integers that satisfy it.

**Subtract $3$ from all three parts:**
$$-8 < 2x \le 8$$

**Divide all three parts by $2$:**
$$-4 < x \le 4$$

$-4$ is not included and $4$ is, so the integers are $-3, -2, -1, 0, 1, 2, 3, 4$. That's $8$ of them.`} />
            <NumberLine line={{ kind: "interval", lo: -4, hi: 4, loClosed: false, hiClosed: true }} label="Number line for x between negative 4 and 4: an open circle at negative 4, a closed circle at 4, joined by a line" />
          </div>
        </div>
      </section>

      <section id="word" className="tb-section" aria-labelledby="h-word">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-word" className="tb-h2 pg-h2">Word problems: rounding the right way</h2>
          <MathMd md={R`Phrases to translate: "at least" is $\ge$, "at most" or "no more than" is $\le$, "more than" is $>$ and "fewer than" is $<$. When the answer has to be a whole number, round towards the numbers that still work, which isn't always the nearest one.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 6: a school disco</p>
            <MathMd md={R`The SRC hires a hall for \$350 and sells disco tickets for \$12 each. How many tickets must they sell to make at least \$500 profit?

**Write the inequality.** Profit is ticket money minus the hall hire, with $t$ tickets:
$$12t - 350 \ge 500$$

**Add $350$:**
$$12t \ge 850$$

**Divide by $12$:**
$$t \ge 70.83 \text{ (to 2 decimal places)}$$

They can't sell part of a ticket. $70$ tickets is below $70.83$, so it isn't enough: $12 \times 70 - 350 = 490$. Round **up**: $71$ tickets gives $12 \times 71 - 350 = 502$ ✓

**Answer:** at least $71$ tickets.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Not flipping when dividing by a negative.** $-2x < 8$ gives $x > -4$, not $x < -4$.
- **Flipping when you didn't divide by a negative.** $2x < -8$ gives $x < -4$. The negative is on the number, not the coefficient, so the sign stays.
- **Flipping after subtracting.** $x + 5 > 2$ gives $x > -3$. Subtracting never changes the sign.
- **Mixing up open and closed circles.** Open for $<$ and $>$, closed for $\le$ and $\ge$.
- **Swapping sides without turning the sign.** $7 < x$ is $x > 7$, not $x < 7$.
- **Only multiplying part of a side.** When you clear a fraction, multiply every term, so put brackets in first.
- **Rounding to the nearest whole number in a word problem.** Check which whole numbers actually satisfy the inequality.
- **Writing an equals sign in the answer.** $x = 5$ is one number. The answer to an inequality is a range, like $x \le 5$.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">The first five suit Year 8. The rest bring in brackets, fractions, double inequalities and word problems, as in Year 10. Try each one before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got an inequality wrong? Snap that one first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Where inequalities come up, by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-linear-equations", text: "Solving one- and two-step equations, the same moves you use on inequalities." },
              { slug: "year-8-inequalities", text: "Inequality signs, number lines, solving and the rule for flipping the sign." },
              { slug: "year-8-linear-equations", text: "Graphing linear relations and solving equations and inequalities." },
              { slug: "year-10-linear-inequalities", text: "Multi-step inequalities with brackets and fractions, graphed on a number line." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
