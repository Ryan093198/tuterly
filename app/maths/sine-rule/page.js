import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import SineRuleCalc from "@/components/maths/SineRuleCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: the sine rule for a missing side or angle in
// any triangle, including the ambiguous case. Built by the daily page task
// (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/sine-rule";
const TITLE = "Sine Rule: Formula, Finding Sides and Angles, the Ambiguous Case and Calculator (Year 10A) | Tuterly";
const DESCRIPTION =
  "How to use the sine rule a/sin A = b/sin B to find a missing side or angle in any triangle, and how to spot the ambiguous case. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the sine rule?", a: "The sine rule says that in any triangle, each side divided by the sine of the angle opposite it gives the same number: a ÷ sin A = b ÷ sin B = c ÷ sin C. It works in triangles without a right angle, so you can find missing sides and angles when SOH CAH TOA doesn't apply." },
  { q: "When do you use the sine rule?", a: "Use it when you know a side and the angle directly opposite it (a matching pair), plus one more side or angle. Two angles and any side also works, because the third angle is 180° minus the other two, which always gives you a pair. If you have two sides and the angle between them, or all three sides, use the cosine rule instead." },
  { q: "Which way up should I write the sine rule?", a: "Put the thing you're looking for on top. To find a side, use a ÷ sin A = b ÷ sin B, so the unknown side is in a numerator. To find an angle, flip it to sin A ÷ a = sin B ÷ b, so the unknown sine is on top. Both versions are the same rule, and choosing well saves a rearranging step." },
  { q: "What is the ambiguous case of the sine rule?", a: "When you know two sides and an angle that is not between them (SSA), there can be two different triangles that fit. Inverse sine gives an acute angle B, but 180° − B has the same sine. If the given angle plus 180° − B is still less than 180°, both triangles are possible and you should give both answers unless the question rules one out." },
  { q: "How do you know if there is no triangle?", a: "If your working gives sin B greater than 1, there is no triangle. No angle has a sine above 1, which means the side opposite the known angle is too short to reach the third side. For example, a = 5, A = 40° and b = 9 give sin B ≈ 1.157, so the triangle can't exist." },
  { q: "Can you use the sine rule in a right-angled triangle?", a: "Yes. Since sin 90° = 1, the sine rule still works and gives the same answers as SOH CAH TOA. In practice, SOH CAH TOA is quicker when there's a right angle, so save the sine rule for triangles that don't have one." },
  { q: "What year level learns the sine rule?", a: "In the Victorian Curriculum 2.0 the sine rule, cosine rule and area rule for any triangle are Year 10A content (VC2M10ASP02), after right-angled trigonometry in Years 9 and 10. The sine rule is then used throughout VCE Mathematical Methods and Specialist Mathematics." },
];

