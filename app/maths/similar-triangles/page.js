import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import SimilarTrianglesCalc from "@/components/maths/SimilarTrianglesCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: finding missing sides in similar
// triangles. Built by the daily page task (Nov 2026); not yet read by Ryan,
// so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example and practice
// answer was recomputed by script before publishing.

const PATH = "/maths/similar-triangles";
const TITLE = "Similar Triangles: How to Find Missing Sides, with Calculator (Years 8 to 10) | Tuterly";
const DESCRIPTION =
  "How to find a missing side in similar triangles: match the sides, find the scale factor, multiply. Shadows, parallel lines, hourglass shapes and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you find a missing side in similar triangles?", a: "Find one pair of matching sides where you know both lengths and divide the new triangle’s side by the original’s to get the scale factor. Then multiply the side you know by that scale factor. If sides of 4 cm and 10 cm match, the scale factor is 2.5, so a 6 cm side on the small triangle matches a 15 cm side on the big one." },
  { q: "How do you know which sides match in similar triangles?", a: "Matching (corresponding) sides sit opposite equal angles. The shortest side of one triangle matches the shortest side of the other, and the longest matches the longest. A similarity statement such as △ABC ∼ △PQR also tells you: the letters are in matching order, so AB matches PQ, BC matches QR and AC matches PR." },
  { q: "What are the four tests for similar triangles?", a: "AAA (two angles equal, which forces the third to be equal too), SSS (all three pairs of sides in the same ratio), SAS (two pairs of sides in the same ratio with the angle between them equal) and RHS (both right-angled, with the hypotenuses and one other pair of sides in the same ratio)." },
  { q: "What is the difference between similar and congruent triangles?", a: "Congruent triangles are identical in shape and size, so the scale factor is 1. Similar triangles have the same shape but can be different sizes: the angles are equal and the sides are all multiplied by the same scale factor." },
  { q: "If the sides of a triangle are tripled, what happens to the area?", a: "The area is multiplied by 3² = 9, not 3. Area is length times length, so both dimensions are scaled. A triangle with an area of 12 cm² becomes 108 cm² when every side is tripled. This is covered in Year 10 and 10A." },
  { q: "Do you add or multiply to find a side in a similar triangle?", a: "Multiply. If one side grows from 4 cm to 10 cm, it has been multiplied by 2.5, not had 6 cm added. Every other side is multiplied by 2.5 as well, so a 6 cm side becomes 15 cm, not 12 cm." },
];

