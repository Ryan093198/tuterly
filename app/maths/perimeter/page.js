import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import PerimeterCalc from "@/components/maths/PerimeterCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: perimeter of rectangles, triangles,
// regular polygons and composite shapes, and finding a missing side.
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator test case was recomputed by script before publishing.

const PATH = "/maths/perimeter";
const TITLE = "How to Find the Perimeter of a Shape: Rectangles, Triangles and Composite Shapes (Calculator) | Tuterly";
const DESCRIPTION =
  "How to find the perimeter of rectangles, triangles, regular polygons and L-shapes, and how to find a missing side, with worked examples and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is perimeter?", a: "Perimeter is the total distance around the outside of a flat shape. Imagine walking around the edge of a paddock and measuring how far you went. It is a length, so it is measured in mm, cm, m or km." },
  { q: "How do you find the perimeter of a rectangle?", a: "Add the length and the width, then double it: P = 2(l + w). A rectangle 14 cm long and 9.5 cm wide has a perimeter of 2 × (14 + 9.5) = 2 × 23.5 = 47 cm. For a square, multiply one side by 4." },
  { q: "How do you find a missing side when you know the perimeter?", a: "Add the sides you know and take that total away from the perimeter. For a rectangle, halve the perimeter first (that gives one length plus one width) and take away the side you know. A rectangle with perimeter 56 cm and length 17 cm has width 28 − 17 = 11 cm." },
  { q: "Do you count the lines inside a composite shape?", a: "No. Perimeter only goes around the outside edge. If a shape is made from a rectangle and a semicircle, the line where they join is inside the shape and isn’t part of the perimeter." },
  { q: "What units is perimeter measured in?", a: "Ordinary length units: mm, cm, m or km. Not square units. Square units (cm², m²) are for area. Make sure every side is in the same unit before you add them." },
  { q: "Is perimeter the same as area?", a: "No. Perimeter is the distance around the edge; area is the amount of flat space inside. Two shapes can have the same perimeter and different areas: a 5 m by 5 m square and a 9 m by 1 m rectangle both have a perimeter of 20 m, but their areas are 25 m² and 9 m²." },
  { q: "What year level learns perimeter?", a: "Perimeter starts in primary school. In the Victorian Curriculum 2.0, Year 5 solves practical perimeter problems (VC2M5M02), Year 7 uses it alongside the area formulas, and Year 8 solves problems with the perimeter of irregular and composite shapes, including parts of circles (VC2M8M01). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the perimeter of a square with sides of $8.5$ cm.`, a: R`$4 \times 8.5 = 34$ cm` },
  { q: R`A rectangular school vegetable garden is $23$ m long and $15$ m wide. Find its perimeter.`, a: R`$2 \times (23 + 15) = 2 \times 38 = 76$ m` },
  { q: R`A triangle has sides $6$ cm, $8$ cm and $10$ cm. Find its perimeter.`, a: R`$6 + 8 + 10 = 24$ cm` },
  { q: R`The floor of a gazebo is a regular octagon with sides of $3.2$ m. Find its perimeter.`, a: R`$8 \times 3.2 = 25.6$ m` },
  { q: R`A rectangle has a perimeter of $90$ cm and a width of $18$ cm. Find its length.`, a: R`Half the perimeter: $45$ cm. Length $= 45 - 18 = 27$ cm` },
  { q: R`A square has a perimeter of $62$ cm. How long is each side?`, a: R`$62 \div 4 = 15.5$ cm` },
  { q: R`An equilateral triangle has a perimeter of $39$ mm. How long is each side?`, a: R`$39 \div 3 = 13$ mm` },
  { q: R`An L-shaped garden bed has a bottom edge of $8$ m and a left edge of $6$ m. Going clockwise from the top-left corner, the other sides are $3$ m, $2$ m, $5$ m and $4$ m. Find its perimeter.`, a: R`$8 + 6 + 3 + 2 + 5 + 4 = 28$ m. Check: $3 + 5 = 8$ and $2 + 4 = 6$, and $2(8 + 6) = 28$ ✓` },
  { q: R`A rectangular paddock is $120$ m by $75$ m. It needs fencing all the way round except for a $4$ m gate. Fencing costs $\$18.50$ per metre. Find the cost.`, a: R`Fence $= 2(120 + 75) - 4 = 386$ m. Cost $= 386 \times 18.50 = \$7141$` },
  { q: R`Find the perimeter of a semicircle with a diameter of $10$ cm, to $2$ decimal places.`, a: R`Curved part $= \tfrac{1}{2} \times \pi \times 10 = 5\pi \approx 15.708$. Perimeter $= 10 + 5\pi \approx 25.71$ cm` },
  { q: R`A photo frame is $1.2$ m long and $45$ cm wide. Find its perimeter in centimetres.`, a: R`$1.2$ m $= 120$ cm. $2 \times (120 + 45) = 330$ cm` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Perimeter", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="How to find the perimeter of a shape"
      lead="Perimeter is the distance all the way around the outside of a shape. For most shapes you just add the sides, but the marks are lost on the details: sides nobody labelled, units that don’t match, and lines inside a composite shape that shouldn’t be counted. Here are the formulas, the method for L-shapes and missing sides, and a calculator that shows every step."
      quickAnswer="Add the lengths of every side around the outside. For a rectangle, P = 2(l + w): a 14 cm by 9.5 cm rectangle has P = 2 × 23.5 = 47 cm. For a square or any regular polygon, multiply one side by the number of sides. Perimeter is in length units (cm, m), never square units."
      toc={[
        ["what", "What perimeter is"],
        ["formulas", "Perimeter formulas"],
        ["basic", "Rectangles and triangles"],
        ["calculator", "Calculator"],
        ["composite", "Composite and L-shapes"],
        ["missing", "Finding a missing side"],
        ["curved", "Shapes with curved edges"],
        ["vs-area", "Perimeter vs area"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a perimeter question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_perimeter"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Perimeter: common questions"
      links={[
        { href: "/worksheets/year-7-area-perimeter", label: "Year 7 area and perimeter worksheets" },
        { href: "/worksheets/year-8-area-perimeter", label: "Year 8 area and perimeter worksheets (composite shapes)" },
        { href: "/worksheets/area-and-perimeter", label: "Area and perimeter worksheets, Years 7 to 10" },
        { href: "/maths-tests/year-8/measurement-and-pythagoras-theorem", label: "Year 8 measurement topic test" },
        { href: "/maths/circumference-of-a-circle", label: "How to find the circumference of a circle" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Missed a side on a perimeter question?"
      finalText="Snap it with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What perimeter is</h2>
          <MathMd md={R`The **perimeter** of a two-dimensional shape is the total length of its boundary: the distance you would travel walking once around the outside edge. Fencing a yard, putting skirting boards around a room or edging a garden bed are all perimeter problems.

Because perimeter is a length, its units are mm, cm, m or km. Area uses square units like cm² and m², so if your perimeter answer has a little $2$ on it, something has gone wrong.`} />
        </div>
      </section>

      <section id="formulas" className="tb-section" aria-labelledby="h-formulas">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formulas" className="tb-h2 pg-h2">Perimeter formulas</h2>
          <MathMd md={R`| Shape | Perimeter | Why |
|---|---|---|
| Square, side $s$ | $P = 4s$ | four equal sides |
| Rectangle, length $l$, width $w$ | $P = 2(l + w)$ or $2l + 2w$ | two lengths and two widths |
| Triangle, sides $a$, $b$, $c$ | $P = a + b + c$ | add the three sides |
| Regular polygon, $n$ sides of length $s$ | $P = n \times s$ | $n$ equal sides |
| Circle, diameter $d$ | $C = \pi d$ | called the circumference |
| Any other shape | add every outside edge | the definition of perimeter |

The formulas are shortcuts for “add the sides”. If you forget one, adding all the sides still works.`} />
        </div>
      </section>

      <section id="basic" className="tb-section" aria-labelledby="h-basic">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-basic" className="tb-h2 pg-h2">Perimeter of rectangles and triangles</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: a rectangle with a decimal side</p>
            <MathMd md={R`A rectangular placemat is $14$ cm long and $9.5$ cm wide. Find its perimeter.

1. Add one length and one width: $14 + 9.5 = 23.5$ cm
2. Double it, because there are two of each: $2 \times 23.5 = 47$ cm

Check by adding all four sides: $14 + 9.5 + 14 + 9.5 = 47$ cm ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: an isosceles triangle</p>
            <MathMd md={R`An isosceles triangle has two equal sides of $8$ cm and a base of $5$ cm. Find its perimeter.

The diagram might only label one of the equal sides, but both count. The tick marks on the sides show which are equal.

$$P = 8 + 8 + 5 = 21 \text{ cm}$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: mixed units</p>
            <MathMd md={R`A rectangular paddock is $0.8$ km long and $350$ m wide. How much fencing goes around it, in metres?

1. Put both sides in metres first: $0.8$ km $= 0.8 \times 1000 = 800$ m
2. $P = 2(800 + 350) = 2 \times 1150 = 2300$ m, which is $2.3$ km

Adding $0.8 + 350$ straight away would give nonsense, so always check the units match.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Perimeter calculator</h2>
          <p className="pg-intro">Find the perimeter of a rectangle, triangle, regular polygon or any straight-sided shape from its sides, or work backwards to a missing side. It checks that the sides can actually make the shape, and shows the working.</p>
          <PerimeterCalc placement="concept_perimeter_calc" />
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Perimeter of composite and L-shapes</h2>
          <MathMd md={R`A **composite shape** is made of simpler shapes joined together. Diagrams of L-shapes and steps often leave some sides unlabelled on purpose. Find them from the sides opposite: the total width across the top must equal the total width across the bottom, and the same for the heights.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: an L-shaped deck</p>
            <svg className="mx-tri" viewBox="-14 0 274 215" role="img" aria-label="An L-shaped deck. The bottom edge is 12 m and the left edge is 10 m. The top edge is 5 m. From the end of the top edge a side of unknown length a goes down, then a side of unknown length b goes right, then a 6 m side goes down to the bottom right corner.">
              <path d="M40 30 H115 V90 H220 V180 H40 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <text x="77" y="22" textAnchor="middle">5 m</text>
              <text x="32" y="110" textAnchor="end">10 m</text>
              <text x="130" y="202" textAnchor="middle">12 m</text>
              <text x="228" y="140">6 m</text>
              <text x="123" y="65">a</text>
              <text x="167" y="82" textAnchor="middle">b</text>
            </svg>
            <MathMd md={R`Find the perimeter of the deck.

1. **Width.** The bottom is $12$ m. Across the top, $5 + b = 12$, so $b = 7$ m.
2. **Height.** The left side is $10$ m. Down the right, $a + 6 = 10$, so $a = 4$ m.
3. **Add every outside edge**, going around once: $12 + 10 + 5 + 4 + 7 + 6 = 44$ m

Nice check: an L-shape made by cutting a corner out of a rectangle has the same perimeter as the full rectangle, $2(12 + 10) = 44$ m ✓. The cut-out sides just move the edge inwards.`} />
          </div>
        </div>
      </section>

      <section id="missing" className="tb-section" aria-labelledby="h-missing">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-missing" className="tb-h2 pg-h2">Finding a missing side from the perimeter</h2>
          <MathMd md={R`Work backwards: take the sides you know away from the perimeter. For a rectangle, halve the perimeter first, because half the perimeter is exactly one length plus one width.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5: the width of a rectangle</p>
            <MathMd md={R`A rectangle has a perimeter of $56$ cm and a length of $17$ cm. Find its width.

1. Half the perimeter: $56 \div 2 = 28$ cm, which is one length plus one width.
2. Width $= 28 - 17 = 11$ cm

Check: $2(17 + 11) = 2 \times 28 = 56$ cm ✓

Using algebra: $2(17 + w) = 56$, so $17 + w = 28$ and $w = 11$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6: a regular hexagon</p>
            <MathMd md={R`A garden path edging piece is a regular hexagon with a perimeter of $27$ cm. How long is each side?

A regular hexagon has $6$ equal sides, so each side is $27 \div 6 = 4.5$ cm.`} />
          </div>
        </div>
      </section>

      <section id="curved" className="tb-section" aria-labelledby="h-curved">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-curved" className="tb-h2 pg-h2">Shapes with curved edges</h2>
          <MathMd md={R`For a curved edge that is part of a circle, use the circumference $C = \pi d$ and take the right fraction of it. A semicircle’s curved edge is half of $\pi d$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 7: a garden bed with a rounded end</p>
            <svg className="mx-tri" viewBox="0 0 250 170" role="img" aria-label="A garden bed made of a rectangle 6 m long and 4 m wide, with a semicircle on its right-hand 4 m end. The join between the rectangle and the semicircle is shown dashed.">
              <path d="M50 40 H180 A50 50 0 0 1 180 140 H50 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <line x1="180" y1="40" x2="180" y2="140" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="115" y="30" textAnchor="middle">6 m</text>
              <text x="42" y="95" textAnchor="end">4 m</text>
              <text x="115" y="160" textAnchor="middle">6 m</text>
            </svg>
            <MathMd md={R`A garden bed is a $6$ m by $4$ m rectangle with a semicircle on one $4$ m end. Find its perimeter to $2$ decimal places.

1. **Straight edges** around the outside: $6 + 4 + 6 = 16$ m. The dashed $4$ m line is inside the shape, so it doesn’t count.
2. **Curved edge**: half a circle with diameter $4$ m: $\tfrac{1}{2} \times \pi \times 4 = 2\pi \approx 6.283$ m
3. **Total**: $16 + 2\pi \approx 22.28$ m

Keep $\pi$ on your calculator until the last step, then round.`} />
          </div>
        </div>
      </section>

      <section id="vs-area" className="tb-section" aria-labelledby="h-vs-area">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-vs-area" className="tb-h2 pg-h2">Perimeter vs area</h2>
          <MathMd md={R`Perimeter measures the edge; area measures the space inside. Shapes with the same perimeter can have very different areas. Each rectangle below has a perimeter of $20$ m:

| Rectangle | Perimeter | Area |
|---|---|---|
| $9$ m by $1$ m | $20$ m | $9$ m² |
| $6$ m by $4$ m | $20$ m | $24$ m² |
| $5$ m by $5$ m | $20$ m | $25$ m² |

For a fixed perimeter, the closer a rectangle is to a square, the bigger its area. That’s why a question about fencing (perimeter) and a question about lawn seed (area) can use the same yard and give different answers.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Adding only the labelled sides.** A rectangle labelled $14$ and $9.5$ has four sides, not two. Use $2(l + w)$, or tick each side as you add it.
- **Missing the unlabelled sides of an L-shape.** Work them out from the opposite sides before you add.
- **Counting a line inside the shape.** Where two shapes join, that edge isn’t on the outside.
- **Mixing units.** Change everything to one unit first: $1.2$ m and $45$ cm become $120$ cm and $45$ cm.
- **Writing square units.** Perimeter is cm or m, not cm² or m².
- **Mixing up perimeter and area.** For a $6$ by $4$ rectangle, $6 \times 4 = 24$ is the area. The perimeter is $6 + 4 + 6 + 4 = 20$.
- **Using the whole circumference for a semicircle.** Half the circle means half of $\pi d$, plus the straight diameter if it is on the outside.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Sketch the shape and label every side before you add.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks for forgetting the unlabelled sides? Snap the question and fix that step for good." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Perimeter by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-area-perimeter", text: "Perimeter of rectangles, squares and simple compound shapes alongside the area formulas." },
              { slug: "year-7-circles", text: "Circumference, the perimeter of a circle, using pi." },
              { slug: "year-8-area-perimeter", text: "Perimeter of irregular and composite shapes, including semicircles and quarter circles." },
              { slug: "year-8-pythagoras", text: "Finding a missing slanted side with Pythagoras before adding it to the perimeter." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
