import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import SphereSurfaceCalc from "@/components/maths/SphereSurfaceCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: surface area of a sphere and a hemisphere.
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator case was recomputed by script before publishing.

const PATH = "/maths/surface-area-of-a-sphere";
const TITLE = "Surface Area of a Sphere and Hemisphere: Formula, Examples and Calculator (Year 10A) | Tuterly";
const DESCRIPTION =
  "How to find the surface area of a sphere with A = 4πr²: from the radius or diameter, open and solid hemispheres, and back to the radius. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the surface area of a sphere?", a: "A = 4πr², where r is the radius. Square the radius, then multiply by 4 and by π. A sphere of radius 5 cm has surface area 4 × π × 25 = 100π ≈ 314.16 cm². The answer is in square units because it measures the outside skin of the ball." },
  { q: "What is the surface area of a hemisphere?", a: "It depends on whether the flat face counts. An open bowl or a dome has only its curved surface, which is half a sphere: 2πr². A solid half ball also has a flat circle, πr², so its total is 3πr². For radius 4 cm, the solid hemisphere's surface area is 3 × π × 16 = 48π ≈ 150.80 cm²." },
  { q: "How do I find the surface area of a sphere from the diameter?", a: "Halve the diameter to get the radius, then use 4πr². Or use A = πd², which is the same formula written with the diameter, since 4r² = (2r)² = d². A globe 30 cm across has surface area π × 900 = 900π ≈ 2827.43 cm²." },
  { q: "How do I find the radius of a sphere from its surface area?", a: "Divide the surface area by 4π, then take the square root: r = √(A ÷ 4π). If A = 500 cm², then r² = 500 ÷ (4π) ≈ 39.79, so r ≈ 6.31 cm. If the area is given in terms of π, the π cancels: A = 144π gives r² = 36 and r = 6." },
  { q: "What happens to the surface area if the radius doubles?", a: "The radius is squared, so doubling it multiplies the surface area by 2² = 4. Tripling it multiplies the surface area by 9. Compare the volume, which is multiplied by 8 when the radius doubles, because volume uses r³." },
  { q: "Why is the surface area of a sphere 4πr²?", a: "Archimedes showed that a sphere has exactly the same surface area as the curved side of the cylinder that wraps around it. That cylinder has radius r and height 2r, so its curved surface is 2πr × 2r = 4πr². Another way to picture it: the skin of an orange covers about four circles the same size as the orange's widest cross-section." },
  { q: "What year level learns the surface area of a sphere?", a: "In the Victorian Curriculum 2.0, spheres are part of the Year 10A measurement content (VC2M10AM01), together with pyramids and cones. Students meet surface area of prisms and cylinders first, in Years 8 and 9." },
];

