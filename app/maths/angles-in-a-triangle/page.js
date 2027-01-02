import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import TriangleAnglesCalc from "@/components/maths/TriangleAnglesCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: angles in a triangle. Built by the daily
// page task (Jan 2027); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator test case
// was recomputed by script before publishing.

const PATH = "/maths/angles-in-a-triangle";
const TITLE = "Angles in a Triangle: Angle Sum, Isosceles and Exterior Angles, with Calculator | Tuterly";
const DESCRIPTION =
  "How to find a missing angle in a triangle: the 180° angle sum, isosceles and equilateral triangles, and the exterior angle theorem. Worked examples and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What do the angles in a triangle add up to?", a: "The three interior angles of any triangle add to 180°. It doesn't matter whether the triangle is big or small, acute, right-angled or obtuse. So if two angles are 37° and 104°, the third is 180° − 141° = 39°." },
  { q: "How do you find the missing angle in a triangle?", a: "Add the two angles you know and subtract the total from 180°. With angles of 52° and 71°, the known angles make 123°, so the missing angle is 180° − 123° = 57°. If the triangle is isosceles or has an exterior angle marked, use those facts first to find the angles you need." },
  { q: "How do you find the angles of an isosceles triangle?", a: "The two base angles, opposite the equal sides, are equal. If you know the apex angle, subtract it from 180° and halve what is left: an apex of 38° gives (180° − 38°) ÷ 2 = 71° for each base angle. If you know a base angle, double it and subtract from 180°: base angles of 64° give an apex of 180° − 128° = 52°." },
  { q: "What is the exterior angle theorem?", a: "An exterior angle of a triangle is equal to the sum of the two interior angles opposite it. If the opposite angles are 46° and 73°, the exterior angle is 119°. It works because the exterior angle and the third interior angle sit on a straight line and add to 180°, just as all three interior angles do." },
  { q: "Can a triangle have two right angles or two obtuse angles?", a: "No. Two right angles already add to 180°, leaving 0° for the third angle, and two obtuse angles add to more than 180°. Every triangle has at least two acute angles, and at most one angle that is 90° or more." },
  { q: "What year level learns angles in a triangle?", a: "In the Victorian Curriculum 2.0, Year 7 students demonstrate that the interior angle sum of a triangle is 180° and use it to find unknown angles, together with angles on parallel lines. Year 8 uses the same facts in proofs about isosceles triangles and quadrilaterals, and later years apply them in trigonometry and geometric reasoning." },
];

