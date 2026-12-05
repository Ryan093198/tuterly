import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import SphereVolumeCalc from "@/components/maths/SphereVolumeCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: volume of a sphere and a hemisphere. Built
// by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator case was recomputed by script before publishing.

const PATH = "/maths/volume-of-a-sphere";
const TITLE = "How to Find the Volume of a Sphere and Hemisphere: Formula and Calculator (Year 10A) | Tuterly";
const DESCRIPTION =
  "How to find the volume of a sphere with V = ⁴⁄₃πr³: from the radius or diameter, for a hemisphere, in mL and litres, and back to the radius. Worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the volume of a sphere?", a: "V = ⁴⁄₃πr³, where r is the radius: the distance from the centre to the surface. Cube the radius, multiply by π, then multiply by 4 and divide by 3. A sphere of radius 6 cm has volume ⁴⁄₃ × π × 216 = 288π ≈ 904.78 cm³." },
  { q: "How do I find the volume of a hemisphere?", a: "A hemisphere is half a sphere, so halve the sphere formula: V = ⅔πr³. A bowl shaped like a hemisphere with radius 9 cm holds ⅔ × π × 729 = 486π ≈ 1526.81 cm³, which is about 1.53 L." },
  { q: "How do I find the volume of a sphere from the diameter?", a: "Halve the diameter to get the radius, then use V = ⁴⁄₃πr³. A ball 24 cm across has radius 12 cm, so V = ⁴⁄₃ × π × 1728 = 2304π ≈ 7238.23 cm³. Cubing the diameter instead makes the answer 8 times too big." },
  { q: "How do I find the radius of a sphere from its volume?", a: "Rearrange to r³ = 3V ÷ (4π), then take the cube root. For a sphere with volume 1000 cm³, r³ = 3000 ÷ (4π) ≈ 238.73, so r ≈ 6.20 cm. Use the cube root button, not the square root." },
  { q: "What happens to the volume if the radius doubles?", a: "Volume depends on r³, so doubling the radius multiplies the volume by 2³ = 8. Tripling the radius multiplies it by 27. Halving the radius gives one eighth of the volume." },
  { q: "What year level learns the volume of a sphere?", a: "In the Victorian Curriculum 2.0, spheres are part of the Year 10A measurement content (VC2M10AM01), alongside pyramids and cones. Earlier years build the prism and cylinder volume formulas." },
];

