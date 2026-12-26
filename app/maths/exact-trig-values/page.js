import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import ExactTrigCalc from "@/components/maths/ExactTrigCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: exact values of sin, cos and tan for 0°, 30°,
// 45°, 60° and 90° from the two special triangles. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and checker test case
// was recomputed by script before publishing.

const PATH = "/maths/exact-trig-values";
const TITLE = "Exact Trig Values for 30°, 45° and 60°: Table, Triangles and Checker | Tuterly";
const DESCRIPTION =
  "Exact values of sin, cos and tan for 30°, 45° and 60° from the two special triangles, with a table, worked examples, common mistakes and a checker.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What are the exact trig values?", a: "sin 30° = 1/2, sin 45° = √2/2 and sin 60° = √3/2. cos 30° = √3/2, cos 45° = √2/2 and cos 60° = 1/2. tan 30° = √3/3 (or 1/√3), tan 45° = 1 and tan 60° = √3. They come from two special right-angled triangles: the 45° triangle with sides 1, 1 and √2, and half of an equilateral triangle with sides 1, √3 and 2." },
  { q: "How do you remember the exact values?", a: "For sine at 0°, 30°, 45°, 60° and 90°, write √0/2, √1/2, √2/2, √3/2 and √4/2, which simplify to 0, 1/2, √2/2, √3/2 and 1. Cosine is the same list backwards. Tan is sine divided by cosine. If you forget, sketch the two special triangles and read the ratios off them." },
  { q: "Is 1/√2 the same as √2/2?", a: "Yes. Multiply the top and bottom of 1/√2 by √2 and you get √2/2. Writing it without a surd on the bottom is called rationalising the denominator. Both are exact, but many teachers and answer keys use the rationalised form, so check what your course expects." },
  { q: "Why is tan 90° undefined?", a: "tan θ = sin θ ÷ cos θ. At 90°, sin 90° = 1 and cos 90° = 0, so tan 90° would be 1 ÷ 0, and you can't divide by zero. In a right-angled triangle, as one angle gets closer to 90° the opposite side gets longer and longer compared with the adjacent side, so tan grows without limit." },
  { q: "Why learn exact values if I have a calculator?", a: "A calculator gives sin 60° as 0.866025..., which is rounded, while √3/2 is exact. Many tests have a non-calculator section, questions often ask for an exact answer such as 15√3 m, and later topics like the unit circle and trigonometric equations use exact values all the time." },
  { q: "What year level learns exact trig values?", a: "In the Victorian Curriculum 2.0, students start right-angled trigonometry in Year 9 (VC2M9SP01 and VC2M9M03). Exact values for 30°, 45° and 60° are often taught in Year 10 or 10A, and Year 10A uses them with the unit circle (VC2M10ASP03). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Write down the exact value of $\cos 60°$.`, a: R`$\cos 60° = \dfrac{1}{2}$` },
  { q: R`Write down the exact value of $\sin 45°$.`, a: R`$\sin 45° = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$` },
  { q: R`Write $\tan 30°$ with a rational denominator.`, a: R`$\tan 30° = \dfrac{1}{\sqrt{3}} = \dfrac{1 \times \sqrt{3}}{\sqrt{3} \times \sqrt{3}} = \dfrac{\sqrt{3}}{3}$` },
  { q: R`Evaluate $4 \cos 30° \times \tan 60°$.`, a: R`$4 \times \dfrac{\sqrt{3}}{2} \times \sqrt{3} = \dfrac{4 \times 3}{2} = 6$` },
  { q: R`Evaluate $(\sin 45°)^2 + (\cos 45°)^2$.`, a: R`$\left(\dfrac{\sqrt{2}}{2}\right)^2 + \left(\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{2}{4} + \dfrac{2}{4} = 1$` },
  { q: R`Evaluate $\dfrac{\sin 60°}{\cos 60°}$. Which single ratio is this?`, a: R`$\dfrac{\sqrt{3}}{2} \div \dfrac{1}{2} = \sqrt{3}$, which is $\tan 60°$.` },
  { q: R`A $20$ m support wire is fixed to the top of a mast and meets level ground at $60°$. Find the exact height of the mast.`, a: R`$h = 20 \sin 60° = 20 \times \dfrac{\sqrt{3}}{2} = 10\sqrt{3}$ m (about $17.32$ m)` },
  { q: R`A right-angled triangle has a hypotenuse of $9$ cm and an angle of $30°$. Find the exact length of the side adjacent to the $30°$ angle.`, a: R`$9 \cos 30° = 9 \times \dfrac{\sqrt{3}}{2} = \dfrac{9\sqrt{3}}{2}$ cm` },
  { q: R`Find $\theta$ if $\tan\theta = \sqrt{3}$ and $0° < \theta < 90°$.`, a: R`$\tan 60° = \sqrt{3}$, so $\theta = 60°$.` },
  { q: R`Find $\theta$ if $\sin\theta = \dfrac{1}{\sqrt{2}}$ and $0° < \theta < 90°$.`, a: R`$\dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2} = \sin 45°$, so $\theta = 45°$.` },
  { q: R`Is $\sin 60°$ the same as $2 \sin 30°$?`, a: R`No. $2 \sin 30° = 2 \times \dfrac{1}{2} = 1$, but $\sin 60° = \dfrac{\sqrt{3}}{2} \approx 0.87$. Doubling the angle does not double the sine.` },
  { q: R`In a right-angled triangle, the side opposite $\theta$ is $4$ and the hypotenuse is $8$. Find $\theta$ without a calculator.`, a: R`$\sin\theta = \dfrac{4}{8} = \dfrac{1}{2}$, and $\sin 30° = \dfrac{1}{2}$, so $\theta = 30°$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Exact trig values", path: PATH }]}
      eyebrow="Maths explained · Years 9 to 10A"
      h1="Exact trig values for 30°, 45° and 60°"
      lead="Type sin 60° into a calculator and you get 0.8660254..., a decimal that never ends. The exact value is √3/2. Sine, cosine and tangent of 30°, 45° and 60° all have exact values like this, and they come from just two triangles. Here’s the table, where each value comes from, a quick way to remember them, how to use them to find exact side lengths and angles, and a checker that marks your answer."
      quickAnswer="sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2. tan 30° = √3/3 (or 1/√3), tan 45° = 1, tan 60° = √3. They come from the 45° triangle with sides 1, 1 and √2, and half of an equilateral triangle, with sides 1, √3 and 2."
      toc={[
        ["table", "The exact values table"],
        ["triangles", "Where they come from"],
        ["remember", "How to remember them"],
        ["calculator", "Checker"],
        ["sides", "Finding exact side lengths"],
        ["angles", "Finding an angle without a calculator"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a trig question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_exact_trig"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Exact trig values: common questions"
      links={[
        { href: "/worksheets/year-10a-unit-circle", label: "Year 10A unit circle and exact values worksheets" },
        { href: "/worksheets/year-10-trigonometry", label: "Year 10 trigonometry worksheets" },
        { href: "/maths-tests/year-10/trigonometry", label: "Year 10 trigonometry topic test" },
        { href: "/maths/sohcahtoa", label: "SOH CAH TOA explained" },
        { href: "/maths/surds", label: "Surds and rationalising the denominator" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a non-calculator trig question?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="table" className="tb-section" aria-labelledby="h-table">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-table" className="tb-h2 pg-h2">The exact values table</h2>
          <MathMd md={R`| | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | undefined |

$\dfrac{\sqrt{2}}{2}$ is the same number as $\dfrac{1}{\sqrt{2}}$, and $\dfrac{\sqrt{3}}{3}$ is the same as $\dfrac{1}{\sqrt{3}}$. The second forms are what you read straight off the triangles; the first forms have a **rational denominator** (no surd on the bottom). Both are exact.

The values that matter most are the $30°$, $45°$ and $60°$ columns. The $0°$ and $90°$ columns come from the unit circle, and they’re worth knowing too.`} />
        </div>
      </section>

      <section id="triangles" className="tb-section" aria-labelledby="h-triangles">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-triangles" className="tb-h2 pg-h2">Where the values come from: the two special triangles</h2>
          <h3 className="pg-h3">The 45° triangle</h3>
          <svg className="mx-plot" viewBox="0 0 260 200" role="img" aria-label="A right-angled isosceles triangle with two shorter sides of length 1, a hypotenuse of length root 2 and two 45 degree angles">
            <polygon points="50,170 200,170 50,20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <polyline points="50,158 62,158 62,170" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x="125" y="190" textAnchor="middle">1</text>
            <text x="36" y="100" textAnchor="middle">1</text>
            <text x="138" y="88" textAnchor="start" className="mx-plot__mlabel">√2</text>
            <text x="166" y="164" textAnchor="middle" className="mx-plot__small">45°</text>
            <text x="55" y="66" textAnchor="start" className="mx-plot__small">45°</text>
          </svg>
          <MathMd md={R`Take a right-angled triangle with two equal shorter sides of length $1$. Its other two angles are equal, so each is $45°$. By Pythagoras, the hypotenuse is $\sqrt{1^2 + 1^2} = \sqrt{2}$. From either $45°$ angle, the opposite and adjacent sides are both $1$:

$$\sin 45° = \frac{1}{\sqrt{2}} \qquad \cos 45° = \frac{1}{\sqrt{2}}$$
$$\tan 45° = \frac{1}{1} = 1$$`} />
          <h3 className="pg-h3">The 30° and 60° triangle</h3>
          <svg className="mx-plot" viewBox="0 0 260 205" role="img" aria-label="An equilateral triangle of side 2 cut in half by a vertical line. The left half is a right-angled triangle with a base of 1, a height of root 3 and a hypotenuse of 2, with angles of 60 degrees at the base and 30 degrees at the top">
            <polygon points="30,180 230,180 130,6.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
            <polygon points="30,180 130,180 130,6.8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <polyline points="118,180 118,168 130,168" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x="80" y="198" textAnchor="middle">1</text>
            <text x="68" y="90" textAnchor="end">2</text>
            <text x="138" y="110" textAnchor="start" className="mx-plot__mlabel">√3</text>
            <text x="56" y="172" textAnchor="start" className="mx-plot__small">60°</text>
            <text x="117" y="64" textAnchor="middle" className="mx-plot__small">30°</text>
          </svg>
          <MathMd md={R`Start with an equilateral triangle with sides of $2$. Every angle is $60°$. Cut it in half from the top: the cut meets the base at a right angle, halves the base to $1$ and halves the top angle to $30°$. By Pythagoras, the height is $\sqrt{2^2 - 1^2} = \sqrt{3}$.

The shortest side, $1$, is opposite the smallest angle, $30°$. The side $\sqrt{3}$ is opposite $60°$. Reading the ratios from each angle:

$$\sin 30° = \frac{1}{2} \qquad \cos 30° = \frac{\sqrt{3}}{2}$$
$$\tan 30° = \frac{1}{\sqrt{3}}$$

$$\sin 60° = \frac{\sqrt{3}}{2} \qquad \cos 60° = \frac{1}{2}$$
$$\tan 60° = \frac{\sqrt{3}}{1} = \sqrt{3}$$

You don’t need to memorise the triangles at any particular size. Any $45°$ triangle has sides in the ratio $1 : 1 : \sqrt{2}$, and any triangle with angles $30°$, $60°$ and $90°$ has sides in the ratio $1 : \sqrt{3} : 2$.`} />
        </div>
      </section>

      <section id="remember" className="tb-section" aria-labelledby="h-remember">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-remember" className="tb-h2 pg-h2">A quick way to remember them</h2>
          <MathMd md={R`For $\sin$ at $0°, 30°, 45°, 60°, 90°$, count $0, 1, 2, 3, 4$ under a square root and put each over $2$:

$$\frac{\sqrt{0}}{2},\ \frac{\sqrt{1}}{2},\ \frac{\sqrt{2}}{2},\ \frac{\sqrt{3}}{2},\ \frac{\sqrt{4}}{2}$$

These simplify to

$$0,\ \frac{1}{2},\ \frac{\sqrt{2}}{2},\ \frac{\sqrt{3}}{2},\ 1$$

- **Cosine** is the same list **backwards**: $1, \tfrac{\sqrt{3}}{2}, \tfrac{\sqrt{2}}{2}, \tfrac{1}{2}, 0$. That’s because $\cos\theta = \sin(90° - \theta)$, so $\cos 30° = \sin 60°$ and $\cos 60° = \sin 30°$.
- **Tangent** is sine divided by cosine. For example, $\tan 60° = \dfrac{\sqrt{3}}{2} \div \dfrac{1}{2} = \sqrt{3}$.
- **Sense check:** $\sin$ goes **up** from $0$ to $1$ as the angle grows, and $\cos$ goes **down** from $1$ to $0$. So $\sin 60°$ must be the bigger of $\tfrac{1}{2}$ and $\tfrac{\sqrt{3}}{2}$.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Exact trig values checker</h2>
          <p className="pg-intro">Choose a ratio and an angle. Leave the answer box empty to see the exact value worked out from the special triangle, or type your answer first and it will be marked. It also tells you if you’ve given a decimal instead of an exact value, or swapped 30° and 60°.</p>
          <ExactTrigCalc placement="concept_exact_trig_calc" />
        </div>
      </section>

      <section id="sides" className="tb-section" aria-labelledby="h-sides">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-sides" className="tb-h2 pg-h2">Using exact values to find side lengths</h2>
          <MathMd md={R`The method is the usual SOH CAH TOA: label the sides from the angle, choose the ratio, then solve. The only difference is that you replace the ratio with its exact value instead of pressing the calculator, and you leave the surd in the answer.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: a ramp at 30°</p>
            <MathMd md={R`A ramp is $6$ m long and rises at $30°$ to the horizontal. Find the exact height it rises and the exact horizontal distance it covers.

1. The ramp is the hypotenuse. The height is opposite $30°$ and the horizontal distance is adjacent.
2. Height: $h = 6 \sin 30° = 6 \times \dfrac{1}{2} = 3$ m.
3. Horizontal distance: $d = 6 \cos 30° = 6 \times \dfrac{\sqrt{3}}{2} = 3\sqrt{3}$ m.

Check with Pythagoras: $3^2 + (3\sqrt{3})^2 = 9 + 27 = 36 = 6^2$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: an angle of elevation of 60°</p>
            <MathMd md={R`From a point on level ground $15$ m from the base of a tower, the angle of elevation of the top is $60°$. Find the exact height of the tower, then give it to $2$ decimal places.

1. The height $h$ is opposite $60°$ and the $15$ m is adjacent, so use tan.
$$\tan 60° = \frac{h}{15}$$
2. $h = 15 \tan 60° = 15\sqrt{3}$ m.
3. Only now use a calculator: $15\sqrt{3} = 25.98\ldots$, so about $25.98$ m.

**Answer:** $15\sqrt{3}$ m, or about $25.98$ m`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: the diagonal of a square</p>
            <MathMd md={R`The diagonal of a square is $8$ cm. Find the exact side length.

1. The diagonal cuts the square into two $45°$ triangles. The diagonal is the hypotenuse and each side is adjacent to a $45°$ angle.
2. $s = 8 \cos 45° = 8 \times \dfrac{\sqrt{2}}{2} = 4\sqrt{2}$ cm.

Check: $(4\sqrt{2})^2 + (4\sqrt{2})^2 = 32 + 32 = 64 = 8^2$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: when the unknown ends up on the bottom</p>
            <MathMd md={R`In a right-angled triangle, the side opposite a $30°$ angle is $7$ cm. Find the exact lengths of the hypotenuse $x$ and the side $a$ adjacent to the $30°$ angle.

1. Hypotenuse: $\sin 30° = \dfrac{7}{x}$, so $\dfrac{1}{2} = \dfrac{7}{x}$ and $x = 14$ cm.
2. Adjacent: $\tan 30° = \dfrac{7}{a}$, so $\dfrac{1}{\sqrt{3}} = \dfrac{7}{a}$ and $a = 7\sqrt{3}$ cm.

Check with the ratio $1 : \sqrt{3} : 2$: the sides are $7 : 7\sqrt{3} : 14$ ✓`} />
          </div>
        </div>
      </section>

      <section id="angles" className="tb-section" aria-labelledby="h-angles">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-angles" className="tb-h2 pg-h2">Finding an angle without a calculator</h2>
          <MathMd md={R`If a ratio simplifies to one of the values in the table, you can name the angle straight away. Work out the ratio, simplify it, then read the table backwards.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`In a right-angled triangle, the side adjacent to $\theta$ is $5\sqrt{3}$ and the hypotenuse is $10$. Find $\theta$.

1. Adjacent and hypotenuse means cos:
$$\cos\theta = \frac{5\sqrt{3}}{10} = \frac{\sqrt{3}}{2}$$
2. From the table, $\cos 30° = \dfrac{\sqrt{3}}{2}$, so $\theta = 30°$.

Sense check: cos is big when the angle is small, and $\tfrac{\sqrt{3}}{2} \approx 0.87$ is fairly big ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6: combining exact values</p>
            <MathMd md={R`Evaluate $2 \sin 60° \times \tan 30°$ without a calculator.

$$2 \times \frac{\sqrt{3}}{2} \times \frac{1}{\sqrt{3}} = \frac{2\sqrt{3}}{2\sqrt{3}} = 1$$

Using the unrationalised form $\tfrac{1}{\sqrt{3}}$ made the surds cancel neatly. Use whichever form makes the working easier.`} />
          </div>
          <MathMd md={R`Angles bigger than $90°$, such as $\sin 150°$ or $\cos 225°$, use the same values with a sign from the quadrant. That’s the unit circle, covered in the [Year 10A unit circle worksheets](/worksheets/year-10a-unit-circle).`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Swapping 30° and 60°.** $\sin 30° = \tfrac{1}{2}$ and $\sin 60° = \tfrac{\sqrt{3}}{2}$, not the other way round. The side of $1$ is opposite the $30°$ angle, the smallest side facing the smallest angle.
- **Writing the ratio upside down.** $\sin 45° = \tfrac{1}{\sqrt{2}}$, not $\sqrt{2}$. A sine or cosine can never be bigger than $1$, because the hypotenuse is the longest side.
- **Giving a decimal when the question says exact.** $0.866$ is not exact. Write $\tfrac{\sqrt{3}}{2}$, and round only if the question asks for a decimal as well.
- **Doubling the angle and doubling the answer.** $\sin 60° \neq 2 \sin 30°$. The left side is $\tfrac{\sqrt{3}}{2}$ and the right side is $1$.
- **Saying $\tan 90° = 0$ or $1$.** It’s undefined, because $\cos 90° = 0$ and you can’t divide by $0$.
- **Calculator in radians.** If you check an exact value on a calculator and $\sin 30$ doesn’t give $0.5$, switch the calculator to degrees.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">No calculator. Try each one before you open the answer, then use the checker for the single values.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Keep mixing up sin 30° and sin 60°? Snap the question and fix that one step." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Exact trig values by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-trigonometry", text: "SOH CAH TOA in right-angled triangles: the ratios the exact values come from." },
              { slug: "year-10-trigonometry", text: "Applied trigonometry, where exact answers like 15√3 m turn up in non-calculator questions." },
              { slug: "year-10a-unit-circle", text: "Exact values beyond 90° using reference angles and the signs in each quadrant." },
              { slug: "year-10a-trigonometric-equations", text: "Solving equations like 2 sin x = 1 using exact values." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
