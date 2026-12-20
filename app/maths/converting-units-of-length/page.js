import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import LengthUnitsCalc from "@/components/maths/LengthUnitsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: mm, cm, m and km, the conversion ladder,
// moving the decimal point, mixed units, ordering lengths and perimeter
// problems in mixed units. Built by the daily page task (Dec 2026); not yet
// read by Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every
// example, practice answer and converter case was recomputed by script
// before publishing.

const PATH = "/maths/converting-units-of-length";
const TITLE = "Converting Units of Length: mm, cm, m and km, Converter | Tuterly";
const DESCRIPTION =
  "How to convert mm to cm, cm to m and m to km: when to multiply or divide, moving the decimal point, mixed units. Worked examples and a free converter.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you convert units of length?", a: "Use the facts 1 cm = 10 mm, 1 m = 100 cm and 1 km = 1000 m. Going to a smaller unit, multiply, because you need more of the smaller unit. Going to a bigger unit, divide. So 4.5 m is 4.5 × 100 = 450 cm, and 2750 m is 2750 ÷ 1000 = 2.75 km." },
  { q: "How many millimetres are in a metre?", a: "There are 1000 millimetres in a metre, because 1 m = 100 cm and each centimetre is 10 mm: 100 × 10 = 1000. The prefix milli means one thousandth, so a millimetre is one thousandth of a metre." },
  { q: "How do you convert cm to km?", a: "Divide by 100 to get metres, then by 1000 to get kilometres, which is dividing by 100 000 altogether. 12 500 cm is 125 m, which is 0.125 km. The decimal point moves 5 places to the left." },
  { q: "Do you multiply or divide when converting mm to cm?", a: "Divide by 10. Centimetres are bigger than millimetres, so you need fewer of them: 85 mm is 8.5 cm. Going the other way, from cm to mm, multiply by 10: 7.2 cm is 72 mm." },
  { q: "How do you write 3 m 7 cm in metres?", a: "Change the centimetres to metres and add. 7 cm is 7 ÷ 100 = 0.07 m, so 3 m 7 cm is 3.07 m. A common slip is writing 3.7 m, but that would be 3 m 70 cm." },
  { q: "How do you compare lengths in different units?", a: "Convert them all to the same unit first, usually the smallest one so there are no decimals. To order 0.8 m, 75 cm and 790 mm, write them as 800 mm, 750 mm and 790 mm. From shortest: 75 cm, 790 mm, 0.8 m." },
  { q: "What year level learns converting units of length?", a: "In the Victorian Curriculum 2.0, converting between common metric units of length is Year 6 measurement (VC2M6M01). Year 7 uses it all the time in perimeter, area and scale drawings, and Year 8 extends it to units of area and volume, where the factors are squared and cubed. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Convert 7.2 cm to millimetres.`, a: R`mm are smaller, so multiply by 10: $7.2 \times 10 =$ **72 mm**` },
  { q: R`Convert 3.8 m to centimetres.`, a: R`$3.8 \times 100 =$ **380 cm**` },
  { q: R`Convert 4600 m to kilometres.`, a: R`km are bigger, so divide by 1000: $4600 \div 1000 =$ **4.6 km**` },
  { q: R`Convert 950 mm to metres.`, a: R`$950 \div 1000 =$ **0.95 m** (or $950 \div 10 = 95$ cm, then $95 \div 100 = 0.95$ m)` },
  { q: R`Convert 0.025 km to centimetres.`, a: R`$0.025 \times 1000 = 25$ m, then $25 \times 100 =$ **2500 cm**` },
  { q: R`Write 6 m 4 cm in metres.`, a: R`$4 \text{ cm} = 0.04$ m, so **6.04 m** (not 6.4 m)` },
  { q: R`Convert 12 500 cm to kilometres.`, a: R`$12\,500 \div 100 = 125$ m, then $125 \div 1000 =$ **0.125 km**` },
  { q: R`Write these from shortest to longest: 1.5 m, 145 cm, 1520 mm, 0.0014 km.`, a: R`In mm: 1500, 1450, 1520, 1400. Shortest to longest: **0.0014 km, 145 cm, 1.5 m, 1520 mm**` },
  { q: R`A 2.4 m length of ribbon is cut into pieces 30 cm long. How many pieces are there?`, a: R`$2.4 \text{ m} = 240$ cm, and $240 \div 30 =$ **8 pieces**` },
  { q: R`A fun run is 5 km. Ava has run 3750 m. How much further does she have to go, in kilometres?`, a: R`$3750 \text{ m} = 3.75$ km, and $5 - 3.75 =$ **1.25 km**` },
  { q: R`A garden bed is 2.6 m long and 85 cm wide. Find its perimeter in metres.`, a: R`$85 \text{ cm} = 0.85$ m. $P = 2 \times (2.6 + 0.85) = 2 \times 3.45 =$ **6.9 m**` },
  { q: R`Find 45 mm + 3.2 cm + 0.1 m, in centimetres.`, a: R`$4.5 + 3.2 + 10 =$ **17.7 cm**` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Converting units of length", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Converting units of length: mm, cm, m and km"
      lead="Millimetres, centimetres, metres and kilometres all measure length, and changing from one to another comes down to three facts and one decision: multiply or divide? Below: the conversion ladder, why the decimal point moves, worked examples going both ways, mixed units like 3 m 7 cm, ordering lengths, and a converter that shows every step."
      quickAnswer="To convert units of length, use 1 cm = 10 mm, 1 m = 100 cm and 1 km = 1000 m. Going to a smaller unit, multiply (you need more of them). Going to a bigger unit, divide. For example, 4.5 m = 4.5 × 100 = 450 cm, and 2750 m = 2750 ÷ 1000 = 2.75 km."
      toc={[
        ["facts", "The conversion facts"],
        ["ladder", "The conversion ladder"],
        ["examples", "Worked examples"],
        ["calculator", "Converter"],
        ["decimal-point", "Moving the decimal point"],
        ["mixed", "Mixed units"],
        ["compare", "Comparing and ordering lengths"],
        ["problems", "Problems with mixed units"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a measurement question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_length_units"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Converting units of length: common questions"
      links={[
        { href: "/worksheets/year-7-area-perimeter", label: "Year 7 area and perimeter worksheets" },
        { href: "/worksheets/year-8-converting-units-of-area-volume", label: "Year 8 converting units of area and volume worksheets" },
        { href: "/maths-tests/year-7/measurement", label: "Year 7 measurement practice test" },
        { href: "/worksheets/year-7-scale-drawings", label: "Year 7 scale drawings worksheets" },
        { href: "/maths/speed-distance-time", label: "Speed, distance and time" },
        { href: "/maths/scientific-notation", label: "Scientific notation" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a units question?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="facts" className="tb-section" aria-labelledby="h-facts">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-facts" className="tb-h2 pg-h2">The conversion facts</h2>
          <MathMd md={R`Every metric length unit is based on the metre, and the prefix tells you how big it is: **milli** means one thousandth, **centi** means one hundredth and **kilo** means one thousand. That gives the four facts you need:

- **1 cm = 10 mm** (a fingernail is about 1 cm wide)
- **1 m = 100 cm** (a big step is about 1 m)
- **1 km = 1000 m** (about 12 minutes of brisk walking)
- **1 m = 1000 mm** (from the first two facts: 100 × 10 = 1000)

Then one decision for every conversion:`} />
          <div className="mx-formula"><MathMd md={R`$$\begin{aligned} \text{to a smaller unit} &: \ \times \\ \text{to a bigger unit} &: \ \div \end{aligned}$$`} /></div>
          <MathMd md={R`Going to a **smaller** unit, you need **more** of them, so **multiply**. Going to a **bigger** unit, you need **fewer** of them, so **divide**. A 2 m plank is 200 cm long: the number got bigger because centimetres are small.`} />
        </div>
      </section>

      <section id="ladder" className="tb-section" aria-labelledby="h-ladder">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-ladder" className="tb-h2 pg-h2">The conversion ladder</h2>
          <MathMd md={R`Put the units in order of size and write the factor between each pair. To convert, walk along the ladder one rung at a time.

| Convert | Do this |
|---|---|
| km to m | × 1000 |
| m to cm | × 100 |
| cm to mm | × 10 |
| mm to cm | ÷ 10 |
| cm to m | ÷ 100 |
| m to km | ÷ 1000 |

When you jump more than one rung, multiply the factors together:

| Conversion | Factor |
|---|---|
| m and mm | 100 × 10 = 1000 |
| km and cm | 1000 × 100 = 100 000 |
| km and mm | 1000 × 100 × 10 = 1 000 000 |`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: metres to centimetres</p>
            <MathMd md={R`A long-jump attempt measures 4.5 m. Write it in centimetres.

- Centimetres are smaller than metres, so **multiply**.
- 1 m = 100 cm, so multiply by 100: $4.5 \times 100 = 450$

The jump is **450 cm**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: metres to kilometres</p>
            <MathMd md={R`A walking track is 2750 m long. How long is it in kilometres?

- Kilometres are bigger than metres, so **divide**.
- 1 km = 1000 m, so divide by 1000: $2750 \div 1000 = 2.75$

The track is **2.75 km** long. Check: 2 km is 2000 m and 3 km is 3000 m, so 2750 m should be between 2 and 3 km ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: two rungs down, kilometres to centimetres</p>
            <MathMd md={R`Convert 0.36 km to centimetres.

- km to m: $0.36 \times 1000 = 360$ m
- m to cm: $360 \times 100 = 36\,000$ cm

So $0.36$ km $=$ **36 000 cm**. In one step: $0.36 \times 100\,000 = 36\,000$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: two rungs up, millimetres to metres</p>
            <MathMd md={R`A bolt is 85 mm long. Write its length in metres.

- mm to cm: $85 \div 10 = 8.5$ cm
- cm to m: $8.5 \div 100 = 0.085$ m

The bolt is **0.085 m** long. In one step: $85 \div 1000 = 0.085$. Notice the zero after the decimal point: 0.85 m would be 85 cm, ten times too long.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Length converter (with working)</h2>
          <p className="pg-intro">Convert between millimetres, centimetres, metres and kilometres. It walks the ladder one rung at a time, so you can see each multiply or divide and where the decimal point ends up.</p>
          <LengthUnitsCalc placement="concept_length_units_calc" />
        </div>
      </section>

      <section id="decimal-point" className="tb-section" aria-labelledby="h-decimal-point">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-decimal-point" className="tb-h2 pg-h2">Moving the decimal point</h2>
          <MathMd md={R`Every factor on the ladder is 10, 100 or 1000, so multiplying or dividing just moves the digits past the decimal point. Count the zeros in the factor: that is how many places it moves.

| Calculation | Answer |
|---|---|
| 3.6 × 10 | 36 |
| 3.6 × 100 | 360 |
| 3.6 × 1000 | 3600 |
| 3.6 ÷ 10 | 0.36 |
| 3.6 ÷ 100 | 0.036 |
| 3.6 ÷ 1000 | 0.0036 |

Multiplying moves the point to the **right**, dividing moves it to the **left**. Fill any gaps with zeros: $3.6 \div 1000$ needs two zeros in front of the 3 to make $0.0036$.`} />
        </div>
      </section>

      <section id="mixed" className="tb-section" aria-labelledby="h-mixed">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mixed" className="tb-h2 pg-h2">Mixed units like 3 m 7 cm</h2>
          <MathMd md={R`A measurement written in two units has to be turned into one unit before you can calculate with it. Convert the smaller part and add it on.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A doorway is 2 m 7 cm high. Write the height (a) in centimetres and (b) in metres.

**(a)** $2 \text{ m} = 200$ cm, so the height is $200 + 7 =$ **207 cm**.

**(b)** $7 \text{ cm} = 7 \div 100 = 0.07$ m, so the height is $2 + 0.07 =$ **2.07 m**.

Check: 2.07 m $\times$ 100 $=$ 207 cm ✓. Writing 2.7 m would be wrong: that is 2 m 70 cm.`} />
          </div>
        </div>
      </section>

      <section id="compare" className="tb-section" aria-labelledby="h-compare">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-compare" className="tb-h2 pg-h2">Comparing and ordering lengths</h2>
          <MathMd md={R`You can only compare lengths once they are in the same unit. Choosing the smallest unit in the list usually gets rid of the decimals.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Four students measure the same bench and record 0.8 m, 75 cm, 790 mm and 0.00081 km. Write the measurements from shortest to longest.

Change them all to millimetres:

- 0.8 m: $0.8 \times 1000 = 800$ mm
- 75 cm: $75 \times 10 = 750$ mm
- 790 mm: already 790 mm
- 0.00081 km: $0.00081 \times 1\,000\,000 = 810$ mm

From shortest to longest: **75 cm, 790 mm, 0.8 m, 0.00081 km**.`} />
          </div>
        </div>
      </section>

      <section id="problems" className="tb-section" aria-labelledby="h-problems">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-problems" className="tb-h2 pg-h2">Problems with mixed units</h2>
          <MathMd md={R`In a word problem, convert first so every length is in the same unit, then do the calculation, then give the answer in the unit the question asks for.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: perimeter</p>
            <MathMd md={R`A rectangular photo frame is 1.2 m long and 45 cm wide. Find its perimeter in centimetres, then in metres.

1. Make the units match: $1.2 \text{ m} = 1.2 \times 100 = 120$ cm.
2. Perimeter: $P = 2 \times (120 + 45) = 2 \times 165 = 330$ cm.
3. In metres: $330 \div 100 = 3.3$ m.

The perimeter is **330 cm**, or **3.3 m**. Adding $1.2 + 45$ straight away would give nonsense, because the numbers are in different units.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: how many pieces?</p>
            <MathMd md={R`A builder has a 3.6 m length of timber and cuts it into pieces 40 cm long. How many pieces does he get?

1. $3.6 \text{ m} = 360$ cm.
2. $360 \div 40 = 9$.

He gets **9 pieces**, with nothing left over.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Multiplying when you should divide.** $2750 \text{ m} \times 1000$ gives 2 750 000 km, which is longer than the distance to the Moon. Kilometres are bigger, so divide: 2.75 km. Always ask whether the number should get bigger or smaller.
- **Using the wrong factor.** There are 100 cm in a metre but 1000 mm in a metre. 3 m is 300 cm and 3000 mm.
- **Losing a zero when moving the point.** $85 \text{ mm} = 0.085$ m, not 0.85 m. Count the places: dividing by 1000 moves the point 3 places left.
- **Reading mixed units as a decimal.** 3 m 7 cm is 3.07 m, not 3.7 m, because 7 cm is seven hundredths of a metre.
- **Comparing without converting.** 790 mm is not longer than 0.8 m just because 790 is a bigger number. In the same unit, 790 mm is less than 800 mm.
- **Calculating before converting.** In a perimeter or area question, change every length to the same unit first.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Decide whether to multiply or divide before you start each one, then open the answer to check.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on a measurement question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Units of measurement by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-area-perimeter", text: "Perimeter and area of rectangles, triangles and parallelograms, often with lengths given in different units." },
              { slug: "year-7-scale-drawings", text: "Map scales and scale drawings, converting a scaled length in cm to a real length in m or km." },
              { slug: "year-8-converting-units-of-area-volume", text: "Square and cubic units, where the length factors are squared and cubed: 1 m² = 10 000 cm²." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
