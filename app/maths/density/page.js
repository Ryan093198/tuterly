import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import DensityCalc from "@/components/maths/DensityCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: density, mass and volume. Built by the
// daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator test case was recomputed by script before publishing.

const PATH = "/maths/density";
const TITLE = "Density Formula: Mass, Volume, g/cm³ and kg/m³ (with Calculator) | Tuterly";
const DESCRIPTION =
  "How to use the density formula ρ = m ÷ V: finding density, mass or volume, g/cm³ to kg/m³, displacement and floating, with worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for density?", a: "Density = mass ÷ volume, written ρ = m ÷ V. Rearranged, mass = density × volume and volume = mass ÷ density. A 540 g block of aluminium with a volume of 200 cm³ has a density of 540 ÷ 200 = 2.7 g/cm³." },
  { q: "What are the units of density?", a: "Density is a mass per unit of volume, so its unit is a mass unit over a volume unit. The two you will see most are grams per cubic centimetre (g/cm³) and kilograms per cubic metre (kg/m³). Because 1 mL is the same as 1 cm³, g/mL is the same unit as g/cm³." },
  { q: "How do you convert g/cm³ to kg/m³?", a: "Multiply by 1000. A cubic metre holds 1 000 000 cm³ and a kilogram is 1000 g, so 1 g/cm³ = 1 000 000 g per m³ = 1000 kg/m³. For example, 2.7 g/cm³ = 2700 kg/m³. To go from kg/m³ to g/cm³, divide by 1000." },
  { q: "How do you find the volume of an irregular object?", a: "Use water displacement. Half fill a measuring cylinder, read the level, lower the object in until it is fully under the water, and read the level again. The rise is the object's volume, and 1 mL of rise is 1 cm³. A rock that lifts the water from 250 mL to 310 mL has a volume of 60 cm³." },
  { q: "Why do some objects float and others sink?", a: "A solid object floats in water if its density is less than the density of water, about 1 g/cm³, and sinks if its density is greater. Ice at about 0.92 g/cm³ floats; aluminium at about 2.7 g/cm³ sinks. Hollow objects such as boats float because their overall density, including the air inside, is less than that of water." },
  { q: "What year level learns density?", a: "In the Victorian Curriculum 2.0, density is a rate (mass per unit of volume) and fits Year 8 measurement, where students use rates to compare two quantities with different units (VC2M8M05). It builds on volume of prisms from Years 7 and 8 and is used a lot in science. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`A metal block has a mass of $450$ g and a volume of $50$ cm³. Find its density.`, a: R`$\rho = \dfrac{450}{50} = 9$ g/cm³` },
  { q: R`Ice has a density of about $0.92$ g/cm³. What is the mass of $300$ cm³ of ice?`, a: R`$m = 0.92 \times 300 = 276$ g` },
  { q: R`Aluminium has a density of $2.7$ g/cm³. What volume does $2.7$ kg of aluminium take up?`, a: R`$2.7$ kg $= 2700$ g. $V = \dfrac{2700}{2.7} = 1000$ cm³, which is $1$ L` },
  { q: R`Convert $0.8$ g/cm³ to kg/m³.`, a: R`$0.8 \times 1000 = 800$ kg/m³` },
  { q: R`Lead has a density of about $11\,300$ kg/m³. Write this in g/cm³.`, a: R`$11\,300 \div 1000 = 11.3$ g/cm³` },
  { q: R`A cube with sides of $3$ cm has a mass of $72.9$ g. Find its density.`, a: R`$V = 3^3 = 27$ cm³. $\rho = \dfrac{72.9}{27} = 2.7$ g/cm³` },
  { q: R`A key is dropped into a measuring cylinder and the water rises from $40$ mL to $52$ mL. The key's mass is $105.6$ g. Find its density.`, a: R`$V = 52 - 40 = 12$ cm³. $\rho = \dfrac{105.6}{12} = 8.8$ g/cm³` },
  { q: R`A rectangular tank $2$ m long, $1.5$ m wide and $1$ m deep is full of water ($1000$ kg/m³). What is the mass of the water?`, a: R`$V = 2 \times 1.5 \times 1 = 3$ m³. $m = 1000 \times 3 = 3000$ kg` },
  { q: R`Object A has a mass of $60$ g and a volume of $80$ cm³. Object B has a mass of $150$ g and a volume of $120$ cm³. Which one floats in water?`, a: R`A: $\dfrac{60}{80} = 0.75$ g/cm³. B: $\dfrac{150}{120} = 1.25$ g/cm³. A is less dense than water, so A floats and B sinks.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Density", path: PATH }]}
      eyebrow="Maths explained · Years 8 and 9"
      h1="Density, mass and volume"
      lead="Density tells you how much mass is packed into each unit of volume. A brick and a sponge can be the same size, but the brick is heavier because it is denser. One formula, rearranged three ways, finds the density, the mass or the volume, as long as the units match. Here’s how to use it, how to change g/cm³ to kg/m³, how to find the volume of an odd-shaped object, and how density decides what floats, with a calculator that shows the working."
      quickAnswer="Density = mass ÷ volume (ρ = m ÷ V), mass = density × volume and volume = mass ÷ density. Match the units first: grams with cm³ for g/cm³, kilograms with m³ for kg/m³. Multiply by 1000 to change g/cm³ to kg/m³."
      toc={[
        ["formula", "The formula"],
        ["finding", "Finding density, mass or volume"],
        ["calculator", "Calculator"],
        ["units", "Units: g/cm³ and kg/m³"],
        ["shapes", "Density of a regular shape"],
        ["displacement", "Irregular objects"],
        ["floating", "Floating and sinking"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a density question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_density"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Density: common questions"
      links={[
        { href: "/worksheets/year-8-rates", label: "Year 8 rates worksheets" },
        { href: "/worksheets/year-9-converting-rates", label: "Year 9 converting rates worksheets" },
        { href: "/worksheets/year-8-volume", label: "Year 8 volume worksheets" },
        { href: "/maths/volume-of-a-prism", label: "Volume of a prism explained" },
        { href: "/year-8-maths-test", label: "Year 8 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a density question wrong in homework?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The density formula</h2>
          <div className="mx-formula"><MathMd md={R`$$\rho = \frac{m}{V}$$`} /></div>
          <MathMd md={R`Density ($\rho$, the Greek letter rho) is mass ($m$) divided by volume ($V$). Some textbooks write $D$ or $d$ for density instead. Rearranging gives the other two:

$$m = \rho \times V \qquad\qquad V = \frac{m}{\rho}$$

Density is a **rate**: it tells you the mass of one unit of volume. A density of $2.7$ g/cm³ means every cubic centimetre of the material has a mass of $2.7$ grams.`} />
          <svg className="mx-plot" viewBox="0 0 240 180" role="img" aria-label="Formula triangle with M on top, and D and V side by side underneath" style={{ maxWidth: 240 }}>
            <polygon points="120,10 230,170 10,170" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="51.25" y1="110" x2="188.75" y2="110" stroke="currentColor" strokeWidth="2" />
            <line x1="120" y1="110" x2="120" y2="170" stroke="currentColor" strokeWidth="2" />
            <text x="120" y="92" textAnchor="middle" style={{ fontSize: 26 }}>M</text>
            <text x="78" y="150" textAnchor="middle" style={{ fontSize: 26 }}>D</text>
            <text x="162" y="150" textAnchor="middle" style={{ fontSize: 26 }}>V</text>
          </svg>
          <MathMd md={R`In the triangle, cover the one you want. Cover $M$ and you see $D$ next to $V$, so multiply. Cover $D$ and you see $M$ over $V$, so divide.`} />
        </div>
      </section>

      <section id="finding" className="tb-section" aria-labelledby="h-finding">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-finding" className="tb-h2 pg-h2">Finding the density, the mass or the volume</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: finding the density</p>
            <MathMd md={R`A block of aluminium has a mass of $540$ g and a volume of $200$ cm³. What is its density?

$$\rho = \frac{m}{V} = \frac{540}{200} = 2.7 \text{ g/cm}^3$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: finding the mass</p>
            <MathMd md={R`Gold has a density of about $19.3$ g/cm³. What is the mass of a gold bar with a volume of $50$ cm³?

$$m = \rho \times V = 19.3 \times 50 = 965 \text{ g}$$

That is just under $1$ kg for a bar smaller than a matchbox.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: finding the volume</p>
            <MathMd md={R`Honey has a density of about $1.4$ g/cm³. A jar is labelled as holding $700$ g of honey. What volume of honey is in the jar?

$$V = \frac{m}{\rho} = \frac{700}{1.4} = 500 \text{ cm}^3$$

Since $1$ cm³ $= 1$ mL, that is $500$ mL of honey.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Density calculator</h2>
          <p className="pg-intro">Choose what you want to find and the unit you want the answer in, then fill in the other two values in any units. The calculator converts the units so they match and shows every step.</p>
          <DensityCalc placement="concept_density_calc" />
        </div>
      </section>

      <section id="units" className="tb-section" aria-labelledby="h-units">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-units" className="tb-h2 pg-h2">Units: g/cm³ and kg/m³</h2>
          <MathMd md={R`The unit of density comes from the units you divide. Grams divided by cubic centimetres gives **g/cm³**, and kilograms divided by cubic metres gives **kg/m³**. Mixing them, such as kilograms with cm³, gives a correct but unusual unit, so convert first.

Useful volume facts:

| Volume | Same as |
|---|---|
| $1$ mL | $1$ cm³ |
| $1$ L | $1000$ cm³ |
| $1$ m³ | $1\,000\,000$ cm³ $= 1000$ L |

To convert between the two density units:

$$1 \text{ g/cm}^3 = \frac{1 \text{ g}}{1 \text{ cm}^3} = \frac{1\,000\,000 \text{ g}}{1 \text{ m}^3} = 1000 \text{ kg/m}^3$$

- **g/cm³ to kg/m³:** multiply by $1000$
- **kg/m³ to g/cm³:** divide by $1000$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: converting both ways</p>
            <MathMd md={R`(a) Steel has a density of about $7.85$ g/cm³. Write this in kg/m³.

$$7.85 \times 1000 = 7850 \text{ kg/m}^3$$

(b) Concrete has a density of about $2400$ kg/m³. Write this in g/cm³.

$$2400 \div 1000 = 2.4 \text{ g/cm}^3$$

A quick check: the kg/m³ number is always the bigger one.`} />
          </div>
        </div>
      </section>

      <section id="shapes" className="tb-section" aria-labelledby="h-shapes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-shapes" className="tb-h2 pg-h2">Density of a regular shape</h2>
          <MathMd md={R`If the object is a prism, such as a rectangular block or a cylinder, find its volume from its measurements first, then use the formula. The [volume of a prism page](/maths/volume-of-a-prism) shows how.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a wooden block</p>
            <MathMd md={R`A pine block measures $10$ cm by $5$ cm by $4$ cm and has a mass of $130$ g. Find its density.

1. Volume: $V = 10 \times 5 \times 4 = 200$ cm³
2. Density: $\rho = \dfrac{130}{200} = 0.65$ g/cm³`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a concrete slab</p>
            <MathMd md={R`A concrete path slab is $3$ m long, $2$ m wide and $0.1$ m thick. Concrete has a density of about $2400$ kg/m³. Find the mass of the slab.

1. The density is in kg/m³, so keep the lengths in metres: $V = 3 \times 2 \times 0.1 = 0.6$ m³
2. Mass: $m = 2400 \times 0.6 = 1440$ kg

If you had worked in centimetres, the volume would be $600\,000$ cm³, and you would need the density in g/cm³ ($2.4$) to get $1\,440\,000$ g, the same $1440$ kg.`} />
          </div>
        </div>
      </section>

      <section id="displacement" className="tb-section" aria-labelledby="h-displacement">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-displacement" className="tb-h2 pg-h2">Irregular objects: water displacement</h2>
          <MathMd md={R`A rock or a key has no formula for its volume. Instead, lower it into a measuring cylinder of water. The water level rises by the volume of the object, and every $1$ mL of rise is $1$ cm³.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a rock</p>
            <MathMd md={R`A rock with a mass of $156$ g is lowered into a measuring cylinder. The water rises from $250$ mL to $310$ mL. Find the rock's density.

1. Volume of the rock: $310 - 250 = 60$ mL $= 60$ cm³
2. Density: $\rho = \dfrac{156}{60} = 2.6$ g/cm³

Use the **rise** in the water level, not the final reading. Dividing by $310$ would give a density far too small.`} />
          </div>
        </div>
      </section>

      <section id="floating" className="tb-section" aria-labelledby="h-floating">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-floating" className="tb-h2 pg-h2">Floating and sinking</h2>
          <MathMd md={R`Water has a density of about $1$ g/cm³ ($1000$ kg/m³). A solid object that is **less dense** than water floats, and one that is **denser** sinks.

| Material | Density (g/cm³) | In water |
|---|---|---|
| Pine wood | $0.5$ to $0.7$ | floats |
| Ice | $0.92$ | floats |
| Water | $1$ | |
| Aluminium | $2.7$ | sinks |
| Copper | $8.96$ | sinks |
| Gold | $19.3$ | sinks |

These are typical textbook values. Real samples vary a little.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: what is the ring made of?</p>
            <MathMd md={R`A ring has a mass of $17.92$ g. Lowered into water, it raises the level by $2$ mL. Is it more likely to be copper ($8.96$ g/cm³) or gold ($19.3$ g/cm³)?

1. $V = 2$ cm³
2. $\rho = \dfrac{17.92}{2} = 8.96$ g/cm³
3. This matches copper. A gold ring of the same size would have a mass of $19.3 \times 2 = 38.6$ g.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Dividing the wrong way round.** Density is mass over volume, not volume over mass. $\dfrac{200}{540} \approx 0.37$ g/cm³ for aluminium can't be right, because aluminium sinks.
- **Mixing kilograms with cm³.** $2.7$ kg of aluminium at $2.7$ g/cm³ is not $1$ cm³. Change $2.7$ kg to $2700$ g first, giving $1000$ cm³.
- **Converting density by 1 000 000.** A cubic metre is $1\,000\,000$ cm³, but a kilogram is also $1000$ g, so the two changes together give $\times 1000$, not $\times 1\,000\,000$.
- **Using the final water level.** In a displacement question, the object's volume is the rise in the level, not the reading after it goes in.
- **Forgetting that mL and cm³ are the same.** They are equal, so $500$ mL of liquid is $500$ cm³. No conversion is needed between them.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on the units again? Find the exact step that went wrong." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Rates and volume by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-volume", text: "Volume of rectangular prisms in cubic units, the measurement density is built on." },
              { slug: "year-8-volume", text: "Volume of prisms and cylinders, and capacity in mL and L." },
              { slug: "year-8-converting-units-of-area-volume", text: "Converting cm³, m³, mL and L, the conversions every density question needs." },
              { slug: "year-8-rates", text: "Rates in everyday problems, including density as mass per unit of volume." },
              { slug: "year-9-converting-rates", text: "Converting rates, including density from g/cm³ to kg/m³." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
