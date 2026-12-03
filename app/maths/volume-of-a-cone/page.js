import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import ConeVolumeCalc from "@/components/maths/ConeVolumeCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: volume of a cone. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/volume-of-a-cone";
const TITLE = "How to Find the Volume of a Cone: Formula, Slant Height and Calculator (Years 10 and 10A) | Tuterly";
const DESCRIPTION =
  "How to find the volume of a cone with V = ⅓πr²h: from the radius, the diameter or the slant height, in mL and litres, and back to a missing height or radius. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the volume of a cone?", a: "V = ⅓πr²h, where r is the radius of the circular base and h is the perpendicular height from the tip (apex) straight down to the centre of the base. A cone with radius 6 cm and height 10 cm has volume ⅓ × π × 36 × 10 = 120π ≈ 376.99 cm³." },
  { q: "Why is the volume of a cone one third of a cylinder?", a: "A cone fits exactly inside a cylinder with the same base and the same height, and it takes three cones full of water to fill that cylinder. So the cone's volume is one third of πr²h. The same rule works for any pyramid compared with the prism it fits inside." },
  { q: "How do I find the volume of a cone with the slant height?", a: "The slant height l is the sloping side, not the height. Use Pythagoras first: h² = l² − r². For a cone with radius 5 cm and slant height 13 cm, h² = 169 − 25 = 144, so h = 12 cm and V = ⅓ × π × 25 × 12 = 100π ≈ 314.16 cm³." },
  { q: "How do I find the height of a cone from its volume?", a: "Rearrange V = ⅓πr²h to h = 3V ÷ (πr²). Multiply the volume by 3 first, then divide by the area of the base. A 200 cm³ cone with radius 4 cm has height 600 ÷ (16π) ≈ 11.94 cm." },
  { q: "How do I change the volume of a cone into millilitres or litres?", a: "1 cm³ holds 1 mL, 1000 cm³ is 1 litre and 1 m³ is 1000 litres. A paper cup shaped like a cone with volume 115.45 cm³ holds about 115 mL." },
  { q: "What year level learns the volume of a cone?", a: "In the Victorian Curriculum 2.0, cones are part of the Year 10A measurement content, along with pyramids and spheres. Year 8 and Year 9 build the prism and cylinder formulas that the cone formula comes from." },
];

