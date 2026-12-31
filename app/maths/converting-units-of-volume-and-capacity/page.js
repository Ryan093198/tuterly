import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import VolumeUnitsCalc from "@/components/maths/VolumeUnitsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: cubic units (mm³, cm³, m³) and capacity
// units (mL, L, kL), the bridges 1 cm³ = 1 mL and 1 m³ = 1 kL, why the
// cubic factors are 1000 and 1 000 000, tanks and containers in litres, and
// comparing amounts. Built by the daily page task (Dec 2026); not yet read
// by Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example,
// practice answer and converter case was recomputed by script before
// publishing.

const PATH = "/maths/converting-units-of-volume-and-capacity";
const TITLE = "Converting Units of Volume and Capacity: cm³, m³, mL, L, kL | Tuterly";
const DESCRIPTION =
  "How to convert cm³ to mL and L, m³ to litres, and mL, L and kL. Why 1 m³ is 1 000 000 cm³, tank problems, worked examples and a converter.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How many mL are in a litre?", a: "There are 1000 millilitres in a litre. To change litres to millilitres, multiply by 1000, so 1.25 L is 1250 mL. To change millilitres to litres, divide by 1000, so 375 mL is 0.375 L." },
  { q: "Is 1 cm³ the same as 1 mL?", a: "Yes. A cube 1 cm long, 1 cm wide and 1 cm high holds exactly 1 millilitre. That link is what lets you turn the volume of a box, calculated in cm³, into a capacity in mL and then litres. For example, 3000 cm³ holds 3000 mL, which is 3 L." },
  { q: "How many litres are in a cubic metre?", a: "One cubic metre holds 1000 litres, which is 1 kilolitre. So a 4.5 m³ rainwater tank holds 4.5 kL, or 4500 L. A quick way to picture it: a cube 1 m on each side holds a thousand 1 litre milk bottles." },
  { q: "Why is 1 m³ equal to 1 000 000 cm³ and not 100 cm³?", a: "Because a cubic metre has three dimensions, and each one is 100 cm. A cube 1 m on each side is 100 cm long, 100 cm wide and 100 cm high, so it holds 100 × 100 × 100 = 1 000 000 cubes of 1 cm³. The same idea gives 1 cm³ = 10 × 10 × 10 = 1000 mm³." },
  { q: "What is the difference between volume and capacity?", a: "Volume is the amount of space an object takes up, measured in cubic units such as cm³ and m³. Capacity is how much a container can hold, usually measured in mL, L and kL. They are linked: a container with an inside volume of 1 cm³ has a capacity of 1 mL." },
  { q: "How do you convert cm³ to litres?", a: "Divide by 1000. A cubic centimetre is a millilitre, and there are 1000 mL in a litre, so 3500 cm³ = 3500 mL = 3.5 L. If the measurements are in centimetres, find the volume in cm³ first, then divide by 1000 to get litres." },
  { q: "What year level learns converting units of volume and capacity?", a: "In the Victorian Curriculum 2.0, converting between common metric units of capacity is Year 6 measurement (VC2M6M01). Year 7 finds the volume of rectangular and triangular prisms (VC2M7M02), and Year 8 solves volume and capacity problems with appropriate units, including cubic units (VC2M8M02). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Convert 2.4 L to millilitres.`, a: R`Millilitres are smaller, so multiply by 1000: $2.4 \times 1000 =$ **2400 mL**` },
  { q: R`Convert 650 mL to litres.`, a: R`Litres are bigger, so divide by 1000: $650 \div 1000 =$ **0.65 L**` },
  { q: R`Convert 3.2 kL to litres.`, a: R`$3.2 \times 1000 =$ **3200 L**` },
  { q: R`Convert 8500 L to kilolitres.`, a: R`$8500 \div 1000 =$ **8.5 kL**` },
  { q: R`How many millilitres does a 450 cm³ container hold?`, a: R`$1 \text{ cm}^3 = 1$ mL, so **450 mL**` },
  { q: R`Convert 2 m³ to litres.`, a: R`$2 \text{ m}^3 = 2$ kL, and $2 \times 1000 =$ **2000 L**` },
  { q: R`Convert 0.6 m³ to cm³.`, a: R`$0.6 \times 1\,000\,000 =$ **600 000 cm³** (not 60 cm³)` },
  { q: R`Convert 75 000 cm³ to m³.`, a: R`$75\,000 \div 1\,000\,000 =$ **0.075 m³**` },
  { q: R`Convert 5 cm³ to mm³.`, a: R`$5 \times 1000 =$ **5000 mm³**` },
  { q: R`Write 1 L 40 mL in litres.`, a: R`$40 \text{ mL} = 0.04$ L, so **1.04 L** (not 1.4 L)` },
  { q: R`A box is 25 cm long, 12 cm wide and 8 cm high. How many litres does it hold?`, a: R`$25 \times 12 \times 8 = 2400$ cm³ $= 2400$ mL, and $2400 \div 1000 =$ **2.4 L**` },
  { q: R`How many 250 mL glasses can be filled from a full 1.5 L jug?`, a: R`$1.5 \text{ L} = 1500$ mL, and $1500 \div 250 =$ **6 glasses**` },
  { q: R`A water trough is 2 m long, 1.5 m wide and 0.8 m deep. How many litres does it hold when full?`, a: R`$2 \times 1.5 \times 0.8 = 2.4$ m³ $= 2.4$ kL $=$ **2400 L**` },
  { q: R`Write from smallest to largest: 0.8 L, 750 cm³, 0.00085 m³, 820 mL.`, a: R`In mL: 800, 750, 850, 820. Smallest to largest: **750 cm³, 0.8 L, 820 mL, 0.00085 m³**` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Converting units of volume and capacity", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="Converting units of volume and capacity: cm³, m³, mL, L and kL"
      lead="A juice box is labelled in millilitres, a fish tank is measured in centimetres, and a rainwater tank is sold in litres or kilolitres. To move between them you need two sets of units, the cubic units of volume and the units of capacity, and the two facts that join them. Below: both ladders, why cubic factors are so big, worked examples, a converter that shows each link, tank and container problems, and practice with answers."
      quickAnswer="1 L = 1000 mL and 1 kL = 1000 L. For cubic units, 1 cm³ = 1000 mm³ and 1 m³ = 1 000 000 cm³. The two units join up because 1 cm³ = 1 mL and 1 m³ = 1 kL = 1000 L. To a smaller unit, multiply; to a bigger unit, divide. For example, 3500 cm³ = 3500 mL = 3.5 L, and 2.5 m³ = 2500 L."
      toc={[
        ["units", "Volume and capacity units"],
        ["ladders", "The two ladders and the bridges"],
        ["why", "Why cubic factors are so big"],
        ["examples", "Worked examples"],
        ["calculator", "Converter"],
        ["containers", "Containers and tanks"],
        ["compare", "Comparing amounts"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a volume or capacity question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_volume_units"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Converting volume and capacity: common questions"
      links={[
        { href: "/worksheets/year-8-converting-units-of-area-volume", label: "Year 8 converting units of area and volume worksheets" },
        { href: "/worksheets/year-8-volume", label: "Year 8 volume and capacity worksheets" },
        { href: "/maths-tests/year-8/measurement-and-pythagoras-theorem", label: "Year 8 measurement and Pythagoras practice test" },
        { href: "/maths/volume-of-a-prism", label: "Volume of a prism" },
        { href: "/maths/converting-units-of-length", label: "Converting units of length" },
        { href: "/maths/converting-units-of-mass", label: "Converting units of mass" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a litres or cm³ question wrong?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="units" className="tb-section" aria-labelledby="h-units">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-units" className="tb-h2 pg-h2">Volume units and capacity units</h2>
          <MathMd md={R`**Volume** is the space something takes up, and it is measured in **cubic units**, because you find it by multiplying three lengths. **Capacity** is how much a container holds, and it is usually measured in **litres** and parts of a litre.

| Unit | Measures | Roughly |
|---|---|---|
| mm³ | volume | a grain of sand |
| cm³ | volume | a sugar cube (1 mL) |
| m³ | volume | 1000 L of water |
| mL | capacity | a few drops |
| L | capacity | a milk carton |
| kL | capacity | a small tank (1 m³) |

Water bills, pools and tanks are often quoted in kilolitres. Medicine and drinks use millilitres.`} />
        </div>
      </section>

      <section id="ladders" className="tb-section" aria-labelledby="h-ladders">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-ladders" className="tb-h2 pg-h2">The two ladders and the bridges between them</h2>
          <MathMd md={R`The capacity units step by **1000** each time, just like grams and kilograms:`} />
          <div className="mx-formula"><MathMd md={R`$$\text{kL} \ \xrightarrow{\ \times 1000\ } \ \text{L} \ \xrightarrow{\ \times 1000\ } \ \text{mL}$$`} /></div>
          <MathMd md={R`The cubic units have bigger, uneven steps:`} />
          <div className="mx-formula"><MathMd md={R`$$\text{m}^3 \ \xrightarrow{\ \times 1\,000\,000\ } \ \text{cm}^3 \ \xrightarrow{\ \times 1000\ } \ \text{mm}^3$$`} /></div>
          <MathMd md={R`Two facts join the ladders together. These are the **bridges**:

- $1 \text{ cm}^3 = 1 \text{ mL}$
- $1 \text{ m}^3 = 1 \text{ kL} = 1000 \text{ L}$

So to change cubic centimetres to litres, cross the bridge to millilitres first, then divide by 1000. To change cubic metres to litres, cross to kilolitres, then multiply by 1000. Going down a ladder to a smaller unit you **multiply**, and going up to a bigger unit you **divide**.`} />
        </div>
      </section>

      <section id="why" className="tb-section" aria-labelledby="h-why">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-why" className="tb-h2 pg-h2">Why the cubic factors are so big</h2>
          <MathMd md={R`Picture a cube 1 metre on each side. Measured in centimetres, it is 100 cm long, 100 cm wide and 100 cm high. Filling it with 1 cm cubes takes

$$100 \times 100 \times 100 = 1\,000\,000 \text{ cubes}$$

so $1 \text{ m}^3 = 1\,000\,000 \text{ cm}^3$. The length conversion (100) gets used **three times**, once for each dimension. In the same way, a 1 cm cube is 10 mm on each side, so $1 \text{ cm}^3 = 10 \times 10 \times 10 = 1000 \text{ mm}^3$.

This also explains where a litre comes from. A cube 10 cm on each side has a volume of $10 \times 10 \times 10 = 1000 \text{ cm}^3$, which is $1000$ mL, exactly **1 litre**. Ten of those cubes along each edge of a 1 m cube gives $10 \times 10 \times 10 = 1000$ litres, which is why $1 \text{ m}^3 = 1000 \text{ L}$.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: litres to millilitres</p>
            <MathMd md={R`A sports water bottle holds 1.25 L. How many millilitres is that?

- Millilitres are smaller than litres, so there will be more of them: **multiply**.
- $1.25 \times 1000 = 1250$

The bottle holds **1250 mL**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: millilitres to litres</p>
            <MathMd md={R`A soup recipe uses 375 mL of stock. Write this in litres.

- Litres are bigger, so there will be fewer of them: **divide**.
- $375 \div 1000 = 0.375$

The recipe uses **0.375 L** of stock. Sense check: 375 mL is less than half of a 1 L carton, and 0.375 is less than 0.5.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: from a box&apos;s measurements to litres</p>
            <MathMd md={R`A lunch container is shaped like a rectangular prism, 20 cm long, 15 cm wide and 10 cm high on the inside. What is its capacity in litres?

1. Volume in cubic centimetres: $20 \times 15 \times 10 = 3000 \text{ cm}^3$
2. Cross the bridge: $3000 \text{ cm}^3 = 3000 \text{ mL}$
3. Millilitres to litres: $3000 \div 1000 = 3$

The container holds **3 L**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: cubic metres to litres</p>
            <MathMd md={R`A rainwater tank has a volume of 4.5 m³. How many litres can it hold?

1. Cross the bridge: $4.5 \text{ m}^3 = 4.5 \text{ kL}$
2. Kilolitres to litres: $4.5 \times 1000 = 4500$

The tank holds **4500 L**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 5: cubic centimetres to cubic metres</p>
            <MathMd md={R`A packing crate has a volume of 250 000 cm³. Write this in cubic metres.

- Cubic metres are bigger, so divide, and the step between cm³ and m³ is **1 000 000**.
- $250\,000 \div 1\,000\,000 = 0.25$

The crate is **0.25 m³**. Dividing by 100 would give 2500 m³, bigger than a house, which shows the factor must be 1 000 000.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Volume and capacity converter (with working)</h2>
          <p className="pg-intro">Convert between mm³, cm³, m³, mL, L and kL. It shows each link it uses, including the bridges 1 cm³ = 1 mL and 1 m³ = 1 kL, and how far the decimal point moves.</p>
          <VolumeUnitsCalc placement="concept_volume_units_calc" />
        </div>
      </section>

      <section id="containers" className="tb-section" aria-labelledby="h-containers">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-containers" className="tb-h2 pg-h2">Containers and tanks: from length, width and height to litres</h2>
          <MathMd md={R`Most capacity questions give the inside measurements of a container. Multiply them to get the volume in cubic units, then cross the bridge to mL or kL. If the measurements are in different units, convert them to the same unit **before** multiplying.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a fish tank that isn&apos;t filled to the top</p>
            <MathMd md={R`A fish tank is 60 cm long, 30 cm wide and 35 cm high. It is filled to 5 cm below the top. How many litres of water are in it?

1. The water is $35 - 5 = 30$ cm deep.
2. Volume of water: $60 \times 30 \times 30 = 54\,000 \text{ cm}^3$
3. $54\,000 \text{ cm}^3 = 54\,000 \text{ mL}$, and $54\,000 \div 1000 = 54$

There are **54 L** of water. Using the full height would give 63 L, which is what the tank holds when completely full.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: filling a pool with a hose</p>
            <MathMd md={R`A rectangular above-ground pool is 8 m long, 4 m wide and filled to a depth of 1.5 m. A hose delivers 20 L per minute. How long does it take to fill?

1. Volume: $8 \times 4 \times 1.5 = 48 \text{ m}^3$
2. $48 \text{ m}^3 = 48 \text{ kL} = 48 \times 1000 = 48\,000 \text{ L}$
3. Time: $48\,000 \div 20 = 2400$ minutes
4. In hours: $2400 \div 60 = 40$ hours

It takes **40 hours**, so plan to leave the hose running for well over a day and a half.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: measurements in mixed units</p>
            <MathMd md={R`A garden bed is 2.4 m long, 90 cm wide and filled with soil to a depth of 25 cm. How many cubic metres of soil does it need?

1. Change everything to metres: 90 cm = 0.9 m and 25 cm = 0.25 m.
2. Volume: $2.4 \times 0.9 \times 0.25 = 0.54 \text{ m}^3$

It needs **0.54 m³** of soil. Multiplying $2.4 \times 90 \times 25$ would give 5400, a number in mixed units that is neither m³ nor cm³.`} />
          </div>
        </div>
      </section>

      <section id="compare" className="tb-section" aria-labelledby="h-compare">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-compare" className="tb-h2 pg-h2">Comparing amounts in different units</h2>
          <MathMd md={R`To compare or order, put every amount in the same unit first. Millilitres usually work well for drinks and small containers.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Order these from smallest to largest: 1.5 L, 1450 mL, 1600 cm³, 0.0014 m³.

Change each one to millilitres:

- 1.5 L: $1.5 \times 1000 = 1500$ mL
- 1450 mL: already in mL
- 1600 cm³: $1 \text{ cm}^3 = 1$ mL, so 1600 mL
- 0.0014 m³: $0.0014 \times 1\,000\,000 = 1400 \text{ cm}^3 = 1400$ mL

Smallest to largest: **0.0014 m³, 1450 mL, 1.5 L, 1600 cm³**. The amount that looks tiniest, 0.0014, is the smallest, but only just.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using the length factor for cubic units.** 1 m = 100 cm, but 1 m³ is not 100 cm³. It is $100 \times 100 \times 100 = 1\,000\,000$ cm³. Likewise 1 cm³ is 1000 mm³, not 10.
- **Thinking 1 m³ is 1 L.** A cubic metre holds 1000 litres. Mixing these up makes a rainwater tank a thousand times too small.
- **Forgetting the bridge.** Going from cm³ straight to L by dividing by 1 000 000, or by 100, gives the wrong answer. Cross to mL first, then divide by 1000.
- **Multiplying measurements in different units.** A tank measured as 2 m by 80 cm by 50 cm must become 2 m by 0.8 m by 0.5 m (or 200 cm by 80 cm by 50 cm) before you multiply.
- **Writing 1 L 40 mL as 1.4 L.** 40 mL is 40 thousandths of a litre, so it is 1.04 L.
- **Going the wrong way.** If 750 mL turns into 750 000 L, a glass of water has become a swimming pool. Bigger unit means a smaller number: 0.75 L.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Before you calculate, decide whether the answer should be a bigger or smaller number. Then open the answer to check.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Mixed up cm³, mL and litres in a test? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Where volume and capacity conversions come up</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-volume", text: "Volume of rectangular and triangular prisms in cubic units, and how many litres a box holds." },
              { slug: "year-8-converting-units-of-area-volume", text: "Converting square and cubic units, cm³ to m³, and volume to capacity with 1 cm³ = 1 mL." },
              { slug: "year-8-volume", text: "Volume and capacity of right prisms, including pools, tanks and composite prisms." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
