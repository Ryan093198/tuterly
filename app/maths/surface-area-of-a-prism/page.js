import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import PrismSurfaceCalc from "@/components/maths/PrismSurfaceCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: surface area of a prism. Built by the
// daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator case was recomputed by script before publishing.

const PATH = "/maths/surface-area-of-a-prism";
const TITLE = "Surface Area of a Prism: Rectangular and Triangular Prisms, Nets and Calculator | Tuterly";
const DESCRIPTION =
  "How to find the surface area of a prism from its net: rectangular and triangular prisms, S = 2A + Pl, open boxes and missing lengths. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you find the surface area of a prism?", a: "Add up the areas of all its faces. A prism has two matching ends (the cross-sections) and a rectangle for every side of the cross-section. Drawing the net helps you count every face exactly once. A shortcut that works for any prism is S = 2A + Pl, where A is the area of the cross-section, P is its perimeter and l is the length of the prism." },
  { q: "What is the formula for the surface area of a rectangular prism?", a: "S = 2lw + 2lh + 2wh, which is the same as 2(lw + lh + wh). The faces come in three matching pairs: top and bottom (l × w), front and back (l × h) and the two ends (w × h). A box 8 cm by 5 cm by 3 cm has S = 2(40 + 24 + 15) = 2 × 79 = 158 cm²." },
  { q: "How do you find the surface area of a triangular prism?", a: "Find the area of one triangle and double it for the two ends, then add the three rectangles, one for each side of the triangle. Each rectangle is that side length times the length of the prism. If the triangle is right-angled and you only know two sides, use Pythagoras to get the third side first, because you need all three rectangles." },
  { q: "What is the difference between surface area and volume?", a: "Surface area is the total area of the outside faces, measured in square units like cm² or m². It tells you how much wrapping, paint or material covers the solid. Volume is the space inside, measured in cubic units like cm³ or m³. A 2 cm cube has a surface area of 6 × 4 = 24 cm² and a volume of 2 × 2 × 2 = 8 cm³." },
  { q: "How do you find the surface area of an open box?", a: "Leave out the face that isn't there. A box with no lid has 5 faces, so S = lw + 2lh + 2wh: the base once, plus the four sides. A fish tank 60 cm long, 30 cm wide and 40 cm high with no lid uses 1800 + 4800 + 2400 = 9000 cm² of glass." },
  { q: "How do you find a missing length from the surface area?", a: "Write the surface area formula with the unknown in it, then solve the equation. For a rectangular prism with S = 248 cm², l = 10 cm and w = 4 cm: 2(40 + 10h + 4h) = 248, so 40 + 14h = 124, 14h = 84 and h = 6 cm. For a cube, divide the surface area by 6 and take the square root." },
  { q: "What year level learns the surface area of a prism?", a: "In the Victorian Curriculum 2.0, surface area of right prisms is Year 9 measurement (VC2M9M01), alongside cylinders and composite objects. Year 7 covers nets of 3D objects and Year 8 covers the volume of prisms, which build towards it, and Year 10 extends surface area to composite solids. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the surface area of a rectangular prism $12$ cm long, $7$ cm wide and $4$ cm high.`, a: R`$S = 2(84 + 48 + 28) = 2 \times 160 = 320$ cm²` },
  { q: R`Find the surface area of a cube with side length $9$ m.`, a: R`$S = 6 \times 9^2 = 6 \times 81 = 486$ m²` },
  { q: R`A rectangular prism measures $2.5$ m by $1.2$ m by $0.8$ m. Find its surface area.`, a: R`$S = 2(3 + 2 + 0.96) = 2 \times 5.96 = 11.92$ m²` },
  { q: R`A triangular prism has a right-angled triangle as its cross-section, with shorter sides $9$ cm and $12$ cm. The prism is $20$ cm long. Find its surface area.`, a: R`Hypotenuse $= \sqrt{81 + 144} = 15$ cm. Triangles: $2 \times \tfrac{1}{2} \times 9 \times 12 = 108$. Rectangles: $(9 + 12 + 15) \times 20 = 720$. $S = 828$ cm²` },
  { q: R`An open box (no lid) is $30$ cm long, $20$ cm wide and $15$ cm high. How much cardboard is needed to make it, ignoring any overlap?`, a: R`$S = 30 \times 20 + 2 \times 30 \times 15 + 2 \times 20 \times 15 = 600 + 900 + 600 = 2100$ cm²` },
  { q: R`A triangular prism has an isosceles triangle as its cross-section, with base $10$ cm, perpendicular height $12$ cm and two equal sides of $13$ cm. The prism is $25$ cm long. Find its surface area.`, a: R`$A = \tfrac{1}{2} \times 10 \times 12 = 60$, $P = 10 + 13 + 13 = 36$, so $S = 2 \times 60 + 36 \times 25 = 120 + 900 = 1020$ cm²` },
  { q: R`A prism's cross-section has an area of $35$ cm² and a perimeter of $26$ cm. The prism is $10$ cm long. Find its surface area.`, a: R`$S = 2A + Pl = 70 + 260 = 330$ cm²` },
  { q: R`A rectangular prism has a surface area of $376$ cm², a length of $10$ cm and a width of $6$ cm. Find its height.`, a: R`$2(60 + 10h + 6h) = 376$, so $60 + 16h = 188$, $16h = 128$ and $h = 8$ cm` },
  { q: R`A cube has a surface area of $294$ cm². Find its side length.`, a: R`One face: $294 \div 6 = 49$ cm², so the side is $\sqrt{49} = 7$ cm` },
  { q: R`A trapezoidal prism has a cross-section with parallel sides $6$ cm and $12$ cm, a perpendicular height of $4$ cm and two slanted sides of $5$ cm each. The prism is $10$ cm long. Find its surface area.`, a: R`$A = \tfrac{1}{2}(6 + 12) \times 4 = 36$, $P = 6 + 12 + 5 + 5 = 28$, so $S = 72 + 280 = 352$ cm²` },
  { q: R`A box is $50$ cm long, $40$ cm wide and $2$ m high. Find its surface area in square metres.`, a: R`Convert first: $0.5$ m, $0.4$ m, $2$ m. $S = 2(0.2 + 1 + 0.8) = 2 \times 2 = 4$ m²` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Surface area of a prism", path: PATH }]}
      eyebrow="Maths explained · Year 9"
      h1="How to find the surface area of a prism"
      lead="Surface area is how much material it takes to cover the outside of a solid: the cardboard in a box, the glass in a fish tank, the fabric in a tent. For a prism, every face is either one of the two matching ends or a rectangle around the sides, so the whole job is finding those areas and adding them without missing one or counting one twice. Below: the formulas, how a net keeps you organised, rectangular and triangular prisms, open boxes, finding a missing length, and a calculator that shows each step."
      quickAnswer="Surface area of a prism = the total area of all its faces. For a rectangular prism, S = 2lw + 2lh + 2wh. For any prism, S = 2A + Pl, where A is the area of the cross-section, P is its perimeter and l is the prism's length. A box 8 cm × 5 cm × 3 cm has S = 2(40 + 24 + 15) = 158 cm²."
      toc={[
        ["formula", "The formulas"],
        ["net", "Using the net"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["shortcut", "S = 2A + Pl"],
        ["open", "Open boxes"],
        ["reverse", "Finding a missing length"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a surface area question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_surface_area_of_a_prism"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Surface area of a prism: common questions"
      links={[
        { href: "/worksheets/year-9-surface-area-volume", label: "Year 9 surface area and volume worksheets" },
        { href: "/worksheets/year-7-nets-3d-objects", label: "Year 7 nets of 3D objects worksheets" },
        { href: "/maths/volume-of-a-prism", label: "Volume of a prism" },
        { href: "/maths/surface-area-of-a-cylinder", label: "Surface area of a cylinder" },
        { href: "/year-9-maths-test", label: "Year 9 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a prism?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The surface area of a prism formulas</h2>
          <p className="pg-intro">A prism is a solid with the same cross-section all the way along, and two matching flat ends. Its surface area is the sum of the areas of all its faces.</p>
          <p className="mx-example__k">Rectangular prism (a box)</p>
          <div className="mx-formula"><MathMd md={R`$$S = 2lw + 2lh + 2wh$$`} /></div>
          <p className="mx-example__k">Cube</p>
          <div className="mx-formula"><MathMd md={R`$$S = 6s^2$$`} /></div>
          <p className="mx-example__k">Any prism</p>
          <div className="mx-formula"><MathMd md={R`$$S = 2A + Pl$$`} /></div>
          <MathMd md={R`- $l$, $w$ and $h$ are the length, width and height of a box, and $s$ is the side length of a cube.
- $A$ is the **area of the cross-section** (one end), $P$ is the **perimeter of the cross-section**, and $l$ is the **length of the prism**.
- Surface area is in **square units**: mm², cm² or m².`} />
        </div>
      </section>

      <section id="net" className="tb-section" aria-labelledby="h-net">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-net" className="tb-h2 pg-h2">Using the net so you don&apos;t miss a face</h2>
          <MathMd md={R`Unfold a prism flat and you get its **net**. The net shows every face once, so finding the surface area is just finding the area of the net.

- A **rectangular prism** unfolds into $6$ rectangles in $3$ matching pairs.
- A **triangular prism** unfolds into $2$ triangles and $3$ rectangles.
- A prism whose cross-section has $n$ sides unfolds into $2$ ends and $n$ rectangles.

A quick count before you start saves marks. If your list of faces doesn't match the count, you've missed one or doubled one up. A table works well:

| Face | How many | Area of one | Total |
|---|---|---|---|
| Top and bottom | $2$ | $l \times w$ | $2lw$ |
| Front and back | $2$ | $l \times h$ | $2lh$ |
| Ends | $2$ | $w \times h$ | $2wh$ |`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a rectangular prism</p>
            <MathMd md={R`A gift box is $8$ cm long, $5$ cm wide and $3$ cm high. Find its surface area.

Top and bottom: $8 \times 5 = 40$, and there are two, so $80$

Front and back: $8 \times 3 = 24$, so $48$

Ends: $5 \times 3 = 15$, so $30$

$$S = 80 + 48 + 30 = 158 \text{ cm}^2$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a right-angled triangular prism</p>
            <MathMd md={R`A ramp is a triangular prism. Its cross-section is a right-angled triangle with sides $6$ cm, $8$ cm and $10$ cm, and the ramp is $15$ cm long. Find its surface area.

Two triangles (the ends):
$$2 \times \tfrac{1}{2} \times 6 \times 8 = 48$$

Three rectangles, one for each side of the triangle:
$$6 \times 15 + 8 \times 15 + 10 \times 15 = 90 + 120 + 150 = 360$$

$$S = 48 + 360 = 408 \text{ cm}^2$$

The triangle's area uses the two sides that meet at the right angle ($6$ and $8$). The sloping side ($10$) only appears in a rectangle.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: a tent (no floor)</p>
            <MathMd md={R`A tent is a triangular prism $3$ m long. Its front is an isosceles triangle with a base of $2.4$ m, a height of $1.6$ m and sloping sides of $2$ m. How much fabric is needed for the tent if it has no floor?

Front and back triangles:
$$2 \times \tfrac{1}{2} \times 2.4 \times 1.6 = 3.84$$

Two sloping sides, each $2$ m by $3$ m:
$$2 \times 2 \times 3 = 12$$

No floor, so leave out the $2.4 \times 3$ rectangle:
$$S = 3.84 + 12 = 15.84 \text{ m}^2$$

With a floor it would be $15.84 + 7.2 = 23.04$ m².`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Surface area of a prism calculator (with working)</h2>
          <p className="pg-intro">Choose a closed box, an open box with no lid, a right-angled triangular prism, any prism from its cross-section, or work back to the height of a box from its surface area.</p>
          <PrismSurfaceCalc placement="concept_surface_area_of_a_prism_calc" />
        </div>
      </section>

      <section id="shortcut" className="tb-section" aria-labelledby="h-shortcut">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-shortcut" className="tb-h2 pg-h2">The shortcut for any prism: S = 2A + Pl</h2>
          <MathMd md={R`Peel the side faces off a prism in one strip and lay it flat. The strip is a single long rectangle: its length is the distance all the way around the cross-section (the perimeter $P$), and its width is the length of the prism $l$. Add the two ends and you get

$$S = 2A + Pl$$

This is handy for trapeziums, L-shapes and other cross-sections where listing every rectangle is slow.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a trapezoidal prism</p>
            <MathMd md={R`A garden planter is a prism $1.5$ m long. Its cross-section is a trapezium with parallel sides $0.4$ m and $1$ m, a height of $0.4$ m and two slanted sides of $0.5$ m. Find its surface area.

Area of the cross-section:
$$A = \tfrac{1}{2}(0.4 + 1) \times 0.4 = 0.28$$

Perimeter of the cross-section:
$$P = 0.4 + 1 + 0.5 + 0.5 = 2.4$$

$$S = 2 \times 0.28 + 2.4 \times 1.5 = 0.56 + 3.6 = 4.16 \text{ m}^2$$`} />
          </div>
        </div>
      </section>

      <section id="open" className="tb-section" aria-labelledby="h-open">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-open" className="tb-h2 pg-h2">Open boxes: leave out the missing face</h2>
          <MathMd md={R`Read the question for words like **open**, **no lid**, **open-top** or **no floor**. Each one removes a face. For a box with no lid:

$$S = lw + 2lh + 2wh$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A fish tank with no lid is $60$ cm long, $30$ cm wide and $40$ cm high. How much glass is needed?

Base (once, because there's no lid): $60 \times 30 = 1800$

Front and back: $2 \times 60 \times 40 = 4800$

Ends: $2 \times 30 \times 40 = 2400$

$$S = 1800 + 4800 + 2400 = 9000 \text{ cm}^2$$

That's $0.9$ m², since $1$ m² $= 10{,}000$ cm².`} />
          </div>
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding a missing length from the surface area</h2>
          <MathMd md={R`Put the numbers you know into the formula and solve for the one you don't.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the height of a box</p>
            <MathMd md={R`A rectangular prism has a surface area of $248$ cm², a length of $10$ cm and a width of $4$ cm. Find its height.

$$2(10 \times 4 + 10h + 4h) = 248$$
$$40 + 14h = 124$$
$$14h = 84$$
$$h = 6 \text{ cm}$$

Check: $2(40 + 60 + 24) = 2 \times 124 = 248$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the side of a cube</p>
            <MathMd md={R`A cube has a surface area of $150$ cm². Find its side length.

A cube has $6$ equal square faces, so one face is $150 \div 6 = 25$ cm².

$$s = \sqrt{25} = 5 \text{ cm}$$`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Counting only three faces of a box.** $lw + lh + wh$ is half the answer. Every face of a closed box has a matching partner, so double it.
- **Forgetting the sloping rectangle of a triangular prism.** There's one rectangle for every side of the triangle, including the slanted one. If you're only given two sides of a right-angled triangle, find the third with Pythagoras.
- **Using the slanted side for the triangle's area.** The area of a triangle is $\tfrac{1}{2} \times \text{base} \times \text{perpendicular height}$. A sloping side is not the height.
- **Including a face that isn't there.** An open box, a tent with no floor or a shed sitting on the ground loses a face.
- **Mixing units.** Change everything to the same unit before multiplying. $50$ cm and $2$ m can't go straight into the formula.
- **Mixing up surface area and volume.** $l \times w \times h$ is the volume. Surface area adds faces, and the answer is in square units, not cubic units.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Sketch the net if you're not sure how many faces there are.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost a face somewhere in a surface area question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Prisms by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-nets-3d-objects", text: "Nets of prisms and pyramids, and counting faces, edges and vertices." },
              { slug: "year-8-volume", text: "Volume and capacity of right prisms, the step before surface area." },
              { slug: "year-8-pythagoras", text: "Pythagoras' theorem, for the missing side of a triangular prism." },
              { slug: "year-9-surface-area-volume", text: "Surface area of right prisms and cylinders, and composite solids." },
              { slug: "year-10-surface-area-volume", text: "Surface area and volume of harder composite solids." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