const PRACTICE = [
  { q: R`Find the volume of a cone with radius $3$ cm and height $8$ cm.`, a: R`$V = \dfrac{1}{3} \times \pi \times 3^2 \times 8 = 24\pi \approx 75.40$ cm³` },
  { q: R`Find the volume of a cone with diameter $12$ m and height $5$ m.`, a: R`$r = 6$, so $V = \dfrac{1}{3} \times \pi \times 6^2 \times 5 = 60\pi \approx 188.50$ m³` },
  { q: R`Find the volume of a cone with radius $2.4$ cm and height $7$ cm.`, a: R`$V = \dfrac{1}{3} \times \pi \times 2.4^2 \times 7 = 13.44\pi \approx 42.22$ cm³` },
  { q: R`A cone has radius $9$ cm and slant height $15$ cm. Find its volume.`, a: R`$h = \sqrt{15^2 - 9^2} = \sqrt{144} = 12$ cm, so $V = \dfrac{1}{3} \times \pi \times 81 \times 12 = 324\pi \approx 1017.88$ cm³` },
  { q: R`A pile of sand forms a cone $1.5$ m high with a base $4$ m across. How many cubic metres of sand are in the pile?`, a: R`$r = 2$, so $V = \dfrac{1}{3} \times \pi \times 2^2 \times 1.5 = 2\pi \approx 6.28$ m³` },
  { q: R`A cone has volume $300$ cm³ and radius $5$ cm. Find its height.`, a: R`$h = \dfrac{3 \times 300}{\pi \times 5^2} = \dfrac{900}{25\pi} \approx 11.46$ cm` },
  { q: R`A cone-shaped funnel holds $1$ L when full and is $20$ cm deep. Find the radius of its top, to 2 decimal places.`, a: R`$1$ L $= 1000$ cm³. $r^2 = \dfrac{3 \times 1000}{\pi \times 20} \approx 47.75$, so $r \approx 6.91$ cm` },
  { q: R`A cylinder and a cone have the same radius and the same height. The cylinder holds $600$ mL. How much does the cone hold?`, a: R`One third as much: $600 \div 3 = 200$ mL` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Volume of a cone", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="How to find the volume of a cone"
      lead="A cone holds exactly one third as much as a cylinder with the same base and height. That one idea gives you the formula. Below: how to use it with a radius, a diameter or a slant height, how to turn the answer into millilitres or litres, how to work back to a missing height or radius, and a calculator that writes out the working."
      quickAnswer="Volume of a cone = ⅓πr²h. Square the radius, multiply by π to get the area of the circular base, multiply by the perpendicular height, then divide by 3. If you only have the slant height l, find the height first with h² = l² − r². Volume is in cubic units, and 1 cm³ = 1 mL."
      toc={[
        ["formula", "The formula"],
        ["radius", "From the radius"],
        ["diameter", "From the diameter"],
        ["slant", "From the slant height"],
        ["calculator", "Calculator"],
        ["capacity", "Volume in mL and litres"],
        ["reverse", "Finding the height or radius"],
        ["composite", "Cones joined to cylinders"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a cone question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_volume_of_a_cone"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Volume of a cone: common questions"
      links={[
        { href: "/maths/volume-of-a-cylinder", label: "Volume of a cylinder" },
        { href: "/maths/pythagoras-theorem", label: "Pythagoras’ theorem" },
        { href: "/worksheets/year-10a-pyramids-cones-spheres", label: "Year 10A pyramids, cones and spheres worksheets" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a cone or composite solid?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The volume of a cone formula</h2>
          <div className="mx-formula"><MathMd md={R`$$V = \frac{1}{3}\pi r^2 h$$`} /></div>
          <MathMd md={R`Picture a cone sitting snugly inside a cylinder: same circular base, same height. Fill the cone with water and tip it into the cylinder. It takes **three** cone-loads to fill the cylinder, so

$$V_{\text{cone}} = \frac{1}{3} \times \underbrace{\pi r^2 h}_{\text{cylinder}}$$

- $r$ is the **radius** of the circular base.
- $h$ is the **perpendicular height**: straight down from the tip (the apex) to the centre of the base, meeting the base at a right angle.
- $l$, the **slant height**, runs down the sloping side. It is longer than $h$ and does **not** go into the volume formula.
- Volume is in **cubic units**: mm³, cm³ or m³.`} />
        </div>
      </section>

      <section id="radius" className="tb-section" aria-labelledby="h-radius">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-radius" className="tb-h2 pg-h2">Volume from the radius and height</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Find the volume of a cone with radius $6$ cm and perpendicular height $10$ cm.

$$V = \frac{1}{3}\pi r^2 h$$
$$V = \frac{1}{3} \times \pi \times 6^2 \times 10$$
$$V = \frac{1}{3} \times 360\pi = 120\pi$$
$$V \approx 376.99 \text{ cm}^3$$`} />
          </div>
          <MathMd md={R`The order doesn't matter, so pick whichever makes the division by $3$ easy. Here $6^2 = 36$ and $36 \div 3 = 12$, so it's $12 \times 10 = 120$, then times $\pi$. $120\pi$ cm³ is the **exact** answer.`} />
        </div>
      </section>

      <section id="diameter" className="tb-section" aria-labelledby="h-diameter">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-diameter" className="tb-h2 pg-h2">Volume from the diameter</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A road safety cone is measured as $30$ cm across the base and $45$ cm tall. Treating it as a solid cone, find its volume in cm³ and in litres.

$$r = \frac{30}{2} = 15 \text{ cm}$$
$$V = \frac{1}{3} \times \pi \times 15^2 \times 45$$
$$V = \frac{1}{3} \times \pi \times 225 \times 45 = 3375\pi$$
$$V \approx 10\,602.88 \text{ cm}^3$$

Since $1000$ cm³ $= 1$ L, that's about $10.60$ L.`} />
          </div>
          <MathMd md={R`"Across the base" means the diameter. Halve it before squaring. Using $30$ instead of $15$ makes the answer four times too big.`} />
        </div>
      </section>

      <section id="slant" className="tb-section" aria-labelledby="h-slant">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-slant" className="tb-h2 pg-h2">Volume from the slant height</h2>
          <MathMd md={R`When a question gives the slant height $l$, slice the cone down the middle. The radius, the height and the slant height make a right-angled triangle, with $l$ as the hypotenuse:

$$h^2 + r^2 = l^2 \quad\Rightarrow\quad h = \sqrt{l^2 - r^2}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A cone has base radius $5$ cm and slant height $13$ cm. Find its volume.

**Step 1: the height.**
$$h = \sqrt{13^2 - 5^2} = \sqrt{169 - 25}$$
$$h = \sqrt{144} = 12 \text{ cm}$$

**Step 2: the volume.**
$$V = \frac{1}{3} \times \pi \times 5^2 \times 12 = 100\pi$$
$$V \approx 314.16 \text{ cm}^3$$`} />
          </div>
          <MathMd md={R`Putting $13$ straight into the formula gives $\frac{325}{3}\pi \approx 340.34$ cm³, which is wrong. Subtract inside the square root: $l^2 - r^2$, because the slant height is the longest side.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Volume of a cone calculator (with working)</h2>
          <p className="pg-intro">Choose what you know: radius or diameter with the height, the radius with the slant height, or the volume when you need a missing height or radius. You get the exact answer in terms of π where it’s tidy, a decimal to 2 places and, for mm, cm or m, the capacity.</p>
          <ConeVolumeCalc placement="concept_volume_of_a_cone_calc" />
        </div>
      </section>

      <section id="capacity" className="tb-section" aria-labelledby="h-capacity">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-capacity" className="tb-h2 pg-h2">Volume of a cone in mL and litres</h2>
          <MathMd md={R`Cups, funnels and piping bags are cones, so their capacity questions turn up a lot. Find the volume, then use

| Volume | Capacity |
|---|---|
| $1$ cm³ | $1$ mL |
| $1000$ cm³ | $1$ L |
| $1$ m³ | $1000$ L |`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A paper water cup at a drink station is a cone with a top diameter of $7$ cm and a depth of $9$ cm. How much water does it hold, to the nearest millilitre?

$$r = 3.5 \text{ cm}$$
$$V = \frac{1}{3} \times \pi \times 3.5^2 \times 9$$
$$V = \frac{1}{3} \times \pi \times 12.25 \times 9 = 36.75\pi$$
$$V \approx 115.45 \text{ cm}^3$$

So the cup holds about $115$ mL.`} />
          </div>
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding the height or radius from the volume</h2>
          <MathMd md={R`Multiply both sides of $V = \frac{1}{3}\pi r^2 h$ by $3$ to clear the fraction, then rearrange:

$$h = \frac{3V}{\pi r^2} \qquad\qquad r = \sqrt{\frac{3V}{\pi h}}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: missing height</p>
            <MathMd md={R`A cone has volume $200$ cm³ and radius $4$ cm. How tall is it?

$$h = \frac{3 \times 200}{\pi \times 4^2} = \frac{600}{16\pi}$$
$$h \approx 11.94 \text{ cm}$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: missing radius</p>
            <MathMd md={R`A cone has volume $500$ cm³ and height $15$ cm. Find its radius.

$$r^2 = \frac{3 \times 500}{\pi \times 15} = \frac{100}{\pi} \approx 31.83$$
$$r = \sqrt{31.83\ldots} \approx 5.64 \text{ cm}$$`} />
          </div>
          <MathMd md={R`Forgetting the $3$ is the classic slip here. Without it you'd get $h \approx 3.98$ cm, which is the height of a **cylinder** holding $200$ cm³, not a cone.`} />
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Cones joined to cylinders</h2>
          <MathMd md={R`Composite solids are common in Year 10A tests: a grain silo with a cone roof, a pencil with a sharpened tip, a rocket. Find each part separately, then add.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a grain silo</p>
            <MathMd md={R`A silo is a cylinder of radius $3$ m and height $8$ m, with a cone-shaped roof of the same radius and height $2$ m. Find the total volume.

$$V_{\text{cylinder}} = \pi \times 3^2 \times 8 = 72\pi$$
$$V_{\text{cone}} = \frac{1}{3} \times \pi \times 3^2 \times 2 = 6\pi$$
$$V = 72\pi + 6\pi = 78\pi \approx 245.04 \text{ m}^3$$`} />
          </div>
          <MathMd md={R`Keep each part in terms of $\pi$ and add those, then use the calculator once at the end. It saves rounding errors and is quicker.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using the slant height as the height.** $h$ is straight down the middle at a right angle to the base. If you're given $l$, find $h = \sqrt{l^2 - r^2}$ first.
- **Leaving out the one third.** Without it you've found the volume of a cylinder, three times too big. A quick check: your cone should be smaller than $\pi r^2 h$.
- **Using the diameter as the radius.** Halve it first, or the answer is four times too big.
- **Adding inside Pythagoras.** For the height, it's $l^2 - r^2$, not $l^2 + r^2$. The slant height is the hypotenuse, so the height must come out shorter than it.
- **Dropping the 3 when working backwards.** $h = \dfrac{3V}{\pi r^2}$, not $\dfrac{V}{\pi r^2}$.
- **Mixed units.** A radius in mm and a height in cm won't work. Convert every length to the same unit before you start.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Have a go before you open each answer. Decimals use the π button and are rounded to 2 decimal places unless the question says otherwise.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a cone question wrong? That's the one worth studying." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Volume of solids by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-volume", text: "Volume of right prisms as the area of the cross-section times the height, plus capacity in mL and L." },
              { slug: "year-9-surface-area-volume", text: "Volume and surface area of cylinders and composite solids made from prisms and cylinders." },
              { slug: "year-10-surface-area-volume", text: "Composite objects in practical problems, such as tanks, packaging and hollow solids." },
              { slug: "year-10a-pyramids-cones-spheres", text: "Cones, pyramids and spheres: the one-third rule, slant heights with Pythagoras, and composite solids." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