const PRACTICE = [
  { q: R`In triangle $ABC$, $A = 50^\circ$, $B = 60^\circ$ and $a = 10$ cm. Find $b$ to 2 decimal places.`, a: R`$b = \dfrac{10 \sin 60^\circ}{\sin 50^\circ} \approx 11.31$ cm` },
  { q: R`In triangle $ABC$, $A = 72^\circ$, $B = 48^\circ$ and $b = 14$ m. Find $a$.`, a: R`$a = \dfrac{14 \sin 72^\circ}{\sin 48^\circ} \approx 17.92$ m` },
  { q: R`A triangle has angles of $35^\circ$ and $105^\circ$. The side opposite the $35^\circ$ angle is $6$ cm. Find the side opposite the $105^\circ$ angle.`, a: R`$\dfrac{6 \sin 105^\circ}{\sin 35^\circ} \approx 10.10$ cm` },
  { q: R`Two angles of a triangle are $44^\circ$ and $81^\circ$, and the side between them is $20$ m. Find the side opposite the $81^\circ$ angle.`, a: R`The third angle is $180^\circ - 44^\circ - 81^\circ = 55^\circ$, and it is opposite the $20$ m side. So the side is $\dfrac{20 \sin 81^\circ}{\sin 55^\circ} \approx 24.11$ m` },
  { q: R`In triangle $ABC$, $a = 15$, $A = 80^\circ$ and $b = 11$. Find $B$ to 1 decimal place. Is there a second triangle?`, a: R`$\sin B = \dfrac{11 \sin 80^\circ}{15} \approx 0.7222$, so $B \approx 46.2^\circ$. The other option, $133.8^\circ$, plus $80^\circ$ is more than $180^\circ$, so there is only one triangle.` },
  { q: R`In triangle $ABC$, $a = 9$, $A = 30^\circ$ and $b = 12$. Find all possible values of $B$.`, a: R`$\sin B = \dfrac{12 \times 0.5}{9} \approx 0.6667$, so $B \approx 41.8^\circ$ or $B \approx 138.2^\circ$. Both fit, since $30^\circ + 138.2^\circ < 180^\circ$.` },
  { q: R`Show that no triangle has $a = 5$, $A = 40^\circ$ and $b = 9$.`, a: R`$\sin B = \dfrac{9 \sin 40^\circ}{5} \approx 1.157$. A sine can't be more than $1$, so no triangle exists.` },
  { q: R`In triangle $ABC$, $a = 6$, $A = 30^\circ$ and $b = 12$. Find $B$. How many triangles are there?`, a: R`$\sin B = \dfrac{12 \times 0.5}{6} = 1$, so $B = 90^\circ$ exactly. There is one triangle, and it is right-angled.` },
  { q: R`In triangle $ABC$, $B = 118^\circ$, $b = 20$ cm and $a = 13$ cm. Find $A$ to 1 decimal place.`, a: R`$\sin A = \dfrac{13 \sin 118^\circ}{20} \approx 0.5739$, so $A \approx 35.0^\circ$. $B$ is already obtuse, so $A$ must be acute and there's only one answer.` },
  { q: R`Two people stand $500$ m apart on a straight beach. The angles between the beach and their lines of sight to a buoy are $58^\circ$ and $71^\circ$. How far is the buoy from the person at the $58^\circ$ angle?`, a: R`The angle at the buoy is $180^\circ - 58^\circ - 71^\circ = 51^\circ$. The distance wanted is opposite the $71^\circ$ angle: $\dfrac{500 \sin 71^\circ}{\sin 51^\circ} \approx 608.33$ m` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Sine rule", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="How to use the sine rule"
      lead="The sine rule finds missing sides and angles in triangles that don't have a right angle. All it needs is one side with the angle opposite it, plus one more piece of information. Below is the formula, how to set it up for a side or an angle, the ambiguous case that catches out so many students, and a calculator that writes out the working."
      quickAnswer="Sine rule: a ÷ sin A = b ÷ sin B = c ÷ sin C, where each side is opposite the angle with the same letter. To find a side, use b = a × sin B ÷ sin A. To find an angle, use sin B = b × sin A ÷ a, then inverse sine. When you're given two sides and an angle that isn't between them, check whether 180° minus your angle also fits, because there may be two triangles."
      toc={[
        ["formula", "The formula"],
        ["when", "When to use it"],
        ["side", "Finding a side"],
        ["angle", "Finding an angle"],
        ["ambiguous", "The ambiguous case"],
        ["calculator", "Calculator"],
        ["problem", "A distance problem"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Not sure whether a triangle has one answer or two?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_sine_rule"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="The sine rule: common questions"
      links={[
        { href: "/worksheets/year-10a-sine-cosine-rule", label: "Year 10A sine rule and cosine rule worksheets" },
        { href: "/maths-tests/year-10/trigonometry", label: "Year 10 and 10A trigonometry practice test" },
        { href: "/maths/cosine-rule", label: "The cosine rule" },
        { href: "/maths/sohcahtoa", label: "SOH CAH TOA for right-angled triangles" },
        { href: "/maths/bearings", label: "Bearings" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Stuck on a triangle without a right angle?"
      finalText="Snap the question with Tuterly. You’ll see whether it needs the sine rule or the cosine rule and every line of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The sine rule formula</h2>
          <MathMd md={R`Name the angles with capital letters and give each side the lower-case letter of the angle **opposite** it. So side $a$ faces angle $A$, and so on.`} />
          <div className="mx-formula"><MathMd md={R`$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$`} /></div>
          <MathMd md={R`You only ever use two of the three fractions at once. Flipping both sides gives the version that's easier for angles:

$$\frac{\sin A}{a} = \frac{\sin B}{b}$$

In words: the longest side is opposite the largest angle, and the ratio of a side to the sine of its opposite angle never changes within one triangle.`} />
        </div>
      </section>

      <section id="when" className="tb-section" aria-labelledby="h-when">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-when" className="tb-h2 pg-h2">When to use the sine rule</h2>
          <MathMd md={R`The sine rule needs a **complete pair**: a side and the angle opposite it, both known. Then one more fact lets you find something else.

| You know | Use |
|---|---|
| Two angles and any side (AAS or ASA) | Sine rule, after finding the third angle if needed |
| Two sides and an angle **not** between them (SSA) | Sine rule, and check for two triangles |
| Two sides and the angle **between** them (SAS) | [Cosine rule](/maths/cosine-rule) |
| All three sides (SSS) | [Cosine rule](/maths/cosine-rule) |
| A right angle | [SOH CAH TOA](/maths/sohcahtoa) or Pythagoras |

If you're given two angles but the known side isn't opposite either of them, work out the third angle first ($180^\circ$ minus the other two). That angle will be opposite your side, and now you have a pair.`} />
        </div>
      </section>

      <section id="side" className="tb-section" aria-labelledby="h-side">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-side" className="tb-h2 pg-h2">Finding a missing side</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`In triangle $ABC$, $A = 42^\circ$, $B = 75^\circ$ and $a = 9$ cm. Find $b$ to 2 decimal places.

Side $a$ and angle $A$ are the known pair. Put the unknown side on top:

$$\frac{b}{\sin 75^\circ} = \frac{9}{\sin 42^\circ}$$

Multiply both sides by $\sin 75^\circ$:

$$b = \frac{9 \sin 75^\circ}{\sin 42^\circ}$$
$$b \approx \frac{9 \times 0.9659}{0.6691} \approx 12.99 \text{ cm}$$

Check: $B$ is bigger than $A$, so $b$ should be longer than $a$. It is. ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: find the third angle first</p>
            <MathMd md={R`In triangle $PQR$, $P = 38^\circ$, $R = 110^\circ$ and $r = 15$ m. Find $q$.

Side $q$ is opposite angle $Q$, which isn't given. Find it first:

$$Q = 180^\circ - 38^\circ - 110^\circ = 32^\circ$$

Now use the known pair $r$ and $R$:

$$\frac{q}{\sin 32^\circ} = \frac{15}{\sin 110^\circ}$$
$$q = \frac{15 \sin 32^\circ}{\sin 110^\circ} \approx 8.46 \text{ m}$$

The same pair gives the last side too: $p = \dfrac{15 \sin 38^\circ}{\sin 110^\circ} \approx 9.83$ m. The $15$ m side is the longest because it faces the largest angle.`} />
          </div>
        </div>
      </section>

      <section id="angle" className="tb-section" aria-labelledby="h-angle">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-angle" className="tb-h2 pg-h2">Finding a missing angle</h2>
          <MathMd md={R`Flip the rule so the sines are on top, solve for the sine, then use inverse sine (shift sin) with the calculator in **degree** mode.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`In triangle $ABC$, $a = 12$ cm, $A = 65^\circ$ and $b = 10$ cm. Find angle $B$ to 1 decimal place.

$$\frac{\sin B}{10} = \frac{\sin 65^\circ}{12}$$
$$\sin B = \frac{10 \sin 65^\circ}{12} \approx 0.7553$$
$$B = \sin^{-1}(0.7553) \approx 49.0^\circ$$

Could $B$ be $180^\circ - 49.0^\circ = 131.0^\circ$ instead? That would make $A + B = 196^\circ$, which is too big, so $B \approx 49.0^\circ$ is the only answer. A quicker way to see it: $b$ is shorter than $a$, so $B$ must be smaller than $A$, which is acute.`} />
          </div>
        </div>
      </section>

      <section id="ambiguous" className="tb-section" aria-labelledby="h-ambiguous">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-ambiguous" className="tb-h2 pg-h2">The ambiguous case: when there are two triangles</h2>
          <MathMd md={R`An angle and its supplement have the same sine. For example, $\sin 30^\circ = \sin 150^\circ = 0.5$. Your calculator only ever gives the acute one, so when you're finding an angle you need to ask whether the obtuse one also works.

This only happens when you know two sides and an angle that is **not** between them, and the side opposite the known angle is the **shorter** of the two. Picture that side as a swinging arm: it can meet the base in two different places.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: two answers</p>
            <MathMd md={R`In triangle $ABC$, $A = 40^\circ$, $a = 8$ cm and $b = 11$ cm. Find all possible values of $B$, then the matching values of $C$ and $c$.

$$\sin B = \frac{11 \sin 40^\circ}{8} \approx 0.8838$$

Option 1: $B = \sin^{-1}(0.8838) \approx 62.1^\circ$

Option 2: $B = 180^\circ - 62.1^\circ \approx 117.9^\circ$

Test option 2: $40^\circ + 117.9^\circ = 157.9^\circ$, which is less than $180^\circ$, so it fits. There are **two triangles**:

| | $B$ | $C$ | $c$ |
|---|---|---|---|
| Triangle 1 | $62.1^\circ$ | $77.9^\circ$ | $12.17$ cm |
| Triangle 2 | $117.9^\circ$ | $22.1^\circ$ | $4.68$ cm |

Each $c$ comes from $c = \dfrac{8 \sin C}{\sin 40^\circ}$, using full-accuracy angles.`} />
          </div>
          <MathMd md={R`A quick checklist when you're finding an angle with the sine rule:

1. Work out $\sin B$. If it's **more than 1**, there is no triangle.
2. If it's **exactly 1**, $B = 90^\circ$ and there's one right-angled triangle.
3. Otherwise find the acute $B$, then test $180^\circ - B$. If the known angle plus $180^\circ - B$ is under $180^\circ$, there are two triangles.

If the question includes a diagram or says the angle is acute or obtuse, use that to pick one.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Sine rule calculator (with working)</h2>
          <p className="pg-intro">Find a side from a side and its opposite angle plus one more angle, or find an angle from a side, its opposite angle and one more side. In angle mode it checks for the ambiguous case and shows every triangle that fits.</p>
          <SineRuleCalc placement="concept_sine_rule_calc" />
        </div>
      </section>

      <section id="problem" className="tb-section" aria-labelledby="h-problem">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-problem" className="tb-h2 pg-h2">A distance problem: across a river</h2>
          <MathMd md={R`Surveyors use the sine rule to find distances they can't measure directly. Sketch the triangle and look for a side with its opposite angle.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a tree on the far bank</p>
            <MathMd md={R`Points $P$ and $Q$ are $80$ m apart along a straight riverbank. A tree $T$ stands on the opposite bank. The angle $TPQ$ is $62^\circ$ and the angle $TQP$ is $51^\circ$. Find the distance $PT$, then the width of the river.

1. The angle at the tree is $180^\circ - 62^\circ - 51^\circ = 67^\circ$. It's opposite the $80$ m side, so that's the known pair.
2. $PT$ is opposite the $51^\circ$ angle at $Q$:

$$\frac{PT}{\sin 51^\circ} = \frac{80}{\sin 67^\circ}$$
$$PT = \frac{80 \sin 51^\circ}{\sin 67^\circ} \approx 67.54 \text{ m}$$

3. The width is the perpendicular distance from $T$ to the bank. In the right-angled triangle with hypotenuse $PT$ and angle $62^\circ$ at $P$:

$$\text{width} = PT \sin 62^\circ = \frac{80 \sin 51^\circ}{\sin 67^\circ} \times \sin 62^\circ \approx 59.64 \text{ m}$$

Keep $PT$ unrounded in the calculator for step 3, so the only rounding is at the end.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Pairing a side with the wrong angle.** Each side goes with the angle **opposite** it, not one at its end. Label the triangle before you substitute.
- **Using the sine rule without a complete pair.** With two sides and the angle between them, there's no pair to start from. That's a cosine rule question.
- **Forgetting to find the third angle.** If the known side isn't opposite a known angle, subtract the two angles from $180^\circ$ first.
- **Missing the second triangle.** When finding an angle from two sides and a non-included angle, always test $180^\circ - B$. Losing the obtuse answer costs marks in Year 10A tests.
- **Giving two answers when only one works.** If the known angle plus $180^\circ - B$ is $180^\circ$ or more, the obtuse option is impossible.
- **Radian mode.** $\sin 42$ in radians is about $-0.92$. Check for D or DEG on the screen.
- **Rounding the sine too early.** Store $\sin B$ or use the answer key, and round only the final answer.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Sides are rounded to 2 decimal places and angles to 1 decimal place, with full accuracy kept in between.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got the acute angle but missed the obtuse one? Snap that question first." />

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
