import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import NegativeNumbersCalc from "@/components/maths/NegativeNumbersCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a checker: adding, subtracting, multiplying and dividing
// negative numbers. Built by the daily page task (Dec 2026); not yet read by
// Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example,
// practice answer and checker case was recomputed by script before
// publishing.

const PATH = "/maths/negative-numbers";
const TITLE = "Negative Numbers: Adding, Subtracting, Multiplying and Dividing (with Checker) | Tuterly";
const DESCRIPTION =
  "How to add, subtract, multiply and divide negative numbers: the sign rules, why minus a negative is a plus, worked examples and a free checker.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "Why does subtracting a negative number give a positive?", a: "Subtracting means adding the opposite, and the opposite of a negative number is positive. So 5 − (−3) is the same as 5 + 3 = 8. On a number line, taking away a debt of $3 leaves you $3 better off, which is a move to the right." },
  { q: "What is a negative times a negative?", a: "A positive. When two numbers with the same sign are multiplied or divided, the answer is positive, so (−4) × (−6) = 24 and (−20) ÷ (−5) = 4. When the signs are different, the answer is negative: (−4) × 6 = −24." },
  { q: "How do you add a positive and a negative number?", a: "Subtract the smaller size from the larger size, then give the answer the sign of the number with the larger size. For −9 + 4: 9 − 4 = 5, and 9 is the larger size with a negative sign, so the answer is −5." },
  { q: "Is −3² the same as (−3)²?", a: "No. (−3)² means (−3) × (−3) = 9. Without brackets, −3² means the negative of 3², so it is −9. Powers are worked out before the minus sign is applied, which is why calculators give −9 when you type −3²." },
  { q: "What about multiplying three or more negative numbers?", a: "Count the negative signs. An even number of negatives gives a positive answer, and an odd number gives a negative answer. (−2) × (−3) × (−5) has three negatives, so it is −30." },
  { q: "What year level learns negative numbers?", a: "In the Victorian Curriculum 2.0, Year 7 students compare, order, add and subtract integers (VC2M7N08), and Year 8 students use all four operations with integers and other rational numbers (VC2M8N04). Negative numbers then appear in every later algebra topic. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`$-12 + 7$`, a: R`Different signs: $12 - 7 = 5$, and the larger size is negative, so $-5$.` },
  { q: R`$-4 + (-15)$`, a: R`Same signs: $4 + 15 = 19$, keep the negative, so $-19$.` },
  { q: R`$3 - 10$`, a: R`$3 + (-10)$: $10 - 3 = 7$, larger size negative, so $-7$.` },
  { q: R`$-8 - (-13)$`, a: R`$-8 + 13$: $13 - 8 = 5$, larger size positive, so $5$.` },
  { q: R`$(-9) \times 7$`, a: R`$9 \times 7 = 63$, different signs, so $-63$.` },
  { q: R`$(-56) \div (-8)$`, a: R`$56 \div 8 = 7$, same signs, so $7$.` },
  { q: R`$(-2) \times (-5) \times (-4)$`, a: R`$2 \times 5 \times 4 = 40$, three negatives (odd), so $-40$.` },
  { q: R`$(-6)^2$ and $-6^2$`, a: R`$(-6)^2 = (-6) \times (-6) = 36$, but $-6^2 = -(6 \times 6) = -36$.` },
  { q: R`$-15 + 3 \times (-4)$`, a: R`Multiply first: $3 \times (-4) = -12$. Then $-15 + (-12) = -27$.` },
  { q: R`At 5 am the temperature in an alpine village was $-7°$C. By 1 pm it was $9°$C. How much did it rise?`, a: R`$9 - (-7) = 9 + 7 = 16$ degrees.` },
  { q: R`A submarine is at $-140$ m (below sea level). It rises $55$ m, then dives $80$ m. Where is it now?`, a: R`$-140 + 55 - 80 = -85 - 80 = -165$ m, so $165$ m below sea level.` },
  { q: R`The mean of $-3$, $8$, $-11$ and $-2$.`, a: R`Sum: $-3 + 8 + (-11) + (-2) = -8$. Mean $= -8 \div 4 = -2$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Negative numbers", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Negative numbers: adding, subtracting, multiplying and dividing"
      lead="Negative numbers are numbers less than zero, like a temperature of −5°C, a depth of −20 m or an overdrawn bank balance. Most mistakes with them come down to a handful of sign rules. Below: the number line, the rules for each of the four operations, why minus a negative is a plus, powers and order of operations, and a checker that marks your answer and shows the working."
      quickAnswer="Adding: same signs, add the sizes and keep the sign; different signs, subtract the smaller size from the larger and use the sign of the larger. Subtracting: add the opposite, so 5 − (−3) = 5 + 3 = 8. Multiplying and dividing: same signs give a positive, different signs give a negative, so (−4) × (−6) = 24 and (−20) ÷ 5 = −4."
      toc={[
        ["number-line", "The number line"],
        ["adding", "Adding"],
        ["subtracting", "Subtracting"],
        ["multiplying", "Multiplying and dividing"],
        ["calculator", "Checker"],
        ["powers", "Powers and order of operations"],
        ["contexts", "Word problems"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Mixed up your signs?"
      ctaText="Snap the question. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_negative_numbers"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Negative numbers: common questions"
      links={[
        { href: "/worksheets/year-7-integers", label: "Year 7 integers worksheets" },
        { href: "/worksheets/year-8-integer-operations", label: "Year 8 integer operations worksheets" },
        { href: "/maths/order-of-operations", label: "Order of operations" },
        { href: "/maths/expanding-brackets", label: "Expanding brackets" },
        { href: "/year-7-maths-test", label: "Year 7 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Still losing marks on negatives?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until the sign rules are automatic. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="number-line" className="tb-section" aria-labelledby="h-number-line">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-number-line" className="tb-h2 pg-h2">Negative numbers on a number line</h2>
          <MathMd md={R`Whole numbers and their negatives ($\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$) are called **integers**. On a number line, positive numbers sit to the right of $0$ and negative numbers to the left.

- Further **right** means **bigger**. So $-2 > -9$, even though $9$ looks bigger than $2$. Think of temperatures: $-2°$C is warmer than $-9°$C.
- The **size** of a number (its distance from $0$) ignores the sign. $-9$ and $9$ both have size $9$. This is also called the absolute value, written $|-9| = 9$.
- Every number has an **opposite** the same distance from $0$ on the other side: the opposite of $-4$ is $4$.

To order $3, -5, 0, -1, -12$ from smallest to largest, place them on the line and read left to right: $-12, -5, -1, 0, 3$.`} />
        </div>
      </section>

      <section id="adding" className="tb-section" aria-labelledby="h-adding">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-adding" className="tb-h2 pg-h2">Adding negative numbers</h2>
          <MathMd md={R`Adding a positive number moves you **right** on the number line. Adding a negative number moves you **left**. Two rules cover every case:

- **Same signs:** add the sizes and keep the sign. $-6 + (-9) = -15$.
- **Different signs:** subtract the smaller size from the larger size, and give the answer the sign of the number with the larger size.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a temperature that rises</p>
            <MathMd md={R`At midnight it is $-8°$C. By 6 am it has warmed up by $5$ degrees. What is the temperature at 6 am?

$$-8 + 5$$

The signs are different, so subtract the sizes: $8 - 5 = 3$.

The larger size, $8$, belongs to the negative number, so the answer is negative:
$$-8 + 5 = -3$$

It is $-3°$C at 6 am. On a number line: start at $-8$ and move $5$ to the right.`} />
          </div>
        </div>
      </section>

      <section id="subtracting" className="tb-section" aria-labelledby="h-subtracting">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-subtracting" className="tb-h2 pg-h2">Subtracting negative numbers</h2>
          <MathMd md={R`Turn every subtraction into an addition by **adding the opposite**:
$$a - b = a + (-b)$$
Then use the adding rules. When you subtract a negative, the two minus signs side by side become a plus. That is where "minus a negative is a plus" comes from.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 2: two subtractions</p>
            <MathMd md={R`Work out (a) $4 - 11$ and (b) $-6 - (-9)$.

**(a)** Add the opposite of $11$:
$$4 - 11 = 4 + (-11)$$
Different signs: $11 - 4 = 7$. The larger size is negative, so
$$4 - 11 = -7$$

**(b)** The opposite of $-9$ is $9$:
$$-6 - (-9) = -6 + 9$$
Different signs: $9 - 6 = 3$. The larger size is positive, so
$$-6 - (-9) = 3$$

Check (b) on a number line: start at $-6$, move $9$ to the right, and you land on $3$.`} />
          </div>
          <MathMd md={R`**Why it works.** Subtraction finds the gap between two numbers. From $-9$ up to $-6$ is a gap of $3$, so $-6 - (-9)$ must be $3$. If you owe a friend $\$9$ and they cancel that debt, you are $\$9$ better off: taking away a negative is a gain.`} />
        </div>
      </section>

      <section id="multiplying" className="tb-section" aria-labelledby="h-multiplying">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-multiplying" className="tb-h2 pg-h2">Multiplying and dividing negative numbers</h2>
          <MathMd md={R`Multiply or divide the sizes as normal, then decide the sign:

| Signs | Answer | Example |
|---|---|---|
| $+$ and $+$ | positive | $6 \times 4 = 24$ |
| $-$ and $-$ | positive | $(-6) \times (-4) = 24$ |
| $+$ and $-$ | negative | $6 \times (-4) = -24$ |
| $-$ and $+$ | negative | $(-24) \div 4 = -6$ |

**Same signs give a positive. Different signs give a negative.** The rule is the same for multiplying and dividing.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 3: the sign rules in action</p>
            <MathMd md={R`Work out (a) $(-7) \times (-6)$ (b) $-48 \div 6$ (c) $(-2) \times (-3) \times (-5)$.

**(a)** $7 \times 6 = 42$. Both negative, same signs, so positive:
$$(-7) \times (-6) = 42$$

**(b)** $48 \div 6 = 8$. One negative, different signs, so negative:
$$-48 \div 6 = -8$$

**(c)** Work in pairs: $(-2) \times (-3) = 6$, then $6 \times (-5) = -30$.

Quicker: count the negatives. Three is odd, so the answer is negative, and $2 \times 3 \times 5 = 30$:
$$(-2) \times (-3) \times (-5) = -30$$`} />
          </div>
          <MathMd md={R`**Why a negative times a negative is positive.** Look at the pattern as the first number goes down by $1$ each time:

| Calculation | Answer |
|---|---|
| $3 \times (-4)$ | $-12$ |
| $2 \times (-4)$ | $-8$ |
| $1 \times (-4)$ | $-4$ |
| $0 \times (-4)$ | $0$ |

Each answer goes **up** by $4$. Keep the pattern going and $(-1) \times (-4) = 4$, then $(-2) \times (-4) = 8$.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Negative numbers checker (with working)</h2>
          <p className="pg-intro">Choose the operation and type the two numbers. Add your own answer if you want it marked: the checker tells you if it’s right, or if you have the right size but the wrong sign, then shows the sign rule step by step.</p>
          <NegativeNumbersCalc placement="concept_negative_numbers_calc" />
        </div>
      </section>

      <section id="powers" className="tb-section" aria-labelledby="h-powers">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-powers" className="tb-h2 pg-h2">Powers and order of operations with negatives</h2>
          <MathMd md={R`Brackets decide what gets squared:

- $(-3)^2 = (-3) \times (-3) = 9$. The whole of $-3$ is squared.
- $-3^2 = -(3 \times 3) = -9$. Only the $3$ is squared, and the minus is applied afterwards.
- An odd power of a negative stays negative: $(-2)^3 = (-2) \times (-2) \times (-2) = -8$.

The usual order of operations still applies: brackets, then powers, then multiplication and division from left to right, then addition and subtraction from left to right.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 4: a longer calculation</p>
            <MathMd md={R`Work out $-2 \times (5 - 8) + (-12) \div 4$.

**Brackets first:** $5 - 8 = -3$, so the line becomes
$$-2 \times (-3) + (-12) \div 4$$

**Multiply and divide, left to right:**
$$-2 \times (-3) = 6 \qquad (-12) \div 4 = -3$$

**Then add:**
$$6 + (-3) = 3$$`} />
          </div>
        </div>
      </section>

      <section id="contexts" className="tb-section" aria-labelledby="h-contexts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-contexts" className="tb-h2 pg-h2">Negative numbers in word problems</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 5: a diver</p>
            <MathMd md={R`A diver is $18$ m below the surface, at $-18$ m. She swims up $7$ m, then down $12$ m. Where is she now?

Up is positive and down is negative:
$$-18 + 7 - 12$$
Left to right: $-18 + 7 = -11$, then $-11 - 12 = -23$.

She is at $-23$ m, which is $23$ m below the surface.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 6: the difference between two temperatures</p>
            <MathMd md={R`One winter's day the highest temperature was $14°$C and the lowest was $-9°$C. What was the difference?

Difference $=$ highest $-$ lowest:
$$14 - (-9) = 14 + 9 = 23$$

The temperature range was $23$ degrees: $9$ degrees from $-9$ up to $0$, then $14$ more up to $14$.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using the multiplying rule when adding.** "Two negatives make a positive" is only for multiplying and dividing. $-6 + (-9)$ is $-15$, not $15$.
- **Changing only one sign when subtracting.** In $-6 - (-9)$, the $-6$ stays as it is. Only the subtraction and the number straight after it change: $-6 + 9$.
- **Giving the answer the wrong sign.** In $-8 + 5$, the answer takes the sign of the number with the larger size ($-8$), so it is $-3$, not $3$.
- **Thinking $-9$ is bigger than $-2$.** On the number line, $-2$ is further right, so $-2 > -9$.
- **Squaring without brackets.** $-5^2 = -25$, but $(-5)^2 = 25$. Use brackets when you type a negative into a calculator.
- **Losing the sign of a long product.** Count the negatives: an odd number of them gives a negative answer.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Work each one out before you open the answer. You can also type any of them into the checker above.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost a mark to a sign slip? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Negative numbers by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-integers", text: "Comparing and ordering integers, and adding and subtracting positive and negative numbers." },
              { slug: "year-7-order-of-operations", text: "Order of operations with brackets, powers and negative numbers." },
              { slug: "year-8-integer-operations", text: "All four operations with integers, including multiplying and dividing negatives." },
              { slug: "year-10-linear-inequalities", text: "Flipping the inequality sign when you multiply or divide by a negative number." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
