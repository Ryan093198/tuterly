import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import CircleEquationCalc from "@/components/maths/CircleEquationCalc";
import CirclePlot from "@/components/maths/CirclePlot";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: the equation of a circle, reading the centre
// and radius, writing the equation, and completing the square from expanded
// form. Built by the daily page task (Dec 2026); not yet read by Ryan, so
// it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer
// and checker case was recomputed by script before publishing. Area and
// circumference are covered by their own pages.

const PATH = "/maths/equation-of-a-circle";
const TITLE = "Equation of a Circle: Centre, Radius and Graph | Tuterly";
const DESCRIPTION =
  "How to read the centre and radius from the equation of a circle, write the equation yourself and complete the square. Examples and a free graph checker.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the equation of a circle?", a: "A circle with centre (h, k) and radius r has the equation (x − h)² + (y − k)² = r². If the centre is the origin, h and k are both 0 and it shortens to x² + y² = r². Every point on the circle makes the equation true, and no other point does." },
  { q: "How do you find the centre and radius from the equation?", a: "Read the centre from the brackets with the signs flipped, then take the square root of the number on the right. For (x + 6)² + (y − 1)² = 64, the centre is (−6, 1) and the radius is √64 = 8." },
  { q: "Why do the signs flip?", a: "The bracket is x minus the centre’s x-coordinate. When you see x + 6, it is really x − (−6), so the centre is at −6. Another way to see it: the centre is the point that makes both brackets equal 0, and x + 6 = 0 when x = −6." },
  { q: "How do you find the centre when the equation is expanded?", a: "Group the x terms and the y terms, move the number to the other side, then complete the square for each letter. As a quick check, in x² + y² + Dx + Ey + F = 0 the centre is always at (−D/2, −E/2)." },
  { q: "Is a circle a function?", a: "No. Most x-values inside the circle match two y-values, one on the top half and one on the bottom half, so a vertical line can cut it twice. Each half is a function on its own: y = √(r² − x²) is the top half of x² + y² = r², and y = −√(r² − x²) is the bottom half." },
  { q: "Can the radius be a surd?", a: "Yes. If the right side is not a perfect square, leave the radius in exact form. For x² + y² = 12 the radius is √12 = 2√3, which is about 3.46. Use the decimal to sketch the circle and the surd for your answer, unless the question asks for decimal places." },
  { q: "What year level learns the equation of a circle?", a: "In the Victorian Curriculum 2.0, Year 10 students connect circle equations with their graphs (VC2M10A11). Moving the centre and sketching transformed circles sits in the optional Year 10A content (VC2M10AA05). Schools order these topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`State the centre and radius of $x^2 + y^2 = 81$.`, a: R`Centre $(0, 0)$, radius $\sqrt{81} = 9$` },
  { q: R`State the centre and radius of $(x + 5)^2 + (y - 1)^2 = 49$.`, a: R`Centre $(-5, 1)$, radius $7$` },
  { q: R`State the centre and the exact radius of $x^2 + (y - 4)^2 = 18$.`, a: R`Centre $(0, 4)$, radius $\sqrt{18} = 3\sqrt{2}$ (about $4.24$)` },
  { q: R`Write the equation of the circle with centre $(0, 0)$ and radius $11$.`, a: R`$x^2 + y^2 = 121$` },
  { q: R`Write the equation of the circle with centre $(-2, -7)$ and radius $\sqrt{5}$.`, a: R`$(x + 2)^2 + (y + 7)^2 = 5$` },
  { q: R`A circle has centre $(4, 1)$ and passes through $(-1, 13)$. Find its equation.`, a: R`$r^2 = (-1 - 4)^2 + (13 - 1)^2 = 25 + 144 = 169$, so $(x - 4)^2 + (y - 1)^2 = 169$` },
  { q: R`The points $(-3, -2)$ and $(5, 4)$ are the ends of a diameter. Find the equation of the circle.`, a: R`The centre is the midpoint, $(1, 1)$. $r^2 = (5 - 1)^2 + (4 - 1)^2 = 16 + 9 = 25$, so $(x - 1)^2 + (y - 1)^2 = 25$` },
  { q: R`Does the point $(2, -6)$ lie on $x^2 + y^2 = 40$?`, a: R`$2^2 + (-6)^2 = 4 + 36 = 40$. Yes, it does.` },
  { q: R`Where does $(x - 2)^2 + (y - 5)^2 = 9$ cross the axes?`, a: R`**$y$-axis:** $x = 0$ gives $4 + (y - 5)^2 = 9$, so $y = 5 \pm \sqrt{5}$, about $7.24$ and $2.76$. **$x$-axis:** $y = 0$ gives $(x - 2)^2 = 9 - 25 = -16$, which is impossible, so it never crosses the $x$-axis.` },
  { q: R`Find the centre and radius of $x^2 + y^2 - 12x + 6y + 20 = 0$.`, a: R`$(x - 6)^2 + (y + 3)^2 = -20 + 36 + 9 = 25$. Centre $(6, -3)$, radius $5$` },
  { q: R`Find the centre and radius of $x^2 + y^2 + 4y - 21 = 0$.`, a: R`There is no $x$ term, so only complete the square for $y$: $x^2 + (y + 2)^2 = 21 + 4 = 25$. Centre $(0, -2)$, radius $5$` },
  { q: R`Describe the graph of $y = \sqrt{16 - x^2}$, and give its domain and range.`, a: R`Squaring gives $x^2 + y^2 = 16$, but the square root is never negative, so it is the **top half** of a circle with centre $(0, 0)$ and radius $4$. Domain $-4 \leq x \leq 4$, range $0 \leq y \leq 4$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Equation of a circle", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="The equation of a circle"
      lead="A circle is every point that sits the same distance from its centre. Its equation says exactly that, using Pythagoras’ theorem. Once you can see the centre and radius hiding in it, sketching takes a few seconds. This page covers reading the equation, writing it from what you’re given, and untangling the expanded version."
      quickAnswer="A circle with centre (h, k) and radius r has the equation (x − h)² + (y − k)² = r². To read one, flip the signs in the brackets to get the centre and take the square root of the right side to get the radius. So (x − 3)² + (y + 2)² = 16 has centre (3, −2) and radius 4."
      toc={[
        ["why", "Where the equation comes from"],
        ["read", "Reading the centre and radius"],
        ["intercepts", "Intercepts, domain and range"],
        ["checker", "Circle checker"],
        ["write", "Writing the equation"],
        ["expanded", "Expanded form"],
        ["inside", "Inside, on or outside"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a circle question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_equation_of_a_circle"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Equation of a circle: common questions"
      links={[
        { href: "/worksheets/year-10-parabolas-circles-exponentials", label: "Year 10 parabolas, circles and exponentials worksheets" },
        { href: "/maths/distance-between-two-points", label: "Distance between two points" },
        { href: "/maths/midpoint-formula", label: "Midpoint formula (for diameter questions)" },
        { href: "/maths/quadratic-equations", label: "Completing the square and quadratic equations" },
        { href: "/maths/area-of-a-circle", label: "Area of a circle" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a circle graph?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="why" className="tb-section" aria-labelledby="h-why">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-why" className="tb-h2 pg-h2">Where the equation comes from</h2>
          <MathMd md={R`Take a circle centred at the origin with radius $5$, and pick a point on it, say $(3, 4)$. Walk $3$ across and $4$ up from the centre and you have drawn a right-angled triangle with the radius as its hypotenuse. Pythagoras' theorem gives
$$3^2 + 4^2 = 5^2$$

The same is true for **any** point $(x, y)$ on that circle, so $x^2 + y^2 = 25$.`} />
          <CirclePlot r={5} points={[{ x: 0, y: 0, label: "(0, 0)", at: "tl" }, { x: 3, y: 4, label: "(3, 4)", at: "tr" }]} radiusTo={{ x: 3, y: 4 }} radiusLabel="5" label="Circle x² + y² = 25 with centre (0, 0) and a radius of 5 drawn to the point (3, 4)" />
          <MathMd md={R`If the centre moves to $(h, k)$, the distances across and up are measured from there instead. They become $x - h$ and $y - k$:`} />
          <div className="mx-formula"><MathMd md={R`$$(x - h)^2 + (y - k)^2 = r^2$$`} /></div>
          <p className="pg-intro">It is the <a href="/maths/distance-between-two-points">distance formula</a> with the square root removed.</p>
        </div>
      </section>

      <section id="read" className="tb-section" aria-labelledby="h-read">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-read" className="tb-h2 pg-h2">How to read the centre and radius</h2>
          <MathMd md={R`1. **Centre:** ask what makes each bracket equal $0$. That flips the sign you see.
2. **Radius:** take the square root of the number on the right.
3. **Sketch:** plot the centre, count the radius right, left, up and down, and join those four points with a smooth curve.`} />
          <div className="mx-table">
            <table style={{ minWidth: 0 }}>
              <thead>
                <tr><th>Equation</th><th>Centre</th><th>Radius</th></tr>
              </thead>
              <tbody>
                <tr><td>x² + y² = 36</td><td>(0, 0)</td><td>6</td></tr>
                <tr><td>(x − 7)² + y² = 4</td><td>(7, 0)</td><td>2</td></tr>
                <tr><td>(x + 1)² + (y + 8)² = 100</td><td>(−1, −8)</td><td>10</td></tr>
                <tr><td>x² + (y − 5)² = 12</td><td>(0, 5)</td><td>2√3</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: sketch a circle that isn’t at the origin</p>
            <MathMd md={R`Sketch $(x - 3)^2 + (y + 2)^2 = 16$.

**Centre:** $x - 3 = 0$ when $x = 3$, and $y + 2 = 0$ when $y = -2$. The centre is $(3, -2)$.

**Radius:** $r = \sqrt{16} = 4$.

**Four points:** go $4$ each way from the centre.
- Right and left: $(7, -2)$ and $(-1, -2)$
- Up and down: $(3, 2)$ and $(3, -6)$

Join them with a smooth curve and label the centre.`} />
            <CirclePlot h={3} k={-2} r={4} points={[{ x: 3, y: -2, label: "(3, −2)", at: "tr" }, { x: 7, y: -2, label: "(7, −2)", at: "bl" }, { x: -1, y: -2, label: "(−1, −2)", at: "tl" }, { x: 3, y: 2, label: "(3, 2)", at: "tr" }, { x: 3, y: -6, label: "(3, −6)", at: "br" }]} label="Circle (x − 3)² + (y + 2)² = 16 with centre (3, −2), passing through (7, −2), (−1, −2), (3, 2) and (3, −6)" />
          </div>
        </div>
      </section>

      <section id="intercepts" className="tb-section" aria-labelledby="h-intercepts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-intercepts" className="tb-h2 pg-h2">Intercepts, domain and range</h2>
          <MathMd md={R`Some questions want the exact places where the circle crosses the axes. Put $y = 0$ for the $x$-intercepts and $x = 0$ for the $y$-intercepts, then solve.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 2: intercepts of the circle above</p>
            <MathMd md={R`Find where $(x - 3)^2 + (y + 2)^2 = 16$ crosses each axis.

**$x$-axis**, $y = 0$:
$$(x - 3)^2 + 4 = 16$$
$$(x - 3)^2 = 12$$
$$x = 3 \pm 2\sqrt{3}$$

That is about $6.46$ and $-0.46$.

**$y$-axis**, $x = 0$:
$$9 + (y + 2)^2 = 16$$
$$(y + 2)^2 = 7$$
$$y = -2 \pm \sqrt{7}$$

That is about $y = 0.65$ and $y = -4.65$. Both pairs match the sketch.`} />
          </div>
          <MathMd md={R`If you end up with a square equal to a **negative** number, the circle misses that axis. If it equals $0$, the circle just touches it.

The **domain** is everything from the far left to the far right, and the **range** is everything from the bottom to the top. For this circle:
- domain: $3 - 4 \leq x \leq 3 + 4$, so $-1 \leq x \leq 7$
- range: $-2 - 4 \leq y \leq -2 + 4$, so $-6 \leq y \leq 2$`} />
        </div>
      </section>

      <section id="checker" className="tb-section" aria-labelledby="h-checker">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-checker" className="tb-h2 pg-h2">Circle equation checker</h2>
          <p className="pg-intro">Pick what your question gives you. You’ll get the equation, the centre and radius, the graph and the working.</p>
          <CircleEquationCalc placement="concept_equation_of_a_circle_calc" />
        </div>
      </section>

      <section id="write" className="tb-section" aria-labelledby="h-write">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-write" className="tb-h2 pg-h2">How to write the equation of a circle</h2>
          <MathMd md={R`You need two things: the centre and $r^2$. If they aren't given, work them out from the points you have.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 3: the centre and a point on the circle</p>
            <MathMd md={R`A circle has centre $(-1, 3)$ and passes through $(1, 7)$. Find its equation.

The radius is the distance between those points, so
$$r^2 = (1 - (-1))^2 + (7 - 3)^2$$
$$r^2 = 2^2 + 4^2 = 20$$

Put the centre and $r^2$ in:
$$(x + 1)^2 + (y - 3)^2 = 20$$

You never had to find $r$ itself. The equation wants $r^2$, so stop at $20$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: the ends of a diameter</p>
            <MathMd md={R`A diameter runs from $(-2, 3)$ to $(4, 1)$. Find the equation of the circle.

**Centre:** the middle of the diameter.
$$\left(\frac{-2 + 4}{2}, \frac{3 + 1}{2}\right) = (1, 2)$$

**Radius squared:** measure from the centre to either end. Using $(4, 1)$:
$$r^2 = (4 - 1)^2 + (1 - 2)^2$$
$$r^2 = 9 + 1 = 10$$

The equation is $(x - 1)^2 + (y - 2)^2 = 10$.

**Check with the other end:** $(-2 - 1)^2 + (3 - 2)^2 = 9 + 1 = 10$ ✓`} />
            <CirclePlot h={1} k={2} r={Math.sqrt(10)} points={[{ x: 1, y: 2, label: "(1, 2)", at: "tr" }, { x: -2, y: 3, label: "(−2, 3)", at: "tl" }, { x: 4, y: 1, label: "(4, 1)", at: "tr" }]} radiusTo={{ x: 4, y: 1 }} label="Circle (x − 1)² + (y − 2)² = 10 with centre (1, 2) and the ends of a diameter at (−2, 3) and (4, 1)" />
          </div>
        </div>
      </section>

      <section id="expanded" className="tb-section" aria-labelledby="h-expanded">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-expanded" className="tb-h2 pg-h2">When the equation is expanded (Year 10A)</h2>
          <MathMd md={R`An equation like $x^2 + y^2 + 8x - 2y + 8 = 0$ is still a circle, but the brackets have been multiplied out. Complete the square twice, once for each letter, to get them back.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 5: complete the square to find the centre</p>
            <MathMd md={R`Find the centre and radius of $x^2 + y^2 + 8x - 2y + 8 = 0$.

**Group the letters and move the number:**
$$(x^2 + 8x) + (y^2 - 2y) = -8$$

**Halve and square.** Half of $8$ is $4$, and $4^2 = 16$. Half of $-2$ is $-1$, and $(-1)^2 = 1$. Add both to **both sides**:
$$(x^2 + 8x + 16) + (y^2 - 2y + 1)$$
$$= -8 + 16 + 1 = 9$$

**Factorise:**
$$(x + 4)^2 + (y - 1)^2 = 9$$

Centre $(-4, 1)$, radius $3$.`} />
          </div>
          <MathMd md={R`Two things to watch for:
- **A number in front of $x^2$ and $y^2$.** Divide it out first. $3x^2 + 3y^2 = 48$ becomes $x^2 + y^2 = 16$, with radius $4$. If the two numbers are different, it isn't a circle.
- **Zero or a negative on the right.** $(x - 2)^2 + (y + 3)^2 = 0$ is a single point, and a negative right side means no points at all.`} />
        </div>
      </section>

      <section id="inside" className="tb-section" aria-labelledby="h-inside">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-inside" className="tb-h2 pg-h2">Is a point inside, on or outside the circle?</h2>
          <MathMd md={R`Put the point into the left side and compare it with $r^2$. Less means inside, equal means on the circle, more means outside.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 6: what does the sprinkler reach?</p>
            <MathMd md={R`On a garden plan where each unit is $1$ m, a sprinkler at $(2, 1)$ wets everything within $10$ m. Does the water reach a lemon tree at $(9, 8)$, a tap at $(-6, 7)$ and a letterbox at $(10, -6)$?

The edge of the wet area is $(x - 2)^2 + (y - 1)^2 = 100$.

- **Lemon tree:** $7^2 + 7^2 = 98$, and $98 < 100$, so it is just **inside**.
- **Tap:** $(-8)^2 + 6^2 = 64 + 36 = 100$, so it is **exactly on** the edge.
- **Letterbox:** $8^2 + (-7)^2 = 64 + 49 = 113$, and $113 > 100$, so it is **outside** and stays dry.

The water reaches the tree and the tap.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Copying the signs from the brackets.** The centre of $(x - 3)^2 + (y + 2)^2 = 16$ is $(3, -2)$, not $(-3, 2)$.
- **Using the right side as the radius.** In $x^2 + y^2 = 36$ the radius is $6$, not $36$.
- **Halving instead of taking the square root.** $\sqrt{16}$ is $4$, not $8$.
- **Forgetting to square the radius when you write the equation.** A radius of $7$ goes in as $49$.
- **Squaring a surd radius incorrectly.** If $r = 2\sqrt{3}$, then $r^2 = 4 \times 3 = 12$, not $6$.
- **Using the whole diameter as the radius.** If you find the distance between the ends of a diameter, halve it before you square it.
- **Adding to one side only.** When you complete the square, whatever you add on the left has to go on the right too.
- **Taking the square root of each term.** $x^2 + y^2 = 25$ does not become $x + y = 5$. That is a straight line.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">The first eight are about reading and writing equations. The last four go further, with intercepts, completing the square and semicircles, so they suit Year 10A. Try each one before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a circle question wrong? Snap that one first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Circles and their graphs by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-pythagoras", text: "Pythagoras’ theorem, the idea behind every circle equation." },
              { slug: "year-10-parabolas-circles-exponentials", text: "Matching x² + y² = r² with its graph, alongside parabolas, hyperbolas and exponentials." },
              { slug: "year-10a-non-linear-simultaneous-equations", text: "Finding where a straight line cuts a circle." },
              { slug: "year-10a-circle-theorems", text: "Angles, chords and tangents, the geometry side of circles." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
