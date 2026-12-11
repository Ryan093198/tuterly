import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import RhombusKiteCalc from "@/components/maths/RhombusKiteCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: area of a rhombus and a kite from the
// diagonals. Built by the daily page task (Dec 2026); not yet read by Ryan,
// so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice
// answer and calculator case was recomputed by script before publishing.

const PATH = "/maths/area-of-a-rhombus-and-kite";
const TITLE = "Area of a Rhombus and a Kite: Diagonals Formula, Examples and Calculator | Tuterly";
const DESCRIPTION =
  "How to find the area of a rhombus or kite with A = ½ × d₁ × d₂, find a missing diagonal, and get a rhombus's side and height. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the area of a rhombus?", a: "A = ½ × d₁ × d₂, where d₁ and d₂ are the lengths of the two diagonals. Multiply the diagonals together and halve the answer. A rhombus with diagonals of 20 cm and 13 cm has an area of ½ × 20 × 13 = 130 cm². If you know a side and the perpendicular height instead, A = base × height also works, because a rhombus is a parallelogram." },
  { q: "What is the formula for the area of a kite?", a: "The same one: A = ½ × d₁ × d₂. A kite's diagonals cross at right angles, just like a rhombus's, so the kite fills exactly half of the rectangle drawn around it. A kite with diagonals of 36 cm and 50 cm has an area of ½ × 36 × 50 = 900 cm²." },
  { q: "Does the diagonal formula work for a square?", a: "Yes. A square is a rhombus, and its two diagonals are equal, so A = ½ × d × d = ½d². A square with a diagonal of 8 cm has an area of ½ × 8 × 8 = 32 cm². You can check it: the side is 8 ÷ √2 ≈ 5.66 cm, and 5.66² ≈ 32." },
  { q: "How do you find a missing diagonal of a rhombus or kite?", a: "Double the area, then divide by the diagonal you know: d₂ = 2A ÷ d₁. If a kite has an area of 60 cm² and one diagonal of 8 cm, the other diagonal is 120 ÷ 8 = 15 cm. Check: ½ × 8 × 15 = 60." },
  { q: "How do you find the side length of a rhombus from its diagonals?", a: "The diagonals of a rhombus cut each other in half at right angles, so each side is the hypotenuse of a right-angled triangle whose legs are half of each diagonal. For diagonals of 12 cm and 16 cm, the halves are 6 cm and 8 cm, so the side is √(6² + 8²) = √100 = 10 cm." },
  { q: "Why doesn't the diagonal formula work for a parallelogram?", a: "The formula needs the diagonals to cross at right angles. They do in a rhombus, a kite and a square, but not in a general parallelogram or rectangle. For those, use base × perpendicular height." },
  { q: "What year level learns the area of a rhombus and kite?", a: "Year 7 students establish area formulas for rectangles, triangles and parallelograms, and the rhombus and kite formula follows from those. Year 8 studies the properties of quadrilaterals, including how their diagonals meet, and uses areas inside composite shapes. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`A rhombus has diagonals of $6$ cm and $11$ cm. Find its area.`, a: R`$A = \dfrac{1}{2} \times 6 \times 11 = 33$ cm²` },
  { q: R`A kite has diagonals of $18$ m and $7$ m. Find its area.`, a: R`$A = \dfrac{1}{2} \times 18 \times 7 = 63$ m²` },
  { q: R`A kite has diagonals of $4.5$ cm and $12$ cm. Find its area.`, a: R`$A = \dfrac{1}{2} \times 4.5 \times 12 = 27$ cm²` },
  { q: R`A rhombus has an area of $72$ cm² and one diagonal of $9$ cm. Find the other diagonal.`, a: R`$d_2 = \dfrac{2 \times 72}{9} = \dfrac{144}{9} = 16$ cm` },
  { q: R`A kite has an area of $135$ m² and one diagonal of $18$ m. Find the other diagonal.`, a: R`$d_2 = \dfrac{2 \times 135}{18} = \dfrac{270}{18} = 15$ m` },
  { q: R`A rhombus has diagonals of $10$ cm and $24$ cm. Find its area, its side length and its perimeter.`, a: R`$A = \dfrac{1}{2} \times 10 \times 24 = 120$ cm². Side $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$ cm. Perimeter $= 4 \times 13 = 52$ cm.` },
  { q: R`A rhombus has sides of $17$ cm and one diagonal of $16$ cm. Find the other diagonal and the area.`, a: R`Half of $16$ is $8$, so half of the other diagonal is $\sqrt{17^2 - 8^2} = \sqrt{225} = 15$. The other diagonal is $30$ cm, and $A = \dfrac{1}{2} \times 16 \times 30 = 240$ cm².` },
  { q: R`A square has a diagonal of $8$ cm. Use the diagonal formula to find its area.`, a: R`$A = \dfrac{1}{2} \times 8 \times 8 = 32$ cm²` },
  { q: R`A rhombus has an area of $150$ cm² and sides of $12.5$ cm. Find its perpendicular height.`, a: R`A rhombus is a parallelogram, so $A = sh$ and $h = \dfrac{150}{12.5} = 12$ cm` },
  { q: R`A rhombus-shaped garden bed has diagonals of $1.2$ m and $50$ cm. Find its area in m² and in cm².`, a: R`In metres: $\dfrac{1}{2} \times 1.2 \times 0.5 = 0.3$ m². In centimetres: $\dfrac{1}{2} \times 120 \times 50 = 3000$ cm².` },
  { q: R`A flying kite has diagonals of $60$ cm and $90$ cm. Its fabric costs $\$12$ per m². Find the cost of the fabric for one side of the kite.`, a: R`$A = \dfrac{1}{2} \times 60 \times 90 = 2700$ cm² $= 0.27$ m², so the cost is $0.27 \times \$12 = \$3.24$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Area of a rhombus and kite", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="How to find the area of a rhombus and a kite"
      lead="A rhombus and a kite look different, but they share one useful feature: their diagonals cross at right angles. That means one short formula finds the area of both, using only the two diagonals. Below: the formula and why it works, examples with both shapes, how to work back to a missing diagonal, how to get a rhombus's side and height with Pythagoras, and a calculator that shows the working."
      quickAnswer="Area of a rhombus or kite = ½ × diagonal 1 × diagonal 2, or A = ½d₁d₂. Multiply the two diagonals and halve the result. For diagonals of 20 cm and 13 cm: A = ½ × 20 × 13 = 130 cm². To find a missing diagonal, use d₂ = 2A ÷ d₁."
      toc={[
        ["formula", "The formula"],
        ["why", "Why it works"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["reverse", "Finding a missing diagonal"],
        ["pythagoras", "Side lengths and Pythagoras"],
        ["base-height", "Rhombus: base × height"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a rhombus or kite question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_area_of_a_rhombus_and_kite"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Area of a rhombus and kite: common questions"
      links={[
        { href: "/worksheets/year-8-quadrilaterals", label: "Year 8 quadrilaterals worksheets" },
        { href: "/worksheets/year-7-area-perimeter", label: "Year 7 area and perimeter worksheets" },
        { href: "/worksheets/year-8-area-perimeter", label: "Year 8 area and perimeter worksheets" },
        { href: "/maths/area-of-a-parallelogram", label: "Area of a parallelogram" },
        { href: "/maths/area-of-a-trapezium", label: "Area of a trapezium" },
        { href: "/maths/pythagoras-theorem", label: "Pythagoras’ theorem" },
        { href: "/year-8-maths-test", label: "Year 8 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a kite or rhombus?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The area of a rhombus and kite formula</h2>
          <div className="mx-formula"><MathMd md={R`$$A = \frac{1}{2} \times d_1 \times d_2$$`} /></div>
          <MathMd md={R`- $d_1$ and $d_2$ are the **diagonals**: the straight lines joining opposite corners. Use the full length of each one, corner to corner.
- It doesn't matter which diagonal you call $d_1$.
- The formula works for a **rhombus** (four equal sides), a **kite** (two pairs of equal sides next to each other) and a **square**, because in all three the diagonals cross at right angles.
- Area is in **square units**: mm², cm², m² or km².`} />
        </div>
      </section>

      <section id="why" className="tb-section" aria-labelledby="h-why">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-why" className="tb-h2 pg-h2">Why it’s half a rectangle</h2>
          <MathMd md={R`Draw a rectangle around the rhombus or kite so that each corner of the shape touches a side of the rectangle. The rectangle is $d_1$ long and $d_2$ wide, so its area is $d_1 \times d_2$.

The two diagonals split the rectangle into four smaller rectangles. Each of those is cut in half by one side of the shape: one half is inside the shape, the other half is outside. So the shape covers exactly half of the big rectangle:

$$A = \frac{1}{2} d_1 d_2$$

This only works because the diagonals meet at $90°$. In a general parallelogram they don't, so the diagonal formula gives the wrong answer there.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a rhombus-shaped tile</p>
            <MathMd md={R`A floor tile is a rhombus with diagonals of $20$ cm and $13$ cm. Find its area.

Multiply the diagonals:
$$20 \times 13 = 260$$

Halve the result:
$$A = \frac{260}{2} = 130 \text{ cm}^2$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a kite</p>
            <MathMd md={R`A toy kite is $50$ cm from its top tip to its bottom tip, and $36$ cm across at its widest, where the cross-stick sits. Find the area of the kite.

The two sticks are the diagonals, so $d_1 = 50$ and $d_2 = 36$:
$$A = \frac{1}{2} \times 50 \times 36$$
$$A = \frac{1800}{2} = 900 \text{ cm}^2$$

The cross-stick does not have to sit in the middle of the long stick. The formula still works, because the sticks cross at right angles.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: lengths measured from the centre</p>
            <MathMd md={R`In a rhombus, the distances from the centre to two neighbouring corners are $6$ cm and $8$ cm. Find the area.

These are **half**-diagonals, because the diagonals of a rhombus cut each other in half. Double them first:
$$d_1 = 2 \times 6 = 12 \text{ cm}, \qquad d_2 = 2 \times 8 = 16 \text{ cm}$$

Then
$$A = \frac{1}{2} \times 12 \times 16 = 96 \text{ cm}^2$$

Using $6$ and $8$ directly would give $24$ cm², which is only a quarter of the real area.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Area of a rhombus and kite calculator (with working)</h2>
          <p className="pg-intro">Find the area from the diagonals, work back to a missing diagonal, or get a rhombus’s side length, perimeter and perpendicular height from its diagonals. Each answer shows the working.</p>
          <RhombusKiteCalc placement="concept_area_of_a_rhombus_and_kite_calc" />
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding a missing diagonal</h2>
          <MathMd md={R`If you know the area and one diagonal, undo the formula. Double the area to get rid of the half, then divide by the diagonal you know:

$$d_2 = \frac{2A}{d_1}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A kite has an area of $60$ cm². Its shorter diagonal is $8$ cm. How long is its longer diagonal?

$$d_2 = \frac{2 \times 60}{8} = \frac{120}{8} = 15 \text{ cm}$$

Check: $\frac{1}{2} \times 8 \times 15 = 60$ ✓

A common slip is to divide $60$ by $8$ and stop at $7.5$ cm. That answer is shorter than the $8$ cm diagonal, which doesn't match "longer diagonal", so the doubling step was missed.`} />
          </div>
        </div>
      </section>

      <section id="pythagoras" className="tb-section" aria-labelledby="h-pythagoras">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-pythagoras" className="tb-h2 pg-h2">Side lengths and Pythagoras</h2>
          <MathMd md={R`The diagonals cut a rhombus or kite into four right-angled triangles. That lets you move between the sides and the diagonals with Pythagoras.

- In a **rhombus**, the diagonals cut each other in half, so all four triangles are the same. Each side is $\sqrt{\left(\tfrac{d_1}{2}\right)^2 + \left(\tfrac{d_2}{2}\right)^2}$.
- In a **kite**, only one diagonal (the one joining the corners where the unequal sides meet) is cut in half. The other diagonal is split into two different pieces.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a kite from its sides</p>
            <MathMd md={R`A kite has two short sides of $13$ cm and two long sides of $20$ cm. Its cross diagonal (the one joining the corners where a short side meets a long side) is $24$ cm. Find the length of the other diagonal and the area of the kite.

The cross diagonal is cut in half, so each half is $12$ cm.

Top piece of the main diagonal, from the triangle with hypotenuse $13$:
$$\sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5 \text{ cm}$$

Bottom piece, from the triangle with hypotenuse $20$:
$$\sqrt{20^2 - 12^2} = \sqrt{400 - 144} = \sqrt{256} = 16 \text{ cm}$$

So the main diagonal is $5 + 16 = 21$ cm, and
$$A = \frac{1}{2} \times 24 \times 21 = 252 \text{ cm}^2$$`} />
          </div>
        </div>
      </section>

      <section id="base-height" className="tb-section" aria-labelledby="h-base-height">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-base-height" className="tb-h2 pg-h2">A rhombus can also use base × height</h2>
          <MathMd md={R`A rhombus is a special parallelogram, so $A = bh$ works too, where $b$ is a side and $h$ is the perpendicular height. Both formulas must give the same area, and that is handy for finding the height.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Using the rhombus from Example 3 (diagonals $12$ cm and $16$ cm), find its side length and its perpendicular height.

Side, from the half-diagonals $6$ and $8$:
$$s = \sqrt{6^2 + 8^2} = \sqrt{100} = 10 \text{ cm}$$

The area is $96$ cm² either way, so
$$10 \times h = 96$$
$$h = \frac{96}{10} = 9.6 \text{ cm}$$

A kite is not a parallelogram, so base × height does not work for a kite. Stick to the diagonals.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Forgetting the half.** $d_1 \times d_2$ is the rectangle around the shape. The rhombus or kite is half of it.
- **Using half-diagonals.** Lengths measured from the centre are halves. Double them before using the formula, or the answer is a quarter of the true area.
- **Multiplying two sides.** Side × side only gives the area of a square. For a rhombus that leans over, use the diagonals or the perpendicular height.
- **Using base × height on a kite.** A kite isn't a parallelogram. Use $\frac{1}{2}d_1d_2$.
- **Using the diagonal formula on a parallelogram or rectangle.** Their diagonals don't cross at right angles, so the formula doesn't apply.
- **Mixed units.** Convert both diagonals to the same unit before multiplying, and give the area in square units.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Diagonal lengths are full lengths, corner to corner, unless the question says otherwise.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a kite or rhombus question wrong? Snap that exact question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Rhombuses and kites by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-area-perimeter", text: "Area formulas for rectangles, triangles and parallelograms, the building blocks of the diagonal formula." },
              { slug: "year-8-quadrilaterals", text: "Properties of rhombuses, kites and other quadrilaterals, including how their diagonals meet." },
              { slug: "year-8-area-perimeter", text: "Rhombuses, kites and trapeziums inside composite shapes, plus perimeter." },
              { slug: "year-8-pythagoras", text: "Pythagoras’ theorem, used to move between the sides and diagonals of a rhombus or kite." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
