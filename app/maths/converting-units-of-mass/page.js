import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import MassUnitsCalc from "@/components/maths/MassUnitsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: mg, g, kg and t, where every step is a
// factor of 1000, writing masses in two units (3 kg 45 g), choosing a
// sensible unit, comparing masses and word problems. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and converter case was
// recomputed by script before publishing.

const PATH = "/maths/converting-units-of-mass";
const TITLE = "Converting Units of Mass: mg, g, kg and Tonnes, Converter | Tuterly";
const DESCRIPTION =
  "How to convert grams to kilograms, mg to g and kg to tonnes: multiply or divide by 1000, two-unit masses, word problems. Worked examples and a converter.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you convert grams to kilograms?", a: "Divide by 1000, because 1 kg = 1000 g and a kilogram is the bigger unit. So 750 g is 750 ÷ 1000 = 0.75 kg, and 2350 g is 2.35 kg. To go back from kilograms to grams, multiply by 1000: 0.4 kg is 400 g." },
  { q: "How many milligrams are in a gram?", a: "There are 1000 milligrams in a gram. The prefix milli means one thousandth, so a milligram is one thousandth of a gram. That means 500 mg is half a gram, 0.5 g, and 1500 mg is 1.5 g." },
  { q: "How many kilograms are in a tonne?", a: "A tonne (t) is 1000 kg. So 3.2 t is 3200 kg, and a 750 kg load is 0.75 t. Tonnes are used for heavy things such as trucks, cars, boats and loads of soil or gravel." },
  { q: "Is it always 1000 when converting mass?", a: "For the four units used in school, yes. Each step on the ladder mg, g, kg, t is a factor of 1000. Jumping two steps, such as kilograms to milligrams, is 1000 × 1000 = 1 000 000, and jumping all three, tonnes to milligrams, is 1 000 000 000." },
  { q: "How do you write 2 kg 50 g in kilograms?", a: "Change the grams to kilograms and add. 50 g is 50 ÷ 1000 = 0.05 kg, so 2 kg 50 g is 2.05 kg. Writing 2.5 kg would be wrong, because that is 2 kg 500 g." },
  { q: "What is the difference between mass and weight?", a: "Mass is the amount of matter in an object and is measured in grams, kilograms and tonnes. Weight is the pull of gravity on that mass, which scientists measure in newtons. In everyday speech people say weight when they mean mass, and in maths questions about kilograms it is mass being measured." },
  { q: "What year level learns converting units of mass?", a: "In the Victorian Curriculum 2.0, converting between common metric units of length, mass and capacity is Year 6 measurement (VC2M6M01). Years 7 and 8 use it in unit pricing, best buys, rates and density, and Year 9 extends it to very large and very small prefixes. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Convert 3.4 kg to grams.`, a: R`Grams are lighter, so multiply by 1000: $3.4 \times 1000 =$ **3400 g**` },
  { q: R`Convert 750 g to kilograms.`, a: R`Kilograms are heavier, so divide by 1000: $750 \div 1000 =$ **0.75 kg**` },
  { q: R`Convert 2.5 t to kilograms.`, a: R`$2.5 \times 1000 =$ **2500 kg**` },
  { q: R`Convert 1500 mg to grams.`, a: R`$1500 \div 1000 =$ **1.5 g**` },
  { q: R`Convert 0.08 kg to grams.`, a: R`$0.08 \times 1000 =$ **80 g** (not 800 g)` },
  { q: R`Write 4 kg 60 g in kilograms.`, a: R`$60 \text{ g} = 0.06$ kg, so **4.06 kg** (not 4.6 kg)` },
  { q: R`Convert 0.0045 t to grams.`, a: R`$0.0045 \times 1000 = 4.5$ kg, then $4.5 \times 1000 =$ **4500 g**` },
  { q: R`Convert 250 000 mg to kilograms.`, a: R`$250\,000 \div 1000 = 250$ g, then $250 \div 1000 =$ **0.25 kg**` },
  { q: R`Write from lightest to heaviest: 1.2 kg, 1150 g, 0.0013 t, 1 250 000 mg.`, a: R`In grams: 1200, 1150, 1300, 1250. Lightest to heaviest: **1150 g, 1.2 kg, 1 250 000 mg, 0.0013 t**` },
  { q: R`A muffin recipe uses 375 g of flour per batch. How many batches can be made from a 1.5 kg bag?`, a: R`$1.5 \text{ kg} = 1500$ g, and $1500 \div 375 =$ **4 batches**` },
  { q: R`A ute can carry 1.1 t. It is loaded with 18 bags of cement at 40 kg each and a 250 kg pallet of bricks. How much more mass can it carry?`, a: R`$18 \times 40 + 250 = 970$ kg. $1.1 \text{ t} = 1100$ kg, and $1100 - 970 =$ **130 kg**` },
  { q: R`Each vitamin C tablet contains 500 mg. How many grams of vitamin C are in a bottle of 60 tablets?`, a: R`$60 \times 500 = 30\,000$ mg, and $30\,000 \div 1000 =$ **30 g**` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Converting units of mass", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Converting units of mass: mg, g, kg and tonnes"
      lead="Milligrams on a food label, grams in a recipe, kilograms on the bathroom scales and tonnes on a truck: they all measure mass, and the good news is that every step between them is the same number, 1000. Below: the mass ladder, worked examples in both directions, masses written in two units like 3 kg 45 g, how to pick a sensible unit, comparing masses, word problems, and a converter that shows each step."
      quickAnswer="To convert units of mass, use 1 g = 1000 mg, 1 kg = 1000 g and 1 t = 1000 kg. Going to a lighter unit, multiply by 1000 for each step. Going to a heavier unit, divide by 1000 for each step. For example, 2.35 kg = 2.35 × 1000 = 2350 g, and 450 mg = 450 ÷ 1000 = 0.45 g."
      toc={[
        ["units", "The four units of mass"],
        ["ladder", "The mass ladder"],
        ["examples", "Worked examples"],
        ["calculator", "Converter"],
        ["two-units", "Masses in two units"],
        ["sensible", "Choosing a sensible unit"],
        ["compare", "Comparing masses"],
        ["problems", "Word problems"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a units question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_mass_units"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Converting units of mass: common questions"
      links={[
        { href: "/worksheets/year-7-best-buys", label: "Year 7 best buys and unit price worksheets" },
        { href: "/maths-tests/year-7/measurement", label: "Year 7 measurement practice test" },
        { href: "/worksheets/year-9-metric-prefixes", label: "Year 9 metric prefixes worksheets" },
        { href: "/maths/converting-units-of-length", label: "Converting units of length" },
        { href: "/maths/density", label: "Density, mass and volume" },
        { href: "/maths/scientific-notation", label: "Scientific notation" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a mass conversion wrong?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="units" className="tb-section" aria-labelledby="h-units">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-units" className="tb-h2 pg-h2">The four units of mass</h2>
          <MathMd md={R`The gram is the base unit, and the prefixes tell you how big the others are. **Milli** means one thousandth and **kilo** means one thousand. The tonne is the odd one out in its name, but it fits the same pattern: a thousand kilograms.

| Unit | Size | About the mass of |
|---|---|---|
| milligram (mg) | 1 g = 1000 mg | a few grains of sugar |
| gram (g) | base unit | a paperclip |
| kilogram (kg) | 1 kg = 1000 g | 1 L of water |
| tonne (t) | 1 t = 1000 kg | a small car |

Because every step is **1000**, there is only one number to remember. Compare that with length, where the steps are 10, 100 and 1000.`} />
        </div>
      </section>

      <section id="ladder" className="tb-section" aria-labelledby="h-ladder">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-ladder" className="tb-h2 pg-h2">The mass ladder</h2>
          <MathMd md={R`Line the units up from heaviest to lightest. Moving down the ladder to a lighter unit, it takes **more** of them, so you **multiply**. Moving up to a heavier unit, it takes **fewer**, so you **divide**.`} />
          <div className="mx-formula"><MathMd md={R`$$\text{t} \ \xrightarrow{\ \times 1000\ } \ \text{kg} \ \xrightarrow{\ \times 1000\ } \ \text{g} \ \xrightarrow{\ \times 1000\ } \ \text{mg}$$`} /></div>
          <MathMd md={R`Going the other way, each arrow becomes $\div 1000$. Jumping more than one step, multiply or divide by 1000 once for every step:

| Steps | Examples | Factor |
|---|---|---|
| 1 | kg and g, t and kg | 1000 (point moves 3 places) |
| 2 | t and g, kg and mg | 1 000 000 (6 places) |
| 3 | t and mg | 1 000 000 000 (9 places) |`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: kilograms to grams</p>
            <MathMd md={R`A watermelon has a mass of 4.2 kg. What is its mass in grams?

- Grams are lighter than kilograms, so there will be more of them: **multiply**.
- One step on the ladder, so multiply by 1000: $4.2 \times 1000 = 4200$

The watermelon is **4200 g**. The decimal point moved 3 places right, with zeros filling the gaps.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: milligrams to grams</p>
            <MathMd md={R`A sports drink label says each bottle has 280 mg of sodium. How many grams is that?

- Grams are heavier than milligrams, so there will be fewer of them: **divide**.
- $280 \div 1000 = 0.28$

Each bottle has **0.28 g** of sodium. Sense check: 1000 mg would be 1 g, and 280 mg is a lot less than that, so an answer below 1 makes sense.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: tonnes to kilograms</p>
            <MathMd md={R`A tip truck is carrying 6.75 t of gravel. Write the load in kilograms.

- Tonnes to kilograms is one step down: **multiply by 1000**.
- $6.75 \times 1000 = 6750$

The load is **6750 kg**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: two steps, grams to tonnes</p>
            <MathMd md={R`A school recycling drive collects 38 500 g of aluminium cans. How many tonnes is that?

- g to kg: $38\,500 \div 1000 = 38.5$ kg
- kg to t: $38.5 \div 1000 = 0.0385$ t

The cans have a mass of **0.0385 t**. In one go: two steps is $\div 1\,000\,000$, so the decimal point moves 6 places left. For a mass this small, 38.5 kg is the more sensible way to report it.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Mass converter (with working)</h2>
          <p className="pg-intro">Convert between milligrams, grams, kilograms and tonnes. It shows each step of 1000, which way the decimal point moves, and when the answer is a decimal, the same mass written in two units.</p>
          <MassUnitsCalc placement="concept_mass_units_calc" />
        </div>
      </section>

      <section id="two-units" className="tb-section" aria-labelledby="h-two-units">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-two-units" className="tb-h2 pg-h2">Masses in two units, like 3 kg 45 g</h2>
          <MathMd md={R`Baby weights, parcels and recipes often give a mass in two units. Before you calculate with one, write it in a single unit. The key fact is that the grams part takes up **three** decimal places when written in kilograms.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: two units to one</p>
            <MathMd md={R`A newborn baby has a mass of 3 kg 45 g. Write this (a) in grams and (b) in kilograms.

**(a)** $3 \text{ kg} = 3000$ g, so the mass is $3000 + 45 =$ **3045 g**.

**(b)** $45 \text{ g} = 45 \div 1000 = 0.045$ kg, so the mass is $3 + 0.045 =$ **3.045 kg**.

Writing 3.45 kg would be a mistake: that is 3 kg 450 g, 405 g too heavy.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: one unit to two</p>
            <MathMd md={R`A bag of dog food is 5.8 kg. Write it in kilograms and grams.

The whole number part is the kilograms: 5 kg. The decimal part is $0.8 \text{ kg} = 0.8 \times 1000 = 800$ g.

So 5.8 kg is **5 kg 800 g**.`} />
          </div>
        </div>
      </section>

      <section id="sensible" className="tb-section" aria-labelledby="h-sensible">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-sensible" className="tb-h2 pg-h2">Choosing a sensible unit</h2>
          <MathMd md={R`Any mass can be written in any unit, but a good choice gives a number that is easy to read, usually somewhere between about 1 and 1000.

- A tablet or a pinch of spice: **mg**
- A chocolate bar, a letter, a serve of cereal: **g**
- A person, a suitcase, a bag of potatoes: **kg**
- A car, an elephant, a truck load of sand: **t**

So an apple is better described as 180 g than 0.18 kg or 180 000 mg, and a 1 250 000 g car is easier to picture as 1.25 t. If a question asks for "an appropriate unit", convert to the one that gives a number in that friendly range.`} />
        </div>
      </section>

      <section id="compare" className="tb-section" aria-labelledby="h-compare">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-compare" className="tb-h2 pg-h2">Comparing masses in different units</h2>
          <MathMd md={R`To compare or order masses, first put them all in the same unit. Pick the unit that avoids awkward decimals, often grams.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Four parcels are labelled 2.1 kg, 2050 g, 0.0021 t and 2 095 000 mg. Put them in order from lightest to heaviest.

Change each one to grams:

- 2.1 kg: $2.1 \times 1000 = 2100$ g
- 2050 g: already 2050 g
- 0.0021 t: $0.0021 \times 1\,000\,000 = 2100$ g
- 2 095 000 mg: $2\,095\,000 \div 1000 = 2095$ g

Lightest to heaviest: **2050 g, 2 095 000 mg, then 2.1 kg and 0.0021 t**, which are exactly the same mass. The biggest number on the labels was the second-lightest parcel.`} />
          </div>
        </div>
      </section>

      <section id="problems" className="tb-section" aria-labelledby="h-problems">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-problems" className="tb-h2 pg-h2">Word problems with mass</h2>
          <MathMd md={R`Convert so every mass is in the same unit, do the calculation, then answer in the unit the question asks for.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a lift limit</p>
            <MathMd md={R`A goods lift has a limit of 1.2 t. Eight workers with an average mass of 78 kg get in with a trolley of boxes that has a mass of 350 kg. Is the lift under its limit, and by how much?

1. Total mass in kg: $8 \times 78 + 350 = 624 + 350 = 974$ kg.
2. The limit in kg: $1.2 \times 1000 = 1200$ kg.
3. Difference: $1200 - 974 = 226$ kg.

Yes, the lift is **226 kg under** its limit.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: sharing into portions</p>
            <MathMd md={R`A café buys rice in 2 kg bags and stores it in containers that each hold 250 g. How many containers does one bag fill?

1. $2 \text{ kg} = 2000$ g.
2. $2000 \div 250 = 8$.

One bag fills **8 containers**. Dividing 2 by 250 without converting would give 0.008, which can't be a number of containers.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using 100 instead of 1000.** Length has a step of 100 between cm and m, so students sometimes carry it over. For mass, every step is 1000: 3.4 kg is 3400 g, not 340 g.
- **Going the wrong way.** If 450 mg turns into 450 000 g, the answer says a pinch of salt weighs 450 kg. Grams are heavier than milligrams, so divide: 0.45 g.
- **Dropping a zero.** 0.08 kg is 80 g, not 800 g. Move the point exactly 3 places, filling gaps with zeros.
- **Treating grams as a decimal part straight away.** 2 kg 50 g is 2.05 kg, not 2.5 kg, because 50 g is 50 thousandths of a kilogram.
- **Ordering by the number, not the mass.** 2 095 000 mg looks enormous next to 2.1 kg, but it is lighter. Convert first, then compare.
- **Forgetting tonnes go up in 1000s too.** 1.2 t is 1200 kg, not 120 kg.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">For each one, decide whether the number should get bigger or smaller before you calculate. Then open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks converting kilograms or grams? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Where mass conversions come up</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-best-buys", text: "Unit pricing and best buys, such as comparing the price per kilogram of a 750 g and a 1.2 kg pack." },
              { slug: "year-8-converting-units-of-area-volume", text: "Units of area, volume and capacity, which link to mass through 1 L of water having a mass of about 1 kg." },
              { slug: "year-9-metric-prefixes", text: "Very large and very small units, from micrograms and nanograms up to megagrams, using powers of 10." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