const PRACTICE = [
  { q: R`Find the surface area of a sphere with radius $7$ cm.`, a: R`$A = 4 \times \pi \times 7^2 = 4 \times 49\pi = 196\pi \approx 615.75$ cm²` },
  { q: R`Find the surface area of a sphere with diameter $12$ m.`, a: R`$r = 6$, so $A = 4 \times \pi \times 36 = 144\pi \approx 452.39$ m²` },
  { q: R`Find the surface area of a sphere with radius $2.5$ cm.`, a: R`$2.5^2 = 6.25$, so $A = 4 \times 6.25\pi = 25\pi \approx 78.54$ cm²` },
  { q: R`An open bowl is a hemisphere with outside radius $10$ cm. Find the area of its outside curved surface.`, a: R`$A = 2\pi r^2 = 2 \times \pi \times 100 = 200\pi \approx 628.32$ cm²` },
  { q: R`Find the total surface area of a solid hemisphere with radius $6$ cm.`, a: R`$A = 3\pi r^2 = 3 \times \pi \times 36 = 108\pi \approx 339.29$ cm²` },
  { q: R`A golf ball is about $4.3$ cm across. Estimate its surface area, ignoring the dimples.`, a: R`$r = 2.15$, $r^2 = 4.6225$, so $A = 4 \times 4.6225\pi = 18.49\pi \approx 58.09$ cm²` },
  { q: R`A sphere has surface area $324\pi$ cm². Find its radius.`, a: R`$4\pi r^2 = 324\pi$, so $r^2 = 81$ and $r = 9$ cm` },
  { q: R`A sphere has surface area $1000$ cm². Find its radius to 2 decimal places.`, a: R`$r^2 = \dfrac{1000}{4\pi} \approx 79.58$, so $r \approx 8.92$ cm` },
  { q: R`Which has the larger surface area: a sphere with radius $5$ cm, or a cube with edges of $8$ cm?`, a: R`Sphere: $100\pi \approx 314.16$ cm². Cube: $6 \times 8^2 = 384$ cm². The cube's is larger.` },
  { q: R`The radius of a balloon goes from $10$ cm to $30$ cm as it's blown up. How many times bigger is its surface area?`, a: R`The radius is multiplied by $3$, so the surface area is multiplied by $3^2 = 9$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Surface area of a sphere", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="How to find the surface area of a sphere"
      lead="The surface area of a sphere is the area of its outside skin: the leather on a cricket ball, the paint on a dome, the foil around a chocolate egg. Here's how to use A = 4πr² from a radius or a diameter, when a hemisphere needs 2πr² and when it needs 3πr², how to get the radius back from an area, and a calculator that writes out the working."
      quickAnswer="Surface area of a sphere = 4πr². Square the radius, then multiply by 4 and by π. If you're given the diameter, halve it first (or use πd²). An open hemisphere such as a bowl or dome is 2πr²; a solid hemisphere adds the flat circle, giving 3πr². Surface area is in square units."
      toc={[
        ["formula", "The formula"],
        ["radius", "From the radius"],
        ["diameter", "From the diameter"],
        ["hemisphere", "Hemispheres: open or solid"],
        ["calculator", "Calculator"],
        ["reverse", "Finding the radius"],
        ["scaling", "When the radius changes"],
        ["composite", "Spheres in composite solids"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a surface area question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_surface_area_of_a_sphere"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Surface area of a sphere: common questions"
      links={[
        { href: "/maths/volume-of-a-sphere", label: "Volume of a sphere" },
        { href: "/maths/surface-area-of-a-cylinder", label: "Surface area of a cylinder" },
        { href: "/worksheets/year-10a-pyramids-cones-spheres", label: "Year 10A pyramids, cones and spheres worksheets" },
        { href: "/maths-tests/year-10/measurement-and-surds", label: "Year 10 and 10A measurement practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Mixed up 2πr², 3πr² and 4πr²?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The surface area of a sphere formula</h2>
          <div className="mx-formula"><MathMd md={R`$$A = 4\pi r^2$$`} /></div>
          <MathMd md={R`- $r$ is the **radius**, from the centre of the sphere to its surface.
- The radius is **squared**, because surface area is an area. (Volume, $\frac{4}{3}\pi r^3$, is the one with a cube.)
- The answer is in **square units**: mm², cm² or m².

Where the $4$ comes from: wrap a cylinder snugly around the sphere, so it has radius $r$ and height $2r$. Archimedes proved the sphere's surface has exactly the same area as the cylinder's curved side:

$$2\pi r \times 2r = 4\pi r^2$$

So a sphere's skin is worth **four circles** the size of its widest cross-section, $\pi r^2$ each.`} />
        </div>
      </section>

      <section id="radius" className="tb-section" aria-labelledby="h-radius">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-radius" className="tb-h2 pg-h2">Surface area from the radius</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Find the surface area of a sphere with radius $5$ cm, exactly and to 2 decimal places.

$$A = 4\pi r^2$$
$$A = 4 \times \pi \times 5^2$$
$$A = 4 \times 25\pi$$
$$A = 100\pi \approx 314.16 \text{ cm}^2$$`} />
          </div>
          <MathMd md={R`Square first, then multiply: $5^2 = 25$, and $4 \times 25 = 100$. Writing $100\pi$ is the **exact** answer. Use the π button only for the decimal, right at the end.`} />
        </div>
      </section>

      <section id="diameter" className="tb-section" aria-labelledby="h-diameter">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-diameter" className="tb-h2 pg-h2">Surface area from the diameter</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A classroom globe is $30$ cm in diameter. How much paper map covers its surface?

$$r = \frac{30}{2} = 15 \text{ cm}$$
$$A = 4 \times \pi \times 15^2$$
$$A = 4 \times 225\pi = 900\pi$$
$$A \approx 2827.43 \text{ cm}^2$$`} />
          </div>
          <MathMd md={R`There's a shortcut. Since $d = 2r$, we have $d^2 = 4r^2$, so the formula can also be written

$$A = \pi d^2$$

Check: $\pi \times 30^2 = 900\pi$, the same answer. What doesn't work is putting the diameter into $4\pi r^2$: that gives $3600\pi$, which is $4$ times too big.`} />
        </div>
      </section>

      <section id="hemisphere" className="tb-section" aria-labelledby="h-hemisphere">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-hemisphere" className="tb-h2 pg-h2">Hemispheres: open or solid</h2>
          <MathMd md={R`Cut a sphere through its centre and you get two hemispheres. Before you calculate, decide whether the flat face is part of the surface.

| Shape | What's included | Formula |
|---|---|---|
| Open hemisphere (bowl, dome, half a shell) | Curved surface only | $2\pi r^2$ |
| Solid hemisphere (half a ball, a paperweight) | Curved surface and the flat circle | $2\pi r^2 + \pi r^2 = 3\pi r^2$ |`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: painting a dome</p>
            <MathMd md={R`A dome on a building is a hemisphere with radius $8$ m. One litre of paint covers $12$ m². How many litres are needed to paint the outside of the dome once?

The dome sits on the building, so only the curved surface is painted:

$$A = 2\pi r^2 = 2 \times \pi \times 64 = 128\pi$$
$$A \approx 402.12 \text{ m}^2$$
$$\frac{402.12}{12} \approx 33.5$$

Round **up**, because $33$ L wouldn't quite finish the job: $34$ litres.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a solid hemisphere</p>
            <MathMd md={R`A glass paperweight is a solid hemisphere with radius $4$ cm. Find its total surface area.

$$\text{curved} = 2 \times \pi \times 4^2 = 32\pi$$
$$\text{flat base} = \pi \times 4^2 = 16\pi$$
$$A = 32\pi + 16\pi = 48\pi \approx 150.80 \text{ cm}^2$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Surface area of a sphere calculator (with working)</h2>
          <p className="pg-intro">Pick a sphere from its radius or diameter, an open or solid hemisphere, or work back to the radius from a surface area. You get the exact answer in terms of π where it’s tidy and a decimal to 2 places.</p>
          <SphereSurfaceCalc placement="concept_surface_area_of_a_sphere_calc" />
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding the radius from the surface area</h2>
          <MathMd md={R`Divide both sides of $A = 4\pi r^2$ by $4\pi$, then take the **square root**:

$$r^2 = \frac{A}{4\pi} \qquad\qquad r = \sqrt{\frac{A}{4\pi}}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A ball is covered by exactly $500$ cm² of fabric. Find its radius to 2 decimal places.

$$r^2 = \frac{500}{4\pi}$$
$$r^2 \approx 39.79$$
$$r = \sqrt{39.79\ldots} \approx 6.31 \text{ cm}$$

Check: $4 \times \pi \times 6.31^2 \approx 500.3$, close to $500$ (the gap is rounding).`} />
          </div>
          <MathMd md={R`If the area is given in terms of $\pi$, divide it out first. A sphere with $A = 144\pi$ has $4r^2 = 144$, so $r^2 = 36$ and $r = 6$. No calculator needed.`} />
        </div>
      </section>

      <section id="scaling" className="tb-section" aria-labelledby="h-scaling">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-scaling" className="tb-h2 pg-h2">What happens when the radius changes</h2>
          <MathMd md={R`Surface area grows with the **square** of the radius, while volume grows with the **cube**.

| Radius multiplied by | Surface area multiplied by | Volume multiplied by |
|---|---|---|
| $2$ | $4$ | $8$ |
| $3$ | $9$ | $27$ |
| $\frac{1}{2}$ | $\frac{1}{4}$ | $\frac{1}{8}$ |`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A beach ball has radius $10$ cm when half inflated and $20$ cm when fully inflated. Compare the surface areas.

$$A_{10} = 4 \times \pi \times 100 = 400\pi$$
$$A_{20} = 4 \times \pi \times 400 = 1600\pi$$
$$\frac{1600\pi}{400\pi} = 4$$

Doubling the radius gives $4$ times the surface area, matching $2^2 = 4$.`} />
          </div>
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Spheres in composite solids</h2>
          <MathMd md={R`For a composite solid, add up only the surfaces you can touch from outside. Faces that are joined together are hidden, so leave them out.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a capsule</p>
            <MathMd md={R`A capsule is a cylinder $10$ mm long with radius $3$ mm, with a hemisphere of radius $3$ mm on each end. Find its surface area.

The circular ends of the cylinder are covered by the hemispheres, so only the cylinder's curved side counts. The two hemispheres' curved surfaces make one whole sphere.

$$\text{cylinder side} = 2\pi r h = 2 \times \pi \times 3 \times 10 = 60\pi$$
$$\text{two hemispheres} = 4\pi r^2 = 4 \times \pi \times 9 = 36\pi$$
$$A = 60\pi + 36\pi = 96\pi \approx 301.59 \text{ mm}^2$$`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Cubing instead of squaring.** That belongs to volume. For $r = 5$, use $5^2 = 25$, not $125$.
- **Putting the diameter in for the radius.** The answer comes out $4$ times too big. Halve the diameter, or use $\pi d^2$.
- **Leaving out the 4.** $\pi r^2$ is the area of one circle, a quarter of the sphere's surface.
- **Using $4\pi r^2$ for a hemisphere.** A bowl or dome is $2\pi r^2$. A solid half ball is $3\pi r^2$: don't forget the flat circle.
- **Counting hidden faces in a composite solid.** Where a hemisphere sits on a cylinder, neither the circle on the hemisphere nor the end of the cylinder is on the outside.
- **Cubic units.** Surface area is in cm² or m², never cm³.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Work each one out before you open the answer. Decimals use the π button and are rounded to 2 decimal places unless the question says otherwise.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Dropped marks on a hemisphere? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Surface area by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-surface-area-volume", text: "Surface area of cylinders and composite solids built from prisms and cylinders." },
              { slug: "year-10-surface-area-volume", text: "Surface area and volume of composite objects in practical problems." },
              { slug: "year-10a-pyramids-cones-spheres", text: "Surface area of spheres, hemispheres, cones and pyramids, and the solids made from them." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
