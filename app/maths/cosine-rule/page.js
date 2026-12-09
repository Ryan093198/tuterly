import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import CosineRuleCalc from "@/components/maths/CosineRuleCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: the cosine rule for finding a side or an
// angle in any triangle. Built by the daily page task (Dec 2026); not yet read
// by Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example,
// practice answer and calculator case was recomputed by script before
// publishing.

const PATH = "/maths/cosine-rule";
const TITLE = "Cosine Rule: Formula, Finding a Side or an Angle, Examples and Calculator (Year 10A) | Tuterly";
const DESCRIPTION =
  "How to use the cosine rule c² = a² + b² − 2ab cos C to find a missing side or angle in any triangle, including obtuse angles. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the cosine rule?", a: "The cosine rule connects the three sides of any triangle with one of its angles: c² = a² + b² − 2ab cos C, where angle C sits opposite side c. It works in every triangle, not just right-angled ones, so it's the tool to reach for when SOH CAH TOA can't be used." },
  { q: "When do you use the cosine rule instead of the sine rule?", a: "Use the cosine rule when you know two sides and the angle between them (SAS) and want the third side, or when you know all three sides (SSS) and want an angle. Use the sine rule when you know a side and the angle opposite it, as a matching pair. If you can't make an opposite pair, the cosine rule is the one that works." },
  { q: "How do you find an angle with the cosine rule?", a: "Rearrange it to cos C = (a² + b² − c²) ÷ 2ab, where c is the side opposite the angle you want. Work out the fraction, then press shift cos (inverse cosine) on the calculator. For sides 6, 8 and 11, the angle opposite 11 has cos C = −21 ÷ 96 = −0.21875, so C ≈ 102.6°." },
  { q: "Why does the cosine rule give a negative cosine?", a: "The cosine of an obtuse angle (between 90° and 180°) is negative. So if a² + b² − c² comes out negative, angle C is obtuse, and inverse cosine gives the correct obtuse angle straight away. This is one advantage over the sine rule, which can't tell an acute angle from an obtuse one." },
  { q: "How is the cosine rule related to Pythagoras’ theorem?", a: "If angle C is 90°, then cos C = 0, the last term disappears and the rule becomes c² = a² + b², which is Pythagoras’ theorem. The −2ab cos C term is the correction for triangles that aren't right-angled: it makes c shorter when C is acute and longer when C is obtuse." },
  { q: "Why is my cosine rule answer wrong on the calculator?", a: "The two usual causes are a calculator in radian mode instead of degree mode, and typing the whole thing in one go so the calculator does a² + b² − 2ab first and then multiplies by cos C. Work out 2ab cos C as one number, subtract it from a² + b², and only then take the square root." },
  { q: "What year level learns the cosine rule?", a: "In the Victorian Curriculum 2.0 the sine, cosine and area rules for any triangle are Year 10A content (VC2M10ASP02), after right-angled trigonometry in Years 9 and 10. The cosine rule is then used throughout VCE Mathematical Methods and Specialist Mathematics." },
];