const PRACTICE = [
  { q: R`Find the volume of a sphere with radius $3$ cm.`, a: R`$V = \dfrac{4}{3} \times \pi \times 3^3 = \dfrac{4}{3} \times 27\pi = 36\pi \approx 113.10$ cm³` },
  { q: R`Find the volume of a sphere with diameter $10$ m.`, a: R`$r = 5$, so $V = \dfrac{4}{3} \times \pi \times 125 = \dfrac{500\pi}{3} \approx 523.60$ m³` },
  { q: R`Find the volume of a sphere with radius $1.5$ cm.`, a: R`$1.5^3 = 3.375$, so $V = \dfrac{4}{3} \times 3.375\pi = 4.5\pi \approx 14.14$ cm³` },
  { q: R`Find the volume of a hemisphere with radius $6$ cm.`, a: R`$V = \dfrac{2}{3} \times \pi \times 216 = 144\pi \approx 452.39$ cm³` },
  { q: R`A tennis ball has a diameter of $6.7$ cm. Find its volume to 2 decimal places.`, a: R`$r = 3.35$, $r^3 = 37.595375$, so $V = \dfrac{4}{3} \times \pi \times 37.595375 \approx 157.48$ cm³` },
  { q: R`A sphere has volume $288\pi$ cm³. Find its radius.`, a: R`$\dfrac{4}{3}\pi r^3 = 288\pi$, so $r^3 = 288 \times \dfrac{3}{4} = 216$ and $r = \sqrt[3]{216} = 6$ cm` },
  { q: R`A sphere has volume $500$ cm³. Find its radius to 2 decimal places.`, a: R`$r^3 = \dfrac{3 \times 500}{4\pi} = \dfrac{375}{\pi} \approx 119.37$, so $r \approx 4.92$ cm` },
  { q: R`A ball fits exactly inside a cube-shaped box with edges of $10$ cm. What percentage of the box does the ball fill?`, a: R`The ball's radius is $5$ cm, so $V = \dfrac{500\pi}{3} \approx 523.60$ cm³. The box is $1000$ cm³, so the ball fills about $52.36\%$ of it.` },
  { q: R`The radius of one sphere is $3$ times the radius of another. How many times bigger is its volume?`, a: R`$3^3 = 27$ times` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Volume of a sphere", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="How to find the volume of a sphere"
      lead="Balls, marbles, ball bearings, domes and bowls: a sphere only needs one measurement, its radius, and the formula does the rest. Below: how to use V = ⁴⁄₃πr³ with a radius or a diameter, how to halve it for a hemisphere, how to turn the answer into millilitres or litres, how to work back to the radius, and a calculator that shows every line of working."
      quickAnswer="Volume of a sphere = ⁴⁄₃πr³. Cube the radius, multiply by π, multiply by 4 and divide by 3. For a hemisphere (half a sphere), use ⅔πr³. If you're given the diameter, halve it first. Volume is in cubic units, and 1 cm³ = 1 mL."
      toc={[
        ["formula", "The formula"],
        ["radius", "From the radius"],
        ["diameter", "From the diameter"],
        ["hemisphere", "Volume of a hemisphere"],
        ["calculator", "Calculator"],
        ["reverse", "Finding the radius"],
        ["scaling", "When the radius changes"],
        ["composite", "Spheres in composite solids"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a sphere question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_volume_of_a_sphere"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Volume of a sphere: common questions"
      links={[
        { href: "/maths/volume-of-a-cone", label: "Volume of a cone" },
        { href: "/maths/volume-of-a-cylinder", label: "Volume of a cylinder" },
        { href: "/worksheets/year-10a-pyramids-cones-spheres", label: "Year 10A pyramids, cones and spheres worksheets" },
        { href: "/maths-tests/year-10/measurement-and-surds", label: "Year 10 and 10A measurement practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a sphere or hemisphere?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The volume of a sphere formula</h2>
          <div className="mx-formula"><MathMd md={R`$$V = \frac{4}{3}\pi r^3$$`} /></div>
          <MathMd md={R`- $r$ is the **radius**: the distance from the centre of the sphere to any point on its surface.
- The radius is **cubed** ($r \times r \times r$), because volume is three-dimensional. Compare the area of a circle, $\pi r^2$, which is only squared.
- Volume is in **cubic units**: mm³, cm³ or m³.

A neat way to remember the $\frac{4}{3}$: a sphere fits snugly inside a cylinder with the same radius and a height of $2r$. That cylinder has volume $\pi r^2 \times 2r = 2\pi r^3$, and the sphere fills exactly **two thirds** of it:

$$\frac{2}{3} \times 2\pi r^3 = \frac{4}{3}\pi r^3$$`} />
        </div>
      </section>

      <section id="radius" className="tb-section" aria-labelledby="h-radius">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-radius" className="tb-h2 pg-h2">Volume from the radius</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Find the volume of a sphere with radius $6$ cm. Give the exact answer and the answer to 2 decimal places.

$$V = \frac{4}{3}\pi r^3$$
$$V = \frac{4}{3} \times \pi \times 6^3$$
$$V = \frac{4}{3} \times 216\pi$$
$$V = 288\pi \approx 904.78 \text{ cm}^3$$`} />
          </div>
          <MathMd md={R`Divide by $3$ before multiplying by $4$ when the cube divides evenly: $216 \div 3 = 72$, then $72 \times 4 = 288$. So the **exact** answer is $288\pi$ cm³. Only press the π button at the very end.`} />
        </div>
      </section>

      <section id="diameter" className="tb-section" aria-labelledby="h-diameter">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-diameter" className="tb-h2 pg-h2">Volume from the diameter</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A basketball is $24$ cm across. Find the volume of air inside it, in cm³ and in litres. (Ignore the thickness of the rubber.)

$$r = \frac{24}{2} = 12 \text{ cm}$$
$$V = \frac{4}{3} \times \pi \times 12^3$$
$$V = \frac{4}{3} \times 1728\pi = 2304\pi$$
$$V \approx 7238.23 \text{ cm}^3$$

Since $1000$ cm³ $= 1$ L, that's about $7.24$ L.`} />
          </div>
          <MathMd md={R`"Across" means the diameter. Cubing $24$ instead of $12$ gives an answer $2^3 = 8$ times too big, because every factor of the radius has been doubled.`} />
        </div>
      </section>

      <section id="hemisphere" className="tb-section" aria-labelledby="h-hemisphere">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-hemisphere" className="tb-h2 pg-h2">Volume of a hemisphere</h2>
          <MathMd md={R`A hemisphere is half a sphere, cut through the centre. Halve the formula:

$$V = \frac{1}{2} \times \frac{4}{3}\pi r^3 = \frac{2}{3}\pi r^3$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A mixing bowl is a hemisphere with an inside radius of $9$ cm. How much does it hold when full, in litres?

$$V = \frac{2}{3} \times \pi \times 9^3$$
$$V = \frac{2}{3} \times 729\pi = 486\pi$$
$$V \approx 1526.81 \text{ cm}^3$$

$1526.81$ cm³ $= 1526.81$ mL, so the bowl holds about $1.53$ L.`} />
          </div>
          <MathMd md={R`For capacity, use the **inside** radius. If a question gives the outside radius and the thickness of the bowl, subtract the thickness first.`} />
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Volume of a sphere calculator (with working)</h2>
          <p className="pg-intro">Choose a sphere from its radius or diameter, a hemisphere, or work back to the radius from a volume. You get the exact answer in terms of π where it’s tidy, a decimal to 2 places and, for mm, cm or m, the capacity.</p>
          <SphereVolumeCalc placement="concept_volume_of_a_sphere_calc" />
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding the radius from the volume</h2>
          <MathMd md={R`Multiply both sides of $V = \frac{4}{3}\pi r^3$ by $3$, divide by $4\pi$, then take the **cube root**:

$$r^3 = \frac{3V}{4\pi} \qquad\qquad r = \sqrt[3]{\frac{3V}{4\pi}}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A spherical water tank holds $1000$ cm³ (one litre). Find its radius to 2 decimal places.

$$r^3 = \frac{3 \times 1000}{4\pi} = \frac{750}{\pi}$$
$$r^3 \approx 238.73$$
$$r = \sqrt[3]{238.73\ldots} \approx 6.20 \text{ cm}$$

Check: $\frac{4}{3} \times \pi \times 6.2^3 \approx 998.3$, which is close to $1000$, so the radius is right (the small gap is rounding).`} />
          </div>
          <MathMd md={R`When the volume is given in terms of $\pi$, the $\pi$ cancels. If $V = 36\pi$, then $\frac{4}{3}r^3 = 36$, so $r^3 = 27$ and $r = 3$, with no calculator needed.`} />
        </div>
      </section>

      <section id="scaling" className="tb-section" aria-labelledby="h-scaling">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-scaling" className="tb-h2 pg-h2">What happens when the radius changes</h2>
          <MathMd md={R`Because the radius is cubed, small changes in size make big changes in volume.

| Radius multiplied by | Volume multiplied by |
|---|---|
| $2$ | $2^3 = 8$ |
| $3$ | $3^3 = 27$ |
| $\frac{1}{2}$ | $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ |`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A large marble has twice the diameter of a small one. The small marble has a volume of $4.2$ cm³. Find the volume of the large marble.

Twice the diameter means twice the radius, so the volume is multiplied by $2^3 = 8$:

$$V = 8 \times 4.2 = 33.6 \text{ cm}^3$$`} />
          </div>
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Spheres in composite solids</h2>
          <MathMd md={R`Gas tanks, capsules and domed buildings join hemispheres to cylinders or cones. Find each part, then add. Two hemispheres of the same radius make one whole sphere.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a gas storage tank</p>
            <MathMd md={R`A tank is a cylinder $10$ m long with radius $2$ m, closed at each end by a hemisphere of radius $2$ m. Find its total volume.

The two hemispheres make one sphere of radius $2$ m.

$$V_{\text{cylinder}} = \pi \times 2^2 \times 10 = 40\pi$$
$$V_{\text{sphere}} = \frac{4}{3} \times \pi \times 2^3 = \frac{32\pi}{3}$$
$$V = 40\pi + \frac{32\pi}{3} = \frac{152\pi}{3}$$
$$V \approx 159.17 \text{ m}^3$$`} />
          </div>
          <MathMd md={R`Keep each part in terms of $\pi$, add, and round once at the end. The tank holds about $159\,174$ L, since $1$ m³ $= 1000$ L.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Squaring instead of cubing.** $\pi r^2$ is the area of a circle. Volume needs $r^3$. For $r = 6$, that's $216$, not $36$.
- **Using the diameter as the radius.** Halve it first, or the answer is $8$ times too big.
- **Multiplying by $\frac{4}{3}$ the wrong way.** It's times $4$ and divide by $3$. Typing $4 \div 3$ in brackets, or multiplying by $4$ then dividing by $3$, both work. Multiplying by $3$ and dividing by $4$ doesn't.
- **Forgetting to halve for a hemisphere.** A bowl or dome is $\frac{2}{3}\pi r^3$, not $\frac{4}{3}\pi r^3$.
- **Using the square root when working backwards.** The radius was cubed, so undo it with a **cube root**.
- **Rounding too early.** Keep the exact value (like $288\pi$) until the last step, especially in composite solids.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Decimals use the π button and are rounded to 2 decimal places unless the question says otherwise.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost a mark on a sphere question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Volume of solids by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-volume", text: "Volume of right prisms as the area of the cross-section times the height, plus capacity in mL and L." },
              { slug: "year-9-surface-area-volume", text: "Volume and surface area of cylinders and composite solids made from prisms and cylinders." },
              { slug: "year-10-surface-area-volume", text: "Composite objects in practical problems, such as tanks, packaging and hollow solids." },
              { slug: "year-10a-pyramids-cones-spheres", text: "Spheres, hemispheres, cones and pyramids, including working back to a radius and composite solids." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