const PRACTICE = [
  { q: R`Two angles of a triangle are $52^\circ$ and $71^\circ$. Find the third angle.`, a: R`$52^\circ + 71^\circ = 123^\circ$, so the third angle is $180^\circ - 123^\circ = 57^\circ$` },
  { q: R`A right-angled triangle has one angle of $34^\circ$. Find the other acute angle.`, a: R`The two acute angles add to $90^\circ$: $90^\circ - 34^\circ = 56^\circ$` },
  { q: R`The apex angle of an isosceles triangle is $106^\circ$. Find each base angle.`, a: R`$180^\circ - 106^\circ = 74^\circ$, and $74^\circ \div 2 = 37^\circ$. Each base angle is $37^\circ$.` },
  { q: R`A base angle of an isosceles triangle is $48^\circ$. Find the apex angle.`, a: R`Both base angles are $48^\circ$, making $96^\circ$. Apex $= 180^\circ - 96^\circ = 84^\circ$` },
  { q: R`Find the size of an exterior angle of an equilateral triangle.`, a: R`Each interior angle is $180^\circ \div 3 = 60^\circ$, so the exterior angle is $180^\circ - 60^\circ = 120^\circ$. Check with the theorem: $60^\circ + 60^\circ = 120^\circ$ ✓` },
  { q: R`The two interior angles opposite an exterior angle are $38^\circ$ and $85^\circ$. Find the exterior angle.`, a: R`Exterior angle $= 38^\circ + 85^\circ = 123^\circ$` },
  { q: R`An exterior angle of a triangle is $140^\circ$ and one of the opposite interior angles is $62^\circ$. Find the other opposite interior angle.`, a: R`$140^\circ = 62^\circ + x$, so $x = 78^\circ$. The third angle, next to the exterior angle, is $180^\circ - 140^\circ = 40^\circ$, and $62 + 78 + 40 = 180$ ✓` },
  { q: R`The angles of a triangle are $x$, $x + 20^\circ$ and $x + 40^\circ$. Find each angle.`, a: R`$3x + 60 = 180$, so $3x = 120$ and $x = 40^\circ$. The angles are $40^\circ$, $60^\circ$ and $80^\circ$.` },
  { q: R`The angles of a triangle are in the ratio $1 : 2 : 6$. Find each angle.`, a: R`There are $1 + 2 + 6 = 9$ parts, and $180^\circ \div 9 = 20^\circ$ per part. The angles are $20^\circ$, $40^\circ$ and $120^\circ$.` },
  { q: R`One angle of an isosceles triangle is $100^\circ$. Find the other two angles.`, a: R`$100^\circ$ can't be a base angle, because two of them would make $200^\circ$. So it is the apex, and each base angle is $(180^\circ - 100^\circ) \div 2 = 40^\circ$.` },
  { q: R`One angle of an isosceles triangle is $50^\circ$. What could the other two angles be?`, a: R`Two answers. If $50^\circ$ is a base angle, the angles are $50^\circ$, $50^\circ$ and $80^\circ$. If $50^\circ$ is the apex, the base angles are $(180^\circ - 50^\circ) \div 2 = 65^\circ$ each, giving $50^\circ$, $65^\circ$ and $65^\circ$.` },
  { q: R`Could a triangle have angles of $75^\circ$, $58^\circ$ and $49^\circ$? Explain.`, a: R`No. $75 + 58 + 49 = 182$, which is not $180^\circ$. At least one of the angles has been measured or calculated wrongly.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Angles in a triangle", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Angles in a triangle"
      lead="Nearly every missing-angle question about a triangle comes back to one fact: the three angles add to 180°. Here’s why that’s true, how to use it with isosceles, equilateral and right-angled triangles, and how the exterior angle theorem saves a step, with a calculator that draws the triangle to shape and shows the working."
      quickAnswer="The three interior angles of a triangle always add to 180°, so a missing angle is 180° minus the other two. In an isosceles triangle the two base angles are equal, and in an equilateral triangle every angle is 60°. An exterior angle equals the sum of the two interior angles opposite it."
      toc={[
        ["rule", "The angle sum rule"],
        ["third", "Finding the third angle"],
        ["calculator", "Calculator"],
        ["isosceles", "Isosceles triangles"],
        ["equilateral", "Equilateral and right-angled"],
        ["exterior", "The exterior angle theorem"],
        ["algebra", "Angles with algebra"],
        ["multi", "Multi-step problems"],
        ["types", "Naming the triangle"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a triangle angle question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_angles_in_a_triangle"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Angles in a triangle: common questions"
      links={[
        { href: "/worksheets/year-7-angles-in-triangles", label: "Year 7 angle sum worksheets" },
        { href: "/worksheets/year-7-angles", label: "Year 7 angles worksheets" },
        { href: "/maths/interior-angles-of-polygons", label: "Interior angles of polygons" },
        { href: "/year-7-maths-test", label: "Year 7 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a missing angle?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="rule" className="tb-section" aria-labelledby="h-rule">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-rule" className="tb-h2 pg-h2">The angle sum of a triangle is 180°</h2>
          <div className="mx-formula"><MathMd md={R`$$a + b + c = 180^\circ$$`} /></div>
          <MathMd md={R`Here $a$, $b$ and $c$ are the three **interior angles**, the angles inside the triangle at its corners (vertices). The rule holds for every triangle drawn on a flat page.

**Why it's true.** Draw a line through the top vertex, parallel to the base. The angle on the left of the top vertex is equal to the bottom-left angle of the triangle, because they are **alternate angles** on parallel lines. In the same way, the angle on the right equals the bottom-right angle. Now the three angles at the top vertex sit side by side on a straight line, and angles on a straight line add to $180^\circ$. So the three angles of the triangle add to $180^\circ$ too.

You can also see it by tearing the three corners off a paper triangle and lining them up point to point. They always make a straight line.`} />
        </div>
      </section>

      <section id="third" className="tb-section" aria-labelledby="h-third">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-third" className="tb-h2 pg-h2">Finding the third angle</h2>
          <MathMd md={R`Add the two angles you know, then subtract from $180^\circ$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Two angles of a triangle are $37^\circ$ and $104^\circ$. Find the third angle.

$$37^\circ + 104^\circ = 141^\circ$$
$$\text{third angle} = 180^\circ - 141^\circ = 39^\circ$$

Check: $37 + 104 + 39 = 180$ ✓`} />
          </div>
          <MathMd md={R`Write the reason beside each step in a test, such as "angle sum of a triangle". Marks are often given for the reason, not just the number.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Angles in a triangle calculator (with working)</h2>
          <p className="pg-intro">Find a third angle, the angles of an isosceles triangle, or use the exterior angle theorem either way. The sketch is drawn to the right shape and names the type of triangle.</p>
          <TriangleAnglesCalc placement="concept_angles_in_a_triangle_calc" />
        </div>
      </section>

      <section id="isosceles" className="tb-section" aria-labelledby="h-isosceles">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-isosceles" className="tb-h2 pg-h2">Angles in an isosceles triangle</h2>
          <MathMd md={R`An **isosceles** triangle has two equal sides, usually marked with matching dashes. The angles opposite those sides, the **base angles**, are equal. The third angle, between the two equal sides, is the **apex angle**.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: you know the apex angle</p>
            <MathMd md={R`The apex angle of an isosceles triangle is $38^\circ$. Find each base angle.

The two base angles share what is left of $180^\circ$:
$$180^\circ - 38^\circ = 142^\circ$$
$$\text{each base angle} = 142^\circ \div 2 = 71^\circ$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: you know a base angle</p>
            <MathMd md={R`One base angle of an isosceles triangle is $64^\circ$. Find the apex angle.

The other base angle is also $64^\circ$.
$$64^\circ + 64^\circ = 128^\circ$$
$$\text{apex angle} = 180^\circ - 128^\circ = 52^\circ$$`} />
          </div>
          <MathMd md={R`Check which angle you've been given. Halving is only for the base angles, after the apex has been taken away.`} />
        </div>
      </section>

      <section id="equilateral" className="tb-section" aria-labelledby="h-equilateral">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-equilateral" className="tb-h2 pg-h2">Equilateral and right-angled triangles</h2>
          <MathMd md={R`An **equilateral** triangle has three equal sides, so its three angles are equal too: $180^\circ \div 3 = 60^\circ$ each. You don't need any other information.

In a **right-angled** triangle one angle is $90^\circ$, so the other two add to $180^\circ - 90^\circ = 90^\circ$. They are **complementary**.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A ladder leans against a wall and makes an angle of $27^\circ$ with the wall. The wall meets the ground at a right angle. Find the angle between the ladder and the ground.

The ladder, wall and ground make a right-angled triangle.
$$90^\circ - 27^\circ = 63^\circ$$

The ladder makes an angle of $63^\circ$ with the ground.`} />
          </div>
        </div>
      </section>

      <section id="exterior" className="tb-section" aria-labelledby="h-exterior">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-exterior" className="tb-h2 pg-h2">The exterior angle theorem</h2>
          <MathMd md={R`Extend one side of a triangle past a vertex. The angle between the extended line and the next side is an **exterior angle**.

**Theorem:** an exterior angle of a triangle equals the sum of the two interior angles opposite it (the two that are not next to it).

**Why.** The exterior angle and the interior angle beside it sit on a straight line, so they add to $180^\circ$. The three interior angles also add to $180^\circ$. Take the shared angle away from both, and what's left is equal: the exterior angle is the other two interior angles added together.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`In triangle $PQR$, $\angle P = 46^\circ$ and $\angle Q = 73^\circ$. Side $QR$ is extended past $R$. Find the exterior angle at $R$, and the interior angle at $R$.

The exterior angle at $R$ is opposite $\angle P$ and $\angle Q$:
$$\text{exterior angle} = 46^\circ + 73^\circ = 119^\circ$$
The interior angle at $R$ is on the same straight line:
$$\angle R = 180^\circ - 119^\circ = 61^\circ$$

Check: $46 + 73 + 61 = 180$ ✓`} />
          </div>
        </div>
      </section>

      <section id="algebra" className="tb-section" aria-labelledby="h-algebra">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-algebra" className="tb-h2 pg-h2">Angles given with algebra</h2>
          <MathMd md={R`When the angles are written with a pronumeral, add them, set the total equal to $180^\circ$ and solve.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`The angles of a triangle are $x$, $2x + 15^\circ$ and $3x - 27^\circ$. Find $x$ and each angle.

$$x + (2x + 15) + (3x - 27) = 180$$
$$6x - 12 = 180$$
$$6x = 192$$
$$x = 32^\circ$$

The angles are $32^\circ$, $2 \times 32 + 15 = 79^\circ$ and $3 \times 32 - 27 = 69^\circ$.

Check: $32 + 79 + 69 = 180$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: angles in a ratio</p>
            <MathMd md={R`The angles of a triangle are in the ratio $2 : 3 : 4$. Find each angle.

Total parts: $2 + 3 + 4 = 9$. One part is $180^\circ \div 9 = 20^\circ$.

The angles are $2 \times 20^\circ = 40^\circ$, $3 \times 20^\circ = 60^\circ$ and $4 \times 20^\circ = 80^\circ$.`} />
          </div>
        </div>
      </section>

      <section id="multi" className="tb-section" aria-labelledby="h-multi">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-multi" className="tb-h2 pg-h2">Multi-step problems</h2>
          <MathMd md={R`Harder questions combine two or three facts. Find whatever angle you can, write it on the diagram, and keep going.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`In triangle $ABC$, $AB = AC$. Side $BC$ is extended past $C$ to a point $D$, and $\angle ACD = 116^\circ$. Find $\angle BAC$.

1. $\angle ACB$ and $\angle ACD$ are on a straight line: $\angle ACB = 180^\circ - 116^\circ = 64^\circ$
2. $AB = AC$, so the triangle is isosceles and the base angles are equal: $\angle ABC = 64^\circ$
3. Angle sum of a triangle: $\angle BAC = 180^\circ - 64^\circ - 64^\circ = 52^\circ$

Check with the exterior angle theorem: $\angle BAC + \angle ABC = 52^\circ + 64^\circ = 116^\circ = \angle ACD$ ✓`} />
          </div>
        </div>
      </section>

      <section id="types" className="tb-section" aria-labelledby="h-types">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-types" className="tb-h2 pg-h2">Naming a triangle from its angles</h2>
          <MathMd md={R`| Largest angle | Type |
|---|---|
| under $90^\circ$ | acute-angled |
| exactly $90^\circ$ | right-angled |
| over $90^\circ$ | obtuse-angled |

Equal angles sit opposite equal sides, so the angles also tell you about the sides. Two equal angles means isosceles, three equal angles ($60^\circ$ each) means equilateral, and three different angles means scalene. A triangle with angles $39^\circ$, $37^\circ$ and $104^\circ$ is an obtuse-angled scalene triangle.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using $360^\circ$.** That's the angle sum of a quadrilateral, or angles around a point. A triangle is $180^\circ$.
- **Halving the wrong angle in an isosceles triangle.** With an apex of $38^\circ$, the base angles are $(180^\circ - 38^\circ) \div 2 = 71^\circ$, not $38^\circ \div 2$. Find the equal sides first, then the angles opposite them.
- **Assuming a triangle is isosceles because it looks it.** Only use equal base angles when equal sides are marked or stated.
- **Adding the wrong angles for an exterior angle.** The exterior angle equals the two interior angles **opposite** it, not the one next to it.
- **Trusting the diagram.** Diagrams are often not to scale. Work it out from the facts, not by measuring with your eye.
- **Leaving out the reason.** In geometry questions, write "angle sum of a triangle", "base angles of an isosceles triangle" or "exterior angle theorem" beside the step.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer, and check that your three angles add to 180°.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Used 360° or halved the apex angle? Don't just fix the number. Study the mistake." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Triangle angles by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-angles", text: "Angles at a point, on a straight line and on parallel lines, the facts behind the triangle angle sum." },
              { slug: "year-7-angles-in-triangles", text: "Showing the angles of a triangle add to 180°, then finding unknown angles in triangles and other shapes." },
              { slug: "year-7-geometry", text: "Classifying triangles and quadrilaterals by their sides and angles." },
              { slug: "year-8-quadrilaterals", text: "Isosceles triangles and congruence used to prove properties of quadrilaterals." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