const PRACTICE = [
  { q: R`In triangle $ABC$, $a = 8$ cm, $b = 11$ cm and $C = 40^\circ$. Find $c$ to 2 decimal places.`, a: R`$c^2 = 64 + 121 - 176\cos 40^\circ \approx 185 - 134.82 = 50.18$, so $c \approx 7.08$ cm` },
  { q: R`Two sides of a triangle are $4.5$ m and $6$ m, and the angle between them is $95^\circ$. Find the third side.`, a: R`$c^2 = 20.25 + 36 - 54\cos 95^\circ \approx 56.25 + 4.71 = 60.96$, so $c \approx 7.81$ m` },
  { q: R`An isosceles triangle has two sides of $12$ cm with a $30^\circ$ angle between them. Find the length of the base.`, a: R`$c^2 = 144 + 144 - 288\cos 30^\circ \approx 288 - 249.42 = 38.58$, so $c \approx 6.21$ cm` },
  { q: R`A triangle has sides $7$, $9$ and $12$ cm. Find the angle opposite the $12$ cm side to 1 decimal place.`, a: R`$\cos C = \dfrac{49 + 81 - 144}{126} = \dfrac{-14}{126} \approx -0.1111$, so $C \approx 96.4^\circ$` },
  { q: R`A triangle has sides $10$, $13$ and $8$ m. Find the smallest angle.`, a: R`The smallest angle is opposite the shortest side, $8$: $\cos C = \dfrac{100 + 169 - 64}{260} = \dfrac{205}{260} \approx 0.7885$, so $C \approx 38.0^\circ$` },
  { q: R`Find the largest angle in a triangle with sides $4$, $5$ and $6$ cm.`, a: R`Opposite the $6$ cm side: $\cos C = \dfrac{16 + 25 - 36}{40} = \dfrac{5}{40} = 0.125$, so $C \approx 82.8^\circ$` },
  { q: R`Show that the largest angle in a triangle with sides $3$, $5$ and $7$ is exactly $120^\circ$.`, a: R`$\cos C = \dfrac{9 + 25 - 49}{30} = \dfrac{-15}{30} = -\dfrac{1}{2}$, and $\cos 120^\circ = -\dfrac{1}{2}$, so $C = 120^\circ$` },
  { q: R`Two hikers leave the same camp. One walks $5$ km and the other $7$ km, along straight paths $110^\circ$ apart. How far apart are they?`, a: R`$d^2 = 25 + 49 - 70\cos 110^\circ \approx 74 + 23.94 = 97.94$, so $d \approx 9.90$ km` },
  { q: R`A parallelogram has sides $6$ cm and $10$ cm and an angle of $70^\circ$. Find the length of its longer diagonal.`, a: R`The longer diagonal is opposite the $110^\circ$ angle: $d^2 = 36 + 100 - 120\cos 110^\circ \approx 177.04$, so $d \approx 13.31$ cm` },
  { q: R`Use the cosine rule to find the largest angle of a triangle with sides $8$, $15$ and $17$. What kind of triangle is it?`, a: R`$\cos C = \dfrac{64 + 225 - 289}{240} = 0$, so $C = 90^\circ$. It's right-angled, since $8^2 + 15^2 = 17^2$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Cosine rule", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="How to use the cosine rule"
      lead="SOH CAH TOA only works when there's a right angle. The cosine rule works in any triangle: give it two sides and the angle between them and it finds the third side, or give it all three sides and it finds any angle, obtuse ones included. Here's the formula, when to use it, worked examples with every step, and a calculator that shows the working."
      quickAnswer="Cosine rule: c² = a² + b² − 2ab cos C, where angle C is opposite side c. To find a side, you need the other two sides and the angle between them (SAS). To find an angle, you need all three sides (SSS) and the rearranged form cos C = (a² + b² − c²) ÷ 2ab. Keep the calculator in degree mode."
      toc={[
        ["formula", "The formula"],
        ["when", "When to use it"],
        ["side", "Finding a side"],
        ["obtuse", "When the angle is obtuse"],
        ["angle", "Finding an angle"],
        ["calculator", "Calculator"],
        ["problem", "A bearings problem"],
        ["pythagoras", "Link to Pythagoras"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a non-right-angled triangle?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_cosine_rule"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="The cosine rule: common questions"
      links={[
        { href: "/worksheets/year-10a-sine-cosine-rule", label: "Year 10A sine rule and cosine rule worksheets" },
        { href: "/maths-tests/year-10/trigonometry", label: "Year 10 and 10A trigonometry practice test" },
        { href: "/maths/sohcahtoa", label: "SOH CAH TOA for right-angled triangles" },
        { href: "/maths/bearings", label: "Bearings" },
        { href: "/maths/pythagoras-theorem", label: "Pythagoras’ theorem" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Not sure whether it's a sine rule or cosine rule question?"
      finalText="Snap the question with Tuterly. You’ll see which rule fits and each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The cosine rule formula</h2>
          <MathMd md={R`Label the triangle so each side has the same letter as the angle **opposite** it: side $a$ faces angle $A$, side $b$ faces angle $B$, side $c$ faces angle $C$.`} />
          <div className="mx-formula"><MathMd md={R`$$c^2 = a^2 + b^2 - 2ab\cos C$$`} /></div>
          <MathMd md={R`Rearranged to find an angle:

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab}$$

The pattern is the same whichever letters you use. The side on the left and the angle at the end always match, and the other two sides are the ones that make that angle. So for side $a$ it's $a^2 = b^2 + c^2 - 2bc\cos A$.`} />
        </div>
      </section>

      <section id="when" className="tb-section" aria-labelledby="h-when">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-when" className="tb-h2 pg-h2">When to use the cosine rule</h2>
          <MathMd md={R`Look at what you've been given before you pick a rule.

| You know | You want | Use |
|---|---|---|
| Two sides and the angle **between** them (SAS) | The third side | Cosine rule |
| All three sides (SSS) | Any angle | Cosine rule (rearranged) |
| A side and its **opposite** angle, plus one more side or angle | A side or angle | Sine rule |
| A right angle | A side or angle | Pythagoras or SOH CAH TOA |

A quick test: if you can't find a side and the angle opposite it that are both known, the sine rule can't start, and the cosine rule is the one to use.`} />
        </div>
      </section>

      <section id="side" className="tb-section" aria-labelledby="h-side">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-side" className="tb-h2 pg-h2">Finding a missing side</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`In triangle $ABC$, $a = 7$ cm, $b = 10$ cm and the angle between them is $C = 60^\circ$. Find side $c$ to 2 decimal places.

$$c^2 = a^2 + b^2 - 2ab\cos C$$
$$c^2 = 7^2 + 10^2 - 2 \times 7 \times 10 \times \cos 60^\circ$$
$$c^2 = 49 + 100 - 140 \times 0.5$$
$$c^2 = 149 - 70 = 79$$
$$c = \sqrt{79} \approx 8.89 \text{ cm}$$`} />
          </div>
          <MathMd md={R`Do it in that order: add the squares, work out $2ab\cos C$ as **one number**, subtract, and only then take the square root. Leaving out the square root at the end, and giving $79$ as the answer, is a very common slip.`} />
        </div>
      </section>

      <section id="obtuse" className="tb-section" aria-labelledby="h-obtuse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-obtuse" className="tb-h2 pg-h2">When the angle is obtuse</h2>
          <MathMd md={R`For an angle between $90^\circ$ and $180^\circ$ the cosine is **negative**, so you end up subtracting a negative. The third side comes out longer than it would with a right angle, which makes sense: opening the angle wider pushes the ends further apart.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Two sides of a garden bed are $5$ m and $8$ m, with an angle of $120^\circ$ between them. How long is the third side?

$$c^2 = 5^2 + 8^2 - 2 \times 5 \times 8 \times \cos 120^\circ$$
$$c^2 = 25 + 64 - 80 \times (-0.5)$$
$$c^2 = 89 + 40 = 129$$
$$c = \sqrt{129} \approx 11.36 \text{ m}$$

Check it's sensible: with a right angle the side would be $\sqrt{89} \approx 9.43$ m, and a wider angle should give a longer side. ✓`} />
          </div>
        </div>
      </section>

      <section id="angle" className="tb-section" aria-labelledby="h-angle">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-angle" className="tb-h2 pg-h2">Finding an angle from three sides</h2>
          <MathMd md={R`Put the side **opposite** the angle you want in the $c^2$ spot, then use

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: an obtuse angle</p>
            <MathMd md={R`A triangle has sides $6$ cm, $8$ cm and $11$ cm. Find the largest angle to 1 decimal place.

The largest angle is opposite the longest side, so $c = 11$:

$$\cos C = \frac{6^2 + 8^2 - 11^2}{2 \times 6 \times 8}$$
$$\cos C = \frac{36 + 64 - 121}{96} = \frac{-21}{96} = -0.21875$$
$$C = \cos^{-1}(-0.21875) \approx 102.6^\circ$$

The negative cosine told us before we pressed anything that the angle is obtuse.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: all three angles</p>
            <MathMd md={R`Find all three angles of a triangle with sides $a = 5$, $b = 7$ and $c = 9$.

$$\cos A = \frac{7^2 + 9^2 - 5^2}{2 \times 7 \times 9} = \frac{105}{126} \approx 0.8333, \quad A \approx 33.6^\circ$$
$$\cos B = \frac{5^2 + 9^2 - 7^2}{2 \times 5 \times 9} = \frac{57}{90} \approx 0.6333, \quad B \approx 50.7^\circ$$
$$\cos C = \frac{5^2 + 7^2 - 9^2}{2 \times 5 \times 7} = \frac{-7}{70} = -0.1, \quad C \approx 95.7^\circ$$

Check: $33.6 + 50.7 + 95.7 = 180^\circ$. ✓ The largest angle sits opposite the longest side, $9$.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Cosine rule calculator (with working)</h2>
          <p className="pg-intro">Find the third side from two sides and the angle between them, one angle from three sides, or all three angles at once. It checks the sides can really make a triangle and writes out every line.</p>
          <CosineRuleCalc placement="concept_cosine_rule_calc" />
        </div>
      </section>

      <section id="problem" className="tb-section" aria-labelledby="h-problem">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-problem" className="tb-h2 pg-h2">A bearings problem</h2>
          <MathMd md={R`In worded problems the triangle isn't drawn for you. Sketch it, mark what you know, and look for two sides with the angle between them.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: two boats</p>
            <MathMd md={R`Two boats leave a harbour at the same time. One travels $12$ km on a bearing of $040^\circ$ and the other travels $9$ km on a bearing of $115^\circ$. How far apart are they?

1. Both bearings are measured clockwise from north at the harbour, so the angle between the two paths is $115^\circ - 40^\circ = 75^\circ$.
2. That angle sits between the $12$ km and $9$ km sides, so it's SAS:

$$d^2 = 12^2 + 9^2 - 2 \times 12 \times 9 \times \cos 75^\circ$$
$$d^2 \approx 144 + 81 - 216 \times 0.2588$$
$$d^2 \approx 225 - 55.90 = 169.10$$
$$d \approx 13.00 \text{ km}$$`} />
          </div>
          <MathMd md={R`Keep the full value of $\cos 75^\circ$ in the calculator rather than typing in $0.2588$, so the final rounding is the only rounding.`} />
        </div>
      </section>

      <section id="pythagoras" className="tb-section" aria-labelledby="h-pythagoras">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-pythagoras" className="tb-h2 pg-h2">How it links to Pythagoras’ theorem</h2>
          <MathMd md={R`Set $C = 90^\circ$. Since $\cos 90^\circ = 0$, the last term vanishes:

$$c^2 = a^2 + b^2 - 2ab \times 0 = a^2 + b^2$$

That's Pythagoras’ theorem. So the cosine rule is Pythagoras with a correction term:

- $C$ less than $90^\circ$: $\cos C$ is positive, you subtract, and $c$ is shorter than in a right-angled triangle.
- $C$ more than $90^\circ$: $\cos C$ is negative, you add, and $c$ is longer.

It also works the other way. Sides $8$, $15$ and $17$ give $\cos C = \dfrac{64 + 225 - 289}{240} = 0$, so the triangle has a right angle.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Radian mode.** $\cos 60$ in radians is about $-0.95$, not $0.5$. Check for a small D or DEG on the screen.
- **Subtracting before multiplying.** $149 - 140 \times 0.5$ is $79$, not $9 \times 0.5 = 4.5$. Work out $2ab\cos C$ first, or use brackets.
- **Using the wrong angle.** The angle in the formula must be the one **between** the two known sides and opposite the side you want.
- **Putting the wrong side in the $c^2$ spot when finding an angle.** The side you subtract is the one opposite the angle you're finding.
- **Forgetting the square root.** $c^2 = 79$ means $c \approx 8.89$, not $79$.
- **Dropping the negative.** For an obtuse angle, $-2ab\cos C$ becomes a positive number. Losing the sign gives a side that's too short.
- **Rounding too early.** Keep full values in the calculator and round once at the end.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Work each one out before you open the answer. Sides are rounded to 2 decimal places and angles to 1 decimal place, with full accuracy kept in between.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on a triangle without a right angle? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Trigonometry by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-trigonometry", text: "Labelling sides and using sine, cosine and tangent in right-angled triangles." },
              { slug: "year-10-trigonometry", text: "Right-angled trigonometry in context, including bearings." },
              { slug: "year-10a-sine-cosine-rule", text: "The sine rule, the cosine rule and the area of any triangle." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
