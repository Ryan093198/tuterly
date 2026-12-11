import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import PyramidVolumeCalc from "@/components/maths/PyramidVolumeCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: volume of a pyramid. Built by the daily
// page task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/volume-of-a-pyramid";
const TITLE = "How to Find the Volume of a Pyramid: V = ⅓Ah, Worked Examples and Calculator | Tuterly";
const DESCRIPTION =
  "Volume of a pyramid with V = ⅓Ah for square, rectangular and triangular bases, the slant height trap, and finding a missing height. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the volume of a pyramid?", a: "V = ⅓Ah, where A is the area of the base and h is the perpendicular height from the apex (the top point) straight down to the base. A square-based pyramid with base sides of 9 cm and a height of 14 cm has volume ⅓ × 81 × 14 = 378 cm³." },
  { q: "Why is the volume of a pyramid one third of a prism?", a: "A pyramid fits inside a prism with the same base and the same height, and it takes three of those pyramids' worth to fill the prism. You can see it with a cube: it splits exactly into three identical square-based pyramids that share one corner of the cube as their apex. So a pyramid's volume is one third of base area × height." },
  { q: "What is the difference between the height and the slant height of a pyramid?", a: "The height (or perpendicular height) goes straight down from the apex to the centre of the base, at right angles to it. The slant height runs up the middle of one triangular face, so it is longer. The volume formula needs the perpendicular height. If you only have the slant height of a square-based pyramid, use Pythagoras: h² = l² − (s ÷ 2)²." },
  { q: "How do you find the height of a pyramid from its volume?", a: "Rearrange V = ⅓Ah to h = 3V ÷ A. Multiply the volume by 3, then divide by the base area. A pyramid with a volume of 120 cm³ and a 6 cm by 4 cm rectangular base has height 360 ÷ 24 = 15 cm." },
  { q: "How do you find the volume of a triangular pyramid?", a: "Work out the area of the triangular base first with ½ × base × height of the triangle, then use V = ⅓Ah with the pyramid's own height. For a triangle with base 6 cm and height 4 cm, A = 12 cm². If the pyramid is 10 cm tall, V = ⅓ × 12 × 10 = 40 cm³. Keep the two heights separate." },
  { q: "Is the volume of a cone found the same way?", a: "Yes. A cone is like a pyramid with a circular base, so V = ⅓ × base area × height = ⅓πr²h. The one-third rule works for every pyramid and cone compared with the prism or cylinder it fits inside." },
  { q: "What year level learns the volume of a pyramid?", a: "In the Victorian Curriculum 2.0, the volume of pyramids is part of the Year 10A measurement content, alongside cones and spheres. Year 7 meets pyramids as 3D objects and nets, and Years 8 and 9 build the prism volume formula that the pyramid formula comes from. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the volume of a square-based pyramid with base sides of $6$ cm and a height of $10$ cm.`, a: R`$A = 6^2 = 36$, so $V = \dfrac{1}{3} \times 36 \times 10 = 120$ cm³` },
  { q: R`Find the volume of a rectangular-based pyramid with a base of $7$ m by $3$ m and a height of $9$ m.`, a: R`$A = 7 \times 3 = 21$, so $V = \dfrac{1}{3} \times 21 \times 9 = 63$ m³` },
  { q: R`A triangular pyramid has a base triangle with a base of $5$ cm and a height of $8$ cm. The pyramid is $12$ cm tall. Find its volume.`, a: R`$A = \dfrac{1}{2} \times 5 \times 8 = 20$, so $V = \dfrac{1}{3} \times 20 \times 12 = 80$ cm³` },
  { q: R`A pyramid has a base area of $45$ cm² and a height of $7$ cm. Find its volume.`, a: R`$V = \dfrac{1}{3} \times 45 \times 7 = 105$ cm³` },
  { q: R`Find the volume of a square-based pyramid with base sides of $2.5$ m and a height of $4.2$ m.`, a: R`$A = 2.5^2 = 6.25$, so $V = \dfrac{1}{3} \times 6.25 \times 4.2 = 8.75$ m³` },
  { q: R`Find the volume of a square-based pyramid with base sides of $7$ cm and a height of $10$ cm, to 2 decimal places.`, a: R`$A = 49$, so $V = \dfrac{1}{3} \times 49 \times 10 = \dfrac{490}{3} \approx 163.33$ cm³` },
  { q: R`A square-based pyramid has base sides of $16$ cm. The slant height up the middle of each triangular face is $17$ cm. Find the perpendicular height and the volume.`, a: R`$h = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$ cm, so $V = \dfrac{1}{3} \times 256 \times 15 = 1280$ cm³` },
  { q: R`A pyramid has a volume of $360$ cm³ and a rectangular base of $10$ cm by $9$ cm. Find its height.`, a: R`$h = \dfrac{3 \times 360}{90} = \dfrac{1080}{90} = 12$ cm` },
  { q: R`A square-based pyramid has a volume of $300$ m³ and a height of $9$ m. Find the length of each side of its base.`, a: R`$A = \dfrac{3 \times 300}{9} = 100$ m², so each side is $\sqrt{100} = 10$ m` },
  { q: R`A prism and a pyramid have the same base and the same height. The prism has a volume of $270$ cm³. What is the volume of the pyramid?`, a: R`One third as much: $270 \div 3 = 90$ cm³` },
  { q: R`A glass paperweight is a square-based pyramid with base sides of $6$ cm and a height of $5$ cm. How many millilitres of liquid glass would fill the mould?`, a: R`$V = \dfrac{1}{3} \times 36 \times 5 = 60$ cm³, and $1$ cm³ $= 1$ mL, so $60$ mL` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Volume of a pyramid", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="How to find the volume of a pyramid"
      lead="Every pyramid takes up exactly one third of the space of the prism it sits inside. So once you can find the area of the base, the volume is one short step away. Below: the formula, square, rectangular and triangular bases, how to deal with a slant height, how to work back to a missing height or base, and a calculator that writes out each step."
      quickAnswer="Volume of a pyramid = ⅓ × base area × height, or V = ⅓Ah. Find the area of the base, multiply by the perpendicular height (apex straight down to the base), then divide by 3. For a square base of side 9 cm and a height of 14 cm: V = ⅓ × 81 × 14 = 378 cm³."
      toc={[
        ["formula", "The formula"],
        ["why", "Why one third?"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["slant", "Height vs slant height"],
        ["reverse", "Finding the height or base"],
        ["composite", "Pyramids on top of prisms"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a pyramid question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_volume_of_a_pyramid"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Volume of a pyramid: common questions"
      links={[
        { href: "/worksheets/year-10a-pyramids-cones-spheres", label: "Year 10A pyramids, cones and spheres worksheets" },
        { href: "/maths/volume-of-a-prism", label: "Volume of a prism" },
        { href: "/maths/volume-of-a-cone", label: "Volume of a cone" },
        { href: "/maths/3d-pythagoras", label: "3D Pythagoras" },
        { href: "/year-10-maths-test", label: "Year 10 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a pyramid?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The volume of a pyramid formula</h2>
          <div className="mx-formula"><MathMd md={R`$$V = \frac{1}{3} A h$$`} /></div>
          <MathMd md={R`- $A$ is the **area of the base**. A pyramid is named after its base: a square-based pyramid has $A = s^2$, a rectangular-based pyramid has $A = lw$, and a triangular pyramid has $A = \frac{1}{2}bh$ for the triangle.
- $h$ is the **perpendicular height**: the distance from the apex (the point at the top) straight down to the base, at $90°$.
- Volume is in **cubic units**: mm³, cm³ or m³. For capacity, $1$ cm³ $= 1$ mL and $1$ m³ $= 1000$ L.`} />
        </div>
      </section>

      <section id="why" className="tb-section" aria-labelledby="h-why">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-why" className="tb-h2 pg-h2">Why one third?</h2>
          <MathMd md={R`Picture a pyramid sitting inside a prism with the same base and the same height. The pyramid narrows to a point, so it clearly holds less. It turns out to hold exactly one third as much.

A cube shows it neatly. Pick one corner of the cube. The three faces that **don't** touch that corner each form the base of a square-based pyramid with its apex at that corner. Those three pyramids are identical and fill the cube with nothing left over. Each one has a base of $s^2$ and a height of $s$, so each has volume

$$\frac{1}{3} \times s^2 \times s$$

which is $\frac{1}{3}Ah$. If you fill a hollow pyramid with rice and tip it into a prism with the same base and height, it takes three fills to reach the top.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: a square base</p>
            <MathMd md={R`A square-based pyramid has base sides of $9$ cm and a perpendicular height of $14$ cm. Find its volume.

Area of the base:
$$A = 9^2 = 81 \text{ cm}^2$$

Volume:
$$V = \frac{1}{3} \times 81 \times 14$$
$$V = \frac{1134}{3} = 378 \text{ cm}^3$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: a rectangular base</p>
            <MathMd md={R`A garden water feature is a pyramid with a rectangular base of $8$ m by $5$ m and a height of $6$ m. Find its volume.

Area of the base:
$$A = 8 \times 5 = 40 \text{ m}^2$$

Volume:
$$V = \frac{1}{3} \times 40 \times 6 = \frac{240}{3} = 80 \text{ m}^3$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: a triangular base (two different heights)</p>
            <MathMd md={R`A triangular pyramid has a base triangle with a base of $6$ cm and a height of $4$ cm. The pyramid stands $10$ cm tall. Find its volume.

There are two heights here. The $4$ cm belongs to the triangle on the bottom, so it goes in the base area:
$$A = \frac{1}{2} \times 6 \times 4 = 12 \text{ cm}^2$$

The $10$ cm is the pyramid's own height, from the base up to the apex:
$$V = \frac{1}{3} \times 12 \times 10 = 40 \text{ cm}^3$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Volume of a pyramid calculator (with working)</h2>
          <p className="pg-intro">Choose the shape of the base, or start from the slant height of a square-based pyramid, or work back to the height from the volume. Type cm, m or mm in the units box to see the capacity too.</p>
          <PyramidVolumeCalc placement="concept_volume_of_a_pyramid_calc" />
        </div>
      </section>

      <section id="slant" className="tb-section" aria-labelledby="h-slant">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-slant" className="tb-h2 pg-h2">Height vs slant height</h2>
          <MathMd md={R`Questions often give the **slant height**: the length up the middle of one triangular face, from the edge of the base to the apex. It is always longer than the perpendicular height, so using it in the formula makes the volume too big.

For a square-based pyramid, the perpendicular height, half the base side and the slant height make a right-angled triangle inside the pyramid, with the slant height as the hypotenuse:

$$h = \sqrt{l^2 - \left(\tfrac{s}{2}\right)^2}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A square-based pyramid has base sides of $10$ cm. The slant height of each face is $13$ cm. Find the volume.

Half the base side is $5$ cm. By Pythagoras:
$$h = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12 \text{ cm}$$

Now the volume:
$$V = \frac{1}{3} \times 10^2 \times 12 = \frac{1200}{3} = 400 \text{ cm}^3$$

Using $13$ as the height would give $\frac{1}{3} \times 100 \times 13 \approx 433.33$ cm³, which is too big.`} />
          </div>
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding the height or the base</h2>
          <MathMd md={R`Multiply both sides of $V = \frac{1}{3}Ah$ by $3$ to get $3V = Ah$. Then divide by whichever one you know:

$$h = \frac{3V}{A} \qquad\qquad A = \frac{3V}{h}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the height</p>
            <MathMd md={R`A pyramid with a rectangular base of $6$ cm by $4$ cm has a volume of $120$ cm³. How tall is it?

Base area: $A = 6 \times 4 = 24$ cm²

$$h = \frac{3 \times 120}{24} = \frac{360}{24} = 15 \text{ cm}$$

Check: $\frac{1}{3} \times 24 \times 15 = 120$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the base side</p>
            <MathMd md={R`A square-based pyramid has a volume of $196$ cm³ and a height of $12$ cm. Find the side length of its base.

$$A = \frac{3 \times 196}{12} = \frac{588}{12} = 49 \text{ cm}^2$$

The base is a square, so each side is
$$s = \sqrt{49} = 7 \text{ cm}$$`} />
          </div>
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Pyramids on top of prisms</h2>
          <MathMd md={R`Composite solids, like a tower with a pointed roof, are split into pieces you know. Find each volume and add.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A candle is a cube with $6$ cm edges, topped with a square-based pyramid that sits on the whole top face. The pyramid is $4$ cm tall. Find the total volume of wax.

Cube:
$$V_1 = 6^3 = 216 \text{ cm}^3$$

Pyramid, with a base of $6 \times 6 = 36$ cm²:
$$V_2 = \frac{1}{3} \times 36 \times 4 = 48 \text{ cm}^3$$

Total:
$$V = 216 + 48 = 264 \text{ cm}^3$$

That's $264$ mL of melted wax.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Forgetting to divide by 3.** Base area × height is the prism. A pyramid is one third of that.
- **Using the slant height.** The slant height runs along a face. Use Pythagoras to get the perpendicular height first.
- **Mixing up the two heights in a triangular pyramid.** The triangle's height goes into the base area. The pyramid's height goes into $V = \frac{1}{3}Ah$.
- **Using a side length instead of the base area.** Square or multiply to get the area of the base before you use the formula.
- **Halving instead of thirding.** $\frac{1}{2}$ belongs to triangle areas. Pyramid volumes use $\frac{1}{3}$.
- **Wrong units.** Volume is in cubic units (cm³, m³). Convert all lengths to the same unit first.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. A height means the perpendicular height unless the question says slant height.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Dropped marks on a volume question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Pyramids by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-nets-3d-objects", text: "Naming pyramids from their base, counting faces, edges and vertices, and drawing nets." },
              { slug: "year-8-volume", text: "Volume of right prisms as base area times height, the formula a pyramid takes one third of." },
              { slug: "year-9-surface-area-volume", text: "Surface area and volume of prisms, cylinders and composite solids." },
              { slug: "year-10a-pyramids-cones-spheres", text: "Volume and surface area of pyramids, cones and spheres, slant heights with Pythagoras, and composite solids." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
