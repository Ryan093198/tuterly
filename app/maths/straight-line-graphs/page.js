import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import LineGraphCalc from "@/components/maths/LineGraphCalc";
import LinePlot from "@/components/maths/LinePlot";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: sketching straight lines from y = mx + c and
// from the intercepts, and finding the equation of a line. Built by the daily
// page task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and checker case was
// recomputed by script before publishing. Finding a gradient on its own is
// covered by /maths/gradient.

const PATH = "/maths/straight-line-graphs";
const TITLE = "Straight Line Graphs: y = mx + c, Sketching and Equations | Tuterly";
const DESCRIPTION =
  "How to sketch y = mx + c from the gradient and y-intercept, use the intercept method, and find the equation of a line. Examples and a free graph checker.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What do m and c mean in y = mx + c?", a: "m is the gradient: how far the line goes up (or down, if it is negative) for every 1 unit across. c is the y-intercept: the y-value where the line crosses the y-axis. In y = 2x − 4, the gradient is 2 and the line crosses the y-axis at (0, −4)." },
  { q: "How do you sketch a straight line graph?", a: "You only need two points. The quickest pair is the y-intercept and one more point found with the gradient: start at c on the y-axis, go across by the run and up or down by the rise, then rule a line through both points. If the equation looks like 3x + 4y = 12, find the two intercepts instead by letting x = 0 and then y = 0." },
  { q: "How do you find the equation of a straight line from a graph?", a: "Read the y-intercept off the y-axis to get c. Then pick two points where the line crosses grid corners exactly and work out rise ÷ run to get m. Put both into y = mx + c. A line crossing the y-axis at 5 and dropping 2 for every 1 across has equation y = −2x + 5." },
  { q: "What if the gradient is a whole number?", a: "Write it over 1. A gradient of 3 is 3/1, so you go 1 across and 3 up. A gradient of −4 is −4/1, so you go 1 across and 4 down. The denominator always tells you how far to go across." },
  { q: "How do you check if a point is on a line?", a: "Substitute its x-value into the equation. If you get its y-value, the point is on the line. For y = 4x − 5 and the point (3, 8): 4 × 3 − 5 = 7, not 8, so (3, 8) is not on the line. It sits just above it." },
  { q: "What is the difference between y = 3 and x = 3?", a: "y = 3 is a horizontal line: every point on it has a y-value of 3. x = 3 is a vertical line: every point on it has an x-value of 3. A vertical line can't be written as y = mx + c because its gradient is undefined." },
  { q: "What year level learns y = mx + c?", a: "In the Victorian Curriculum 2.0, students graph linear relations on the Cartesian plane in Year 8 (VC2M8A02) and sketch linear graphs from equations in different forms in Year 9 (VC2M9A03). Year 10 adds parallel and perpendicular lines and simultaneous equations. Schools order these topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`State the gradient and $y$-intercept of $y = -3x + 7$.`, a: R`Gradient $-3$, $y$-intercept $(0, 7)$` },
  { q: R`State the gradient and $y$-intercept of $y = 5 - \dfrac{x}{2}$.`, a: R`Reorder it as $y = -\dfrac{1}{2}x + 5$: gradient $-\dfrac{1}{2}$, $y$-intercept $(0, 5)$` },
  { q: R`Give two points you could use to sketch $y = 4x - 1$.`, a: R`$(0, -1)$, then $1$ across and $4$ up to $(1, 3)$. (Other points on the line are fine too.)` },
  { q: R`Find both intercepts of $2x - 5y = 20$.`, a: R`$y = 0$ gives $2x = 20$, so $(10, 0)$. $x = 0$ gives $-5y = 20$, so $(0, -4)$.` },
  { q: R`Write $6x + 3y = 12$ in the form $y = mx + c$.`, a: R`$3y = -6x + 12$, so $y = -2x + 4$` },
  { q: R`Find the equation of the line with gradient $3$ that passes through $(2, 1)$.`, a: R`$1 = 3 \times 2 + c$, so $c = -5$ and $y = 3x - 5$` },
  { q: R`A line crosses the $y$-axis at $-2$ and passes through $(4, 6)$. Find its equation.`, a: R`$m = \dfrac{6 - (-2)}{4 - 0} = \dfrac{8}{4} = 2$, so $y = 2x - 2$` },
  { q: R`Find the equation of the line through $(-2, 5)$ and $(2, -1)$.`, a: R`$m = \dfrac{-1 - 5}{2 - (-2)} = \dfrac{-6}{4} = -\dfrac{3}{2}$. Using $(2, -1)$: $-1 = -3 + c$, so $c = 2$ and $y = -\dfrac{3}{2}x + 2$` },
  { q: R`Does the point $(-3, 11)$ lie on $y = -2x + 5$?`, a: R`$-2 \times (-3) + 5 = 6 + 5 = 11$. Yes, it does.` },
  { q: R`Write the equations of the horizontal line and the vertical line through $(4, -6)$.`, a: R`Horizontal: $y = -6$. Vertical: $x = 4$.` },
  { q: R`Which line is steeper, $y = -5x + 1$ or $y = 3x + 9$?`, a: R`$y = -5x + 1$. Steepness is the size of the gradient without its sign, and $5 > 3$. The $9$ only moves the other line up.` },
  { q: R`Water drains from a $90$ L tank at $6$ L per minute. Write an equation for the volume $V$ after $t$ minutes, and find when the tank is empty.`, a: R`$V = -6t + 90$. Empty when $0 = -6t + 90$, so $t = 15$ minutes.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Straight line graphs", path: PATH }]}
      eyebrow="Maths explained · Years 8 to 10"
      h1="Straight line graphs and y = mx + c"
      lead="Every straight line (except a vertical one) can be written as y = mx + c, and those two numbers are all you need to draw it. This page covers both directions: going from an equation to a sketch, and going from a graph or a pair of points back to the equation. There’s a checker that draws the line for you, so you can compare it with your own sketch."
      quickAnswer="In y = mx + c, m is the gradient and c is where the line crosses the y-axis. To sketch it, plot (0, c), then use the gradient as rise over run to find a second point, and rule a line through both. For y = 2x − 4, plot (0, −4), go 1 across and 2 up to (1, −2), and join them."
      toc={[
        ["meaning", "What m and c tell you"],
        ["sketch", "Sketching from y = mx + c"],
        ["intercepts", "The intercept method"],
        ["checker", "Graph checker"],
        ["equation", "Finding the equation"],
        ["special", "Horizontal and vertical lines"],
        ["real", "Lines in real life"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a linear graphs question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_straight_line_graphs"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Straight line graphs: common questions"
      links={[
        { href: "/maths/gradient", label: "How to find the gradient" },
        { href: "/worksheets/year-9-linear-equations", label: "Year 9 linear graphs and equations worksheets" },
        { href: "/worksheets/year-8-gradient", label: "Year 8 gradient worksheets" },
        { href: "/maths-tests/year-9/linear-relationships", label: "Year 9 linear relationships practice test" },
        { href: "/maths/simultaneous-equations", label: "Simultaneous equations (where two lines meet)" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a sketch?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="meaning" className="tb-section" aria-labelledby="h-meaning">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-meaning" className="tb-h2 pg-h2">What m and c tell you</h2>
          <div className="mx-formula"><MathMd md={R`$$y = mx + c$$`} /></div>
          <MathMd md={R`- **$m$ is the gradient**, or rise over run. It sets the tilt. Positive lines climb from left to right, negative lines fall, and a bigger number (ignoring the sign) is steeper.
- **$c$ is the $y$-intercept.** It sets the height, because when $x = 0$ the equation becomes $y = c$. The line crosses the $y$-axis at $(0, c)$.

Change $c$ and the line slides up or down without tilting. Change $m$ and it pivots around its $y$-intercept.`} />
          <div className="mx-table">
            <table>
              <thead>
                <tr><th>Equation</th><th>Gradient</th><th>y-intercept</th><th>What it looks like</th></tr>
              </thead>
              <tbody>
                <tr><td style={{ whiteSpace: "nowrap" }}>y = 2x − 4</td><td>2</td><td>(0, −4)</td><td>Climbs 2 for every 1 across</td></tr>
                <tr><td style={{ whiteSpace: "nowrap" }}>y = −x + 3</td><td>−1</td><td>(0, 3)</td><td>Falls 1 for every 1 across</td></tr>
                <tr><td style={{ whiteSpace: "nowrap" }}>y = ¼x</td><td>¼</td><td>(0, 0)</td><td>Gentle climb through the origin</td></tr>
                <tr><td style={{ whiteSpace: "nowrap" }}>y = 6 − 5x</td><td>−5</td><td>(0, 6)</td><td>Falls steeply (the order is swapped)</td></tr>
              </tbody>
            </table>
          </div>
          <p className="pg-intro">Need to work out a gradient first? Start with <a href="/maths/gradient">how to find the gradient of a line</a>.</p>
        </div>
      </section>

      <section id="sketch" className="tb-section" aria-labelledby="h-sketch">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-sketch" className="tb-h2 pg-h2">How to sketch a line from y = mx + c</h2>
          <MathMd md={R`Two points fix a straight line, so find two and stop.

1. Plot the $y$-intercept, $(0, c)$.
2. Write the gradient as a fraction. The bottom is how far to go **right**, the top is how far to go **up** (or down if it's negative).
3. Mark the second point, then rule a line through both and past them.
4. Label the line with its equation and both intercepts.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a whole number gradient</p>
            <MathMd md={R`Sketch $y = 2x - 4$.

The $y$-intercept is $(0, -4)$. The gradient is $2 = \dfrac{2}{1}$, so go $1$ right and $2$ up to reach $(1, -2)$.

For the $x$-intercept, let $y = 0$:
$$0 = 2x - 4$$
$$2x = 4$$
$$x = 2$$

Rule the line through $(0, -4)$ and $(1, -2)$. It should cross the $x$-axis at $(2, 0)$, which is a good check.`} />
            <LinePlot m={2} c={-4} points={[{ x: 0, y: -4, label: "(0, −4)" }, { x: 1, y: -2, label: "(1, −2)" }, { x: 2, y: 0, label: "(2, 0)" }]} tri={{ x1: 0, y1: -4, x2: 1, y2: -2 }} label="Graph of y = 2x − 4 through (0, −4), (1, −2) and (2, 0), with the run of 1 and rise of 2 shown dashed" />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a negative fraction gradient</p>
            <MathMd md={R`Sketch $y = -\dfrac{2}{3}x + 4$.

Start at $(0, 4)$. The gradient $-\dfrac{2}{3}$ means $3$ right and $2$ **down**, which lands on $(3, 2)$. Do it again and you reach $(6, 0)$, the $x$-intercept.

Put the minus sign with the $2$ only. If you go $3$ *left* and $2$ down, you get a line that climbs.`} />
            <LinePlot m={-2 / 3} c={4} points={[{ x: 0, y: 4, label: "(0, 4)" }, { x: 3, y: 2, label: "(3, 2)" }, { x: 6, y: 0, label: "(6, 0)" }]} tri={{ x1: 0, y1: 4, x2: 3, y2: 2 }} label="Graph of y = −2/3 x + 4 through (0, 4), (3, 2) and (6, 0), with the run of 3 and fall of 2 shown dashed" />
          </div>
        </div>
      </section>

      <section id="intercepts" className="tb-section" aria-labelledby="h-intercepts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-intercepts" className="tb-h2 pg-h2">The intercept method, for equations like 3x + 4y = 12</h2>
          <MathMd md={R`When $x$ and $y$ are on the same side, you don't have to rearrange. Each intercept has a zero in it, so let one letter be $0$ and solve for the other.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 3: both intercepts</p>
            <MathMd md={R`Sketch $3x + 4y = 12$.

**$x$-intercept:** let $y = 0$.
$$3x = 12, \quad x = 4$$

**$y$-intercept:** let $x = 0$.
$$4y = 12, \quad y = 3$$

Plot $(4, 0)$ and $(0, 3)$ and rule the line through them. Rearranging gives $y = -\dfrac{3}{4}x + 3$, so the line should fall, and it does.`} />
            <LinePlot m={-0.75} c={3} points={[{ x: 4, y: 0, label: "(4, 0)" }, { x: 0, y: 3, label: "(0, 3)" }]} label="Graph of 3x + 4y = 12 through (4, 0) and (0, 3)" />
          </div>
          <MathMd md={R`The method breaks down when the line goes through the origin, like $2x - y = 0$, because both intercepts are the same point $(0, 0)$. Substitute any other value, such as $x = 1$, to get a second point.`} />
        </div>
      </section>

      <section id="checker" className="tb-section" aria-labelledby="h-checker">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-checker" className="tb-h2 pg-h2">Straight line graph checker</h2>
          <p className="pg-intro">Choose what your question gives you. You’ll get the equation, both intercepts, the graph and the working.</p>
          <LineGraphCalc placement="concept_straight_line_graphs_calc" />
        </div>
      </section>

      <section id="equation" className="tb-section" aria-labelledby="h-equation">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-equation" className="tb-h2 pg-h2">How to find the equation of a line</h2>
          <MathMd md={R`Find $m$, then find $c$, then write $y = mx + c$. How you find $c$ depends on what you're given.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 4: from a graph</p>
            <MathMd md={R`A line crosses the $y$-axis at $5$ and passes through $(4, -3)$. Find its equation.

You can see $c = 5$ straight away. The gradient from $(0, 5)$ to $(4, -3)$ is
$$m = \frac{-3 - 5}{4 - 0} = \frac{-8}{4} = -2$$

The equation is $y = -2x + 5$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 5: from two points, without seeing the y-intercept</p>
            <MathMd md={R`Find the equation of the line through $(-3, -1)$ and $(6, 5)$.

**Gradient:**
$$m = \frac{5 - (-1)}{6 - (-3)} = \frac{6}{9} = \frac{2}{3}$$

**Find $c$:** put one point into $y = \dfrac{2}{3}x + c$. Using $(6, 5)$:
$$5 = \frac{2}{3} \times 6 + c$$
$$5 = 4 + c$$
$$c = 1$$

The equation is $y = \dfrac{2}{3}x + 1$.

**Check with the other point:** when $x = -3$, $y = \dfrac{2}{3} \times (-3) + 1 = -2 + 1 = -1$ ✓`} />
          </div>
          <MathMd md={R`Always check with the point you *didn't* use. The one you substituted will work even if your gradient is wrong.`} />
        </div>
      </section>

      <section id="special" className="tb-section" aria-labelledby="h-special">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-special" className="tb-h2 pg-h2">Horizontal, vertical and parallel lines</h2>
          <MathMd md={R`- **$y = 3$** is horizontal. Its gradient is $0$, and every point on it is at height $3$.
- **$x = -2$** is vertical. Its gradient is undefined, so there is no $y = mx + c$ form.
- **Parallel lines** have the same $m$ and a different $c$. $y = 2x - 4$ and $y = 2x + 7$ never meet.

To remember which is which, list some points. $(-2, 0)$, $(-2, 1)$ and $(-2, 5)$ all fit $x = -2$, and they stack on top of each other.`} />
        </div>
      </section>

      <section id="real" className="tb-section" aria-labelledby="h-real">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-real" className="tb-h2 pg-h2">What m and c mean in a real situation</h2>
          <MathMd md={R`In word problems, $c$ is the starting amount and $m$ is the change for each extra unit.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 6: a burning candle</p>
            <MathMd md={R`A candle is $24$ cm tall and burns down $1.5$ cm every hour. Write an equation for its height $h$ after $t$ hours, and find when it burns out.

It starts at $24$, so $c = 24$. The height drops, so the gradient is negative: $m = -1.5$.
$$h = -1.5t + 24$$

It burns out when $h = 0$:
$$0 = -1.5t + 24$$
$$1.5t = 24$$
$$t = 16$$

The candle lasts $16$ hours. On a graph, $24$ is the vertical intercept and $16$ is the horizontal intercept. The line stops there, because time after that (or a negative height) makes no sense.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Reading $m$ and $c$ by position.** In $y = 6 - 5x$ the gradient is $-5$, not $6$. The gradient is whatever multiplies $x$, sign included.
- **Reading them before $y$ is on its own.** In $2y = 6x + 8$ the gradient isn't $6$. Divide everything by $2$ first: $y = 3x + 4$, so $m = 3$ and $c = 4$.
- **Plotting $c$ on the $x$-axis.** The line $y = 2x - 4$ passes through $(0, -4)$, not $(-4, 0)$.
- **Swapping rise and run.** For $m = \dfrac{2}{3}$, go $3$ across and $2$ up. Going $2$ across and $3$ up draws a gradient of $\dfrac{3}{2}$.
- **Mixing up the intercepts.** Let $y = 0$ to find where the line crosses the $x$-axis, and $x = 0$ for the $y$-axis. It feels backwards, so write the $0$ down.
- **Leaving out $x$.** "$y = 2 + 5$" isn't a line's equation. After finding $m = 2$ and $c = 5$, write $y = 2x + 5$.
- **Stopping the line at the two points.** Rule it past both, unless the question is about a real situation with a start and an end.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one on grid paper before you open the answer. You can check your line with the graph checker above.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a linear graph wrong? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Straight line graphs by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-tables-of-values", text: "Tables of values and plotting points, where straight line patterns first show up." },
              { slug: "year-8-linear-equations", text: "Graphing linear relations and reading the gradient and y-intercept." },
              { slug: "year-9-linear-equations", text: "Sketching lines from y = mx + c and ax + by = c, and finding where two lines meet." },
              { slug: "year-10-coordinate-geometry", text: "Equations of parallel and perpendicular lines." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