const PRACTICE = [
  { q: R`$\triangle ABC \sim \triangle XYZ$. $AB = 3$ cm, $XY = 12$ cm and $BC = 5$ cm. Find $YZ$.`, a: R`$k = \dfrac{12}{3} = 4$, so $YZ = 5 \times 4 = 20$ cm` },
  { q: R`A triangle is enlarged by a scale factor of $1.5$. One of its sides is $8$ cm. How long is the matching side on the enlarged triangle?`, a: R`$8 \times 1.5 = 12$ cm` },
  { q: R`Two similar triangles: the big one has sides $21$ m and $28$ m. The side matching $21$ m on the small triangle is $9$ m. Find the side matching $28$ m.`, a: R`$k = \dfrac{9}{21} = \dfrac{3}{7}$, so the side is $28 \times \dfrac{3}{7} = 12$ m` },
  { q: R`At the same time of day, a $1.8$ m stick casts a $1.2$ m shadow and a flagpole casts a $6$ m shadow. How tall is the flagpole?`, a: R`$k = \dfrac{6}{1.2} = 5$, so the flagpole is $1.8 \times 5 = 9$ m tall` },
  { q: R`In $\triangle ABC$, $D$ is on $AB$ and $E$ is on $AC$ with $DE \parallel BC$. $AD = 5$ cm, $DB = 10$ cm and $DE = 4$ cm. Find $BC$.`, a: R`$AB = 5 + 10 = 15$ cm, so $k = \dfrac{15}{5} = 3$ and $BC = 4 \times 3 = 12$ cm` },
  { q: R`Two straight lines cross at $C$, making two triangles with $AB \parallel DE$. $AC = 4$ m, $CE = 10$ m and $AB = 3$ m. Find $DE$.`, a: R`$k = \dfrac{10}{4} = 2.5$, so $DE = 3 \times 2.5 = 7.5$ m` },
  { q: R`Are these triangles similar? (a) sides $6, 8, 10$ and $9, 12, 15$ (b) sides $4, 5, 6$ and $8, 10, 13$`, a: R`(a) Yes: $\dfrac{9}{6} = \dfrac{12}{8} = \dfrac{15}{10} = 1.5$ (SSS). (b) No: $\dfrac{8}{4} = \dfrac{10}{5} = 2$ but $\dfrac{13}{6} \ne 2$.` },
  { q: R`In two similar triangles, the small one has matching sides $6$ cm and $x$ cm, and the big one has $9$ cm and $(x + 4)$ cm. Find $x$.`, a: R`$\dfrac{x}{6} = \dfrac{x + 4}{9}$, so $9x = 6x + 24$, $3x = 24$ and $x = 8$. Check: $\dfrac{12}{8} = \dfrac{9}{6} = 1.5$ ✓` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Similar triangles", path: PATH }]}
      eyebrow="Maths explained · Years 8 to 10"
      h1="How to find missing sides in similar triangles"
      lead="Two triangles are similar when one is an exact enlargement or reduction of the other: same angles, every side multiplied by the same number. That one fact lets you work out lengths you can’t reach with a tape measure, like the height of a tree or the width of a river. Here’s how to match the sides, find the scale factor and get the missing length, with a calculator that shows every step."
      quickAnswer="To find a missing side in similar triangles: (1) match each side with the side opposite the same angle, (2) find the scale factor k by dividing a side on the new triangle by its matching side on the original, (3) multiply the known side by k. If sides of 4 cm and 10 cm match, k = 2.5, so a 6 cm side matches 6 × 2.5 = 15 cm."
      toc={[
        ["what", "What makes triangles similar"],
        ["method", "The method"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["parallel", "Parallel lines and hourglass shapes"],
        ["shadows", "Shadow problems"],
        ["algebra", "When the side is an unknown"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a similar triangles question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_similar_triangles"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Similar triangles: common questions"
      links={[
        { href: "/worksheets/year-9-similar-triangles", label: "Year 9 similar triangles worksheets" },
        { href: "/worksheets/year-8-congruence-similarity", label: "Year 8 congruence and similarity worksheets" },
        { href: "/maths/ratios", label: "Ratios explained" },
        { href: "/maths/pythagoras-theorem", label: "Pythagoras’ theorem" },
        { href: "/year-9-maths-test", label: "Year 9 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a similarity question?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What makes two triangles similar</h2>
          <MathMd md={R`Similar triangles have **equal matching angles** and **matching sides in the same ratio**. We write $\triangle ABC \sim \triangle PQR$, and the order of the letters tells you which vertices match: $A$ with $P$, $B$ with $Q$, $C$ with $R$.

You can prove two triangles are similar with any one of these tests:

- **AAA:** two pairs of angles are equal (the third pair then has to be equal too, because the angles add to $180°$).
- **SSS:** all three pairs of matching sides are in the same ratio.
- **SAS:** two pairs of sides are in the same ratio and the angles between them are equal.
- **RHS:** both triangles are right-angled, and the hypotenuses and one other pair of sides are in the same ratio.

For example, triangles with sides $6, 8, 10$ and $9, 12, 15$ are similar by SSS, because $\frac{9}{6} = \frac{12}{8} = \frac{15}{10} = 1.5$.`} />
        </div>
      </section>

      <section id="method" className="tb-section" aria-labelledby="h-method">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-method" className="tb-h2 pg-h2">The method: match, scale, multiply</h2>
          <div className="mx-formula"><MathMd md={R`$$k = \frac{\text{side on new triangle}}{\text{matching side on original}} \qquad \text{missing side} = \text{known side} \times k$$`} /></div>
          <MathMd md={R`1. **Match the sides.** Each side matches the side opposite the same angle. Redraw the triangles the same way round if one is flipped or rotated.
2. **Find the scale factor $k$** from a pair where you know both lengths. If $k > 1$ the new triangle is bigger; if $k < 1$ it is smaller.
3. **Multiply** the side you know by $k$ (or divide by $k$ to go back the other way).

You can also set up the ratio as an equation, $\dfrac{a'}{a} = \dfrac{b'}{b}$, and solve it. It is the same maths, and it is the better choice when the unknown appears on both triangles (see the algebra section below).`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: scale factor bigger than 1</p>
            <MathMd md={R`$\triangle ABC \sim \triangle PQR$ with $AB = 4$ cm, $BC = 6$ cm and $PQ = 10$ cm. (a) Find $QR$. (b) If $PR = 12.5$ cm, find $AC$.

From the letter order, $AB$ matches $PQ$, $BC$ matches $QR$ and $AC$ matches $PR$.

$$k = \frac{PQ}{AB} = \frac{10}{4} = 2.5$$

(a) $QR = BC \times k = 6 \times 2.5 = 15$ cm

(b) Going from the big triangle back to the small one, divide: $AC = \dfrac{12.5}{2.5} = 5$ cm`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: a reduction</p>
            <MathMd md={R`$\triangle LMN$ has $LM = 18$ m and $MN = 24$ m. A smaller similar triangle $\triangle XYZ$ has $XY = 12$ m, matching $LM$. Find $YZ$.

$$k = \frac{XY}{LM} = \frac{12}{18} = \frac{2}{3}$$

$$YZ = 24 \times \frac{2}{3} = 16 \text{ m}$$

The scale factor is less than $1$, so the answer should be shorter than $24$ m, and it is. Leaving $k$ as the fraction $\frac{2}{3}$ avoids rounding $0.666\ldots$ part way through.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Similar triangles calculator (with working)</h2>
          <p className="pg-intro">Enter one matching pair and the side you know to find the missing side. The other tabs handle shadow problems, a triangle cut by a parallel line, and checking whether two triangles are similar from their sides.</p>
          <SimilarTrianglesCalc placement="concept_similar_triangles_calc" />
        </div>
      </section>

      <section id="parallel" className="tb-section" aria-labelledby="h-parallel">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-parallel" className="tb-h2 pg-h2">Parallel lines and hourglass shapes</h2>
          <MathMd md={R`Test questions often hide two similar triangles inside one diagram. A line parallel to one side of a triangle cuts off a smaller triangle with the same angles (corresponding angles on parallel lines are equal). Two lines that cross between a pair of parallel lines make an hourglass, or bow-tie, shape: the vertically opposite angles are equal and so are the alternate angles.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: a triangle inside a triangle</p>
            <MathMd md={R`In $\triangle ABC$, $D$ lies on $AB$ and $E$ lies on $AC$ so that $DE \parallel BC$. $AD = 6$ cm, $DB = 4$ cm and $DE = 9$ cm. (a) Find $BC$. (b) If $AE = 7.5$ cm, find $EC$.

$\triangle ADE \sim \triangle ABC$ (AAA). The side of the big triangle is the **whole** of $AB$:

$$AB = 6 + 4 = 10 \text{ cm}, \qquad k = \frac{AB}{AD} = \frac{10}{6} = \frac{5}{3}$$

(a) $BC = 9 \times \dfrac{5}{3} = 15$ cm

(b) $AC = 7.5 \times \dfrac{5}{3} = 12.5$ cm, so $EC = 12.5 - 7.5 = 5$ cm`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: an hourglass</p>
            <MathMd md={R`Lines $AE$ and $BD$ cross at $C$, and $AB \parallel DE$. $AC = 8$ m, $CE = 12$ m, $AB = 6$ m and $BC = 5$ m. Find $DE$ and $CD$.

$\triangle ABC \sim \triangle EDC$: the two angles at $C$ are vertically opposite, and the alternate angles at $A$ and $E$ are equal. $AC$ matches $EC$, so

$$k = \frac{CE}{AC} = \frac{12}{8} = 1.5$$

$$DE = 6 \times 1.5 = 9 \text{ m}, \qquad CD = 5 \times 1.5 = 7.5 \text{ m}$$

In an hourglass the second triangle is upside down, so match the sides by the angles, not by where they sit on the page.`} />
          </div>
        </div>
      </section>

      <section id="shadows" className="tb-section" aria-labelledby="h-shadows">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-shadows" className="tb-h2 pg-h2">Shadow and height problems</h2>
          <MathMd md={R`At one moment the sun’s rays arrive at the same angle everywhere nearby. A person and a tree both stand at right angles to flat ground, so each makes a right-angled triangle (height, shadow, ray) with the same angles. The triangles are similar, and the shadows give you the scale factor.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`Mia is $1.6$ m tall and casts a shadow $2.4$ m long. At the same time, a gum tree casts a shadow $15$ m long. How tall is the tree?

$$k = \frac{\text{tree’s shadow}}{\text{Mia’s shadow}} = \frac{15}{2.4} = 6.25$$

$$\text{height of tree} = 1.6 \times 6.25 = 10 \text{ m}$$

Check with the ratio of height to shadow: $\frac{1.6}{2.4} = \frac{10}{15} = \frac{2}{3}$ ✓`} />
          </div>
        </div>
      </section>

      <section id="algebra" className="tb-section" aria-labelledby="h-algebra">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-algebra" className="tb-h2 pg-h2">When the side is an unknown on both triangles</h2>
          <MathMd md={R`If the side lengths are written with a pronumeral, there is no pair of known numbers to divide. Write the two ratios as an equation and cross-multiply.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6</p>
            <MathMd md={R`Two triangles are similar. The small one has sides $5$ cm and $x$ cm. The matching sides on the big one are $8$ cm and $(x + 6)$ cm. Find $x$.

$$\frac{x}{5} = \frac{x + 6}{8}$$

$$8x = 5(x + 6)$$
$$8x = 5x + 30$$
$$3x = 30 \quad\Rightarrow\quad x = 10$$

Check: the big side is $10 + 6 = 16$ cm, and $\frac{16}{10} = \frac{8}{5} = 1.6$ ✓`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Matching sides by position, not by angle.** If one triangle is flipped or upside down (like the hourglass in worked example 4), the side at the bottom of one is not always the side at the bottom of the other. Match the side opposite each equal angle, or follow the letter order in the similarity statement.
- **Adding instead of multiplying.** In worked example 1, $4$ cm grows to $10$ cm. That is $\times 2.5$, not $+6$, so $6$ cm becomes $15$ cm, not $12$ cm.
- **Using part of a side.** In worked example 3, the big triangle’s side is $AB = 10$ cm, not $DB = 4$ cm. Using $DB$ gives $k = \frac{4}{6}$ and a base shorter than $DE$, which can’t be right.
- **Flipping the scale factor.** $k$ is new ÷ original. If you go from big to small, $k$ should be less than $1$. A quick “should the answer be bigger or smaller?” check catches this.
- **Rounding the scale factor too early.** $\frac{2}{3}$ written as $0.67$ turns $24 \times \frac{2}{3} = 16$ into $16.08$. Keep fractions, or the full calculator value, until the end.
- **Scaling an area by k.** Lengths scale by $k$, but areas scale by $k^2$. Double the sides and the area is four times as big.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Sketch the two triangles the same way round and label the matching sides before you calculate. Then open the answer to check.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Matched the wrong pair of sides? Study the mistake, not just the answer." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Similar triangles by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-congruence-similarity", text: "The conditions for congruent and similar triangles, and first missing-side questions." },
              { slug: "year-9-enlargements", text: "Enlargements and scale factors on the Cartesian plane: the transformation behind similarity." },
              { slug: "year-9-similar-triangles", text: "Missing sides, parallel lines, hourglass shapes and shadow problems with full working." },
              { slug: "year-10-geometric-reasoning", text: "Formal similarity proofs: choosing and justifying AAA, SSS, SAS or RHS." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
