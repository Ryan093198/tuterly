import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import ParallelogramAreaCalc from "@/components/maths/ParallelogramAreaCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: area of a parallelogram. Built by the daily
// page task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/area-of-a-parallelogram";
const TITLE = "Area of a Parallelogram: Formula, Worked Examples and Calculator (Years 7 and 8) | Tuterly";
const DESCRIPTION =
  "How to find the area of a parallelogram with A = bh: picking the perpendicular height, missing bases and heights, units, and the slanted side. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the area of a parallelogram?", a: "A = bh, where b is the base and h is the perpendicular height. Multiply the base by the height measured at right angles to it. A parallelogram with a base of 11 cm and a perpendicular height of 6 cm has an area of 66 cm²." },
  { q: "Is the slanted side of a parallelogram the height?", a: "No. The slanted side leans over, so it is always longer than the perpendicular height (unless the parallelogram is a rectangle). The height is the straight-up distance between the base and the opposite side, usually drawn as a dashed line with a right-angle mark." },
  { q: "Why is the area of a parallelogram the same as a rectangle?", a: "Cut the right-angled triangle off one end of the parallelogram and slide it to the other end. The pieces fit together into a rectangle with the same base and the same perpendicular height, and nothing was added or taken away, so the area is still base times height." },
  { q: "How do you find the height of a parallelogram from its area?", a: "Divide the area by the base: h = A ÷ b. If a parallelogram has an area of 84 cm² and a base of 12 cm, its height is 84 ÷ 12 = 7 cm. Check by multiplying back: 12 × 7 = 84." },
  { q: "How do you find the area of a parallelogram from two sides and an angle?", a: "Use A = ab sin θ, where a and b are the two side lengths and θ is the angle between them. This uses trigonometry, so it usually comes up from Year 10. For sides 8 cm and 5 cm with a 30° angle between them, A = 8 × 5 × sin 30° = 40 × 0.5 = 20 cm²." },
  { q: "What year level learns the area of a parallelogram?", a: "In the Victorian Curriculum 2.0, Year 7 students establish the area formulas for rectangles, triangles and parallelograms (VC2M7M01). Year 8 uses them inside composite shapes, and later years use parallelograms in prisms and trigonometry. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the area of a parallelogram with a base of $13$ m and a perpendicular height of $5$ m.`, a: R`$A = 13 \times 5 = 65$ m²` },
  { q: R`Find the area of a parallelogram with a base of $7.2$ cm and a perpendicular height of $3.5$ cm.`, a: R`$A = 7.2 \times 3.5 = 25.2$ cm²` },
  { q: R`A parallelogram has a base of $16$ mm, a slanted side of $10$ mm and a perpendicular height of $9$ mm. Find its area and its perimeter.`, a: R`$A = 16 \times 9 = 144$ mm² (the $10$ mm side isn't used). Perimeter $= 2 \times (16 + 10) = 52$ mm.` },
  { q: R`A parallelogram has an area of $96$ cm² and a base of $12$ cm. Find its perpendicular height.`, a: R`$h = \dfrac{96}{12} = 8$ cm` },
  { q: R`A parallelogram has an area of $52.5$ m² and a perpendicular height of $7$ m. Find its base.`, a: R`$b = \dfrac{52.5}{7} = 7.5$ m` },
  { q: R`A parallelogram has a base of $2.4$ m and a perpendicular height of $80$ cm. Find its area in m² and in cm².`, a: R`In metres: $A = 2.4 \times 0.8 = 1.92$ m². In centimetres: $240 \times 80 = 19\,200$ cm².` },
  { q: R`A parallelogram has a base of $25$ cm. Its slanted side is $17$ cm, and the top edge is shifted $8$ cm along from the bottom edge. Find the height and the area.`, a: R`$h = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$ cm, so $A = 25 \times 15 = 375$ cm²` },
  { q: R`A parallelogram has sides of $15$ cm and $10$ cm. The perpendicular height onto the $15$ cm side is $6$ cm. Find the area, then the perpendicular height onto the $10$ cm side.`, a: R`$A = 15 \times 6 = 90$ cm². Then $h = \dfrac{90}{10} = 9$ cm.` },
  { q: R`A rhombus has sides of $9$ cm and a perpendicular height of $7$ cm. Find its area and its perimeter.`, a: R`A rhombus is a parallelogram: $A = 9 \times 7 = 63$ cm². Perimeter $= 4 \times 9 = 36$ cm.` },
  { q: R`A courtyard shaped like a parallelogram has a base of $8$ m and a perpendicular height of $5.5$ m. Pavers cost $\$45$ per m². How much do the pavers cost?`, a: R`$A = 8 \times 5.5 = 44$ m², so the cost is $44 \times \$45 = \$1980$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Area of a parallelogram", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="How to find the area of a parallelogram"
      lead="A parallelogram is a four-sided shape with two pairs of parallel sides, like a rectangle that has been pushed over. Its area is just as quick to find as a rectangle’s, as long as you use the right height. Below: the formula, why it works, how to ignore the slanted side, how to work back to a missing base or height, and a calculator that shows every step."
      quickAnswer="Area of a parallelogram = base × perpendicular height, or A = bh. The height is measured at right angles to the base, not along the slanted side. For a base of 11 cm and a perpendicular height of 6 cm: A = 11 × 6 = 66 cm². Area is in square units."
      toc={[
        ["formula", "The formula"],
        ["why", "Why it works"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["reverse", "Finding a missing base or height"],
        ["two-heights", "Two bases, two heights"],
        ["slant", "When the height isn’t given"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on an area question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_area_of_a_parallelogram"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Area of a parallelogram: common questions"
      links={[
        { href: "/worksheets/year-7-area-perimeter", label: "Year 7 area and perimeter worksheets" },
        { href: "/worksheets/year-8-area-perimeter", label: "Year 8 area and perimeter worksheets" },
        { href: "/maths/area-of-a-trapezium", label: "Area of a trapezium" },
        { href: "/worksheets/area-of-a-triangle", label: "Area of a triangle worksheets" },
        { href: "/year-7-maths-test", label: "Year 7 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a parallelogram?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The area of a parallelogram formula</h2>
          <div className="mx-formula"><MathMd md={R`$$A = b \times h$$`} /></div>
          <MathMd md={R`- $b$ is the **base**: any one of the sides. Usually it's the side along the bottom.
- $h$ is the **perpendicular height**: the shortest distance from the base to the opposite side, measured at $90°$ to the base. Diagrams show it as a dashed line with a small square in the corner.
- The slanted sides are **not** in the formula. They only matter for the perimeter.
- Area is in **square units**: mm², cm², m² or km².`} />
        </div>
      </section>

      <section id="why" className="tb-section" aria-labelledby="h-why">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-why" className="tb-h2 pg-h2">Why it’s the same as a rectangle</h2>
          <MathMd md={R`Draw the perpendicular height down from one top corner. It cuts a right-angled triangle off the end of the parallelogram.

1. Cut that triangle off.
2. Slide it across to the other end. Its slanted edge fits exactly against the other slanted side, because opposite sides of a parallelogram are parallel and equal.
3. The new shape is a **rectangle**, with the same base $b$ and a height of $h$.

Nothing was added or thrown away, so the parallelogram and the rectangle have the same area, $b \times h$. This is also why a parallelogram that leans over a long way can have a small area: the more it leans, the shorter its perpendicular height gets.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: ignore the slanted side</p>
            <MathMd md={R`A parallelogram has a base of $11$ cm, slanted sides of $7.5$ cm and a perpendicular height of $6$ cm. Find its area and its perimeter.

**Area.** Only the base and the perpendicular height are used:
$$A = b \times h = 11 \times 6 = 66 \text{ cm}^2$$

**Perimeter.** Now the slanted sides do matter. There are two of each side:
$$P = 2 \times (11 + 7.5)$$
$$P = 2 \times 18.5 = 37 \text{ cm}$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a height drawn outside the shape</p>
            <MathMd md={R`A tall, thin parallelogram leans so far that the dashed height line from its top corner lands outside the shape, on the base extended. The base is $5$ m and the dashed height is $8$ m. Find the area.

The height is still the perpendicular distance between the base line and the opposite side, even though it is drawn outside the shape:
$$A = 5 \times 8 = 40 \text{ m}^2$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: mixed units</p>
            <MathMd md={R`A parallelogram-shaped tile has a base of $1.2$ m and a perpendicular height of $45$ cm. Find its area in m² and in cm².

Make the units match first.

**In metres:** $45$ cm $= 0.45$ m, so
$$A = 1.2 \times 0.45 = 0.54 \text{ m}^2$$

**In centimetres:** $1.2$ m $= 120$ cm, so
$$A = 120 \times 45 = 5400 \text{ cm}^2$$

Both are right: $1$ m² $= 10\,000$ cm², and $0.54 \times 10\,000 = 5400$.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Area of a parallelogram calculator (with working)</h2>
          <p className="pg-intro">Find the area, work back to a missing base or height, or find the area when you only know the slanted side and how far the top edge is shifted along. Each answer shows the working and a check.</p>
          <ParallelogramAreaCalc placement="concept_area_of_a_parallelogram_calc" />
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding a missing base or height</h2>
          <MathMd md={R`If you know the area and one of the two lengths, divide:

$$h = \frac{A}{b} \qquad\qquad b = \frac{A}{h}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the height</p>
            <MathMd md={R`A parallelogram has an area of $84$ cm² and a base of $12$ cm. Find its perpendicular height.

$$h = \frac{A}{b} = \frac{84}{12} = 7 \text{ cm}$$

Check: $12 \times 7 = 84$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the base</p>
            <MathMd md={R`A garden bed shaped like a parallelogram covers $22.5$ m². The perpendicular distance between its two long edges is $3$ m. How long is each long edge?

The long edges are the bases, and the $3$ m distance is the height:
$$b = \frac{A}{h} = \frac{22.5}{3} = 7.5 \text{ m}$$

Check: $7.5 \times 3 = 22.5$ ✓`} />
          </div>
        </div>
      </section>

      <section id="two-heights" className="tb-section" aria-labelledby="h-two-heights">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-two-heights" className="tb-h2 pg-h2">Two bases, two heights</h2>
          <MathMd md={R`Any side can be the base, so every parallelogram has **two** base and height pairs. The height must always be at right angles to the base you chose. Both pairs give the same area, and you can use that to find an unknown height.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A parallelogram has sides of $12$ cm and $8$ cm. The perpendicular height onto the $12$ cm side is $5$ cm. Find the perpendicular height onto the $8$ cm side.

Area using the $12$ cm side as the base:
$$A = 12 \times 5 = 60 \text{ cm}^2$$

The area is the same whichever side is the base, so with the $8$ cm side:
$$8 \times h = 60$$
$$h = \frac{60}{8} = 7.5 \text{ cm}$$`} />
          </div>
          <MathMd md={R`Notice the shorter side has the longer height. That always happens, because the two products have to match.`} />
        </div>
      </section>

      <section id="slant" className="tb-section" aria-labelledby="h-slant">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-slant" className="tb-h2 pg-h2">When the height isn’t given: use Pythagoras</h2>
          <MathMd md={R`Sometimes you get the slanted side and how far the top edge is shifted along from the bottom edge (the overhang), but not the height. The slanted side, the overhang and the height form a right-angled triangle, with the slanted side as the hypotenuse.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A parallelogram has a base of $20$ cm and a slanted side of $13$ cm. The top edge is shifted $5$ cm along from the bottom edge. Find the area.

Find the height with Pythagoras:
$$h = \sqrt{13^2 - 5^2}$$
$$h = \sqrt{169 - 25} = \sqrt{144} = 12 \text{ cm}$$

Then
$$A = b \times h = 20 \times 12 = 240 \text{ cm}^2$$

Using the slanted side as the height would give $20 \times 13 = 260$ cm², which is too big.`} />
          </div>
          <MathMd md={R`Rectangles and rhombuses are parallelograms too, so $A = bh$ works for them. In a rectangle the side is the height. In a rhombus all four sides are equal, but the height is still the perpendicular distance, not a side.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Multiplying the base by the slanted side.** That only works for a rectangle. Look for the dashed line with the right-angle mark and use that.
- **Halving the answer.** $\frac{1}{2}bh$ is the triangle formula. A parallelogram is two of those triangles, so there's no half.
- **Pairing the wrong height with the base.** Use the height that meets the base you chose at $90°$, not the height drawn onto a different side.
- **Mixing units.** A base in metres and a height in centimetres must be converted to the same unit before multiplying.
- **Forgetting the squared units.** Area is cm² or m², not cm or m.
- **Adding the sides for area.** Adding gives the perimeter, which does use the slanted sides. Area multiplies the base by the height.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Every length labelled as a height is perpendicular to the base.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost a mark on an area question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Parallelograms by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-area-perimeter", text: "Establishing the area formulas for rectangles, triangles and parallelograms, and using them in problems." },
              { slug: "year-8-quadrilaterals", text: "Properties of parallelograms, rhombuses and other quadrilaterals, proved with congruent triangles." },
              { slug: "year-8-area-perimeter", text: "Parallelograms and triangles inside composite and irregular shapes, plus perimeter." },
              { slug: "year-9-surface-area-volume", text: "Area of faces in prisms and composite solids, including parallelogram cross-sections." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
