import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import ConeSurfaceCalc from "@/components/maths/ConeSurfaceCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: surface area of a cone. Built by the daily
// page task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/surface-area-of-a-cone";
const TITLE = "Surface Area of a Cone: πr² + πrl, Slant Height and Calculator | Tuterly";
const DESCRIPTION =
  "How to find the surface area of a cone with S = πr² + πrl: the slant height from Pythagoras, open cones, the net of a cone and working back. Free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the formula for the surface area of a cone?", a: "The total surface area is S = πr² + πrl, where r is the radius of the circular base and l is the slant height (the sloping side from the tip to the edge of the base). πr² is the base and πrl is the curved surface. A cone with radius 3 cm and slant height 10 cm has S = 9π + 30π = 39π ≈ 122.52 cm²." },
  { q: "How do you find the slant height of a cone?", a: "The radius, the perpendicular height and the slant height make a right-angled triangle inside the cone, with the slant height as the hypotenuse. So l = √(r² + h²). A cone with radius 6 cm and height 8 cm has l = √(36 + 64) = √100 = 10 cm." },
  { q: "What is the curved surface area of a cone?", a: "The curved surface area (sometimes called the lateral surface area) is πrl. It's the sloping part only, without the circular base. Use it for open cones like ice-cream cones, party hats and funnels. A party hat with radius 8 cm and slant height 20 cm uses 160π ≈ 502.65 cm² of card." },
  { q: "Why is the curved surface of a cone πrl?", a: "Cut the curved surface along a slant line and flatten it. You get a sector of a circle with radius l, and its curved edge is as long as the circumference of the base, 2πr. A full circle of radius l has area πl² and edge 2πl, so the sector is the fraction 2πr ÷ 2πl = r ÷ l of it. That gives (r ÷ l) × πl² = πrl." },
  { q: "How do you find the slant height from the surface area?", a: "Rearrange S = πr² + πrl to l = (S − πr²) ÷ (πr). Take the base area away from the total first, then divide by πr. A cone with total surface area 200π cm² and radius 8 cm has l = (200π − 64π) ÷ 8π = 136 ÷ 8 = 17 cm." },
  { q: "Should I use the height or the slant height?", a: "Surface area always uses the slant height l, because it measures the sloping surface. Volume uses the perpendicular height h. If a question gives you h, find l with Pythagoras before you use πrl. Mixing them up is the most common way to lose marks on cone questions." },
  { q: "What year level learns the surface area of a cone?", a: "In the Victorian Curriculum 2.0, the surface area of cones is part of the Year 10A measurement content, alongside pyramids and spheres. Year 9 and Year 10 cover the surface area of prisms and cylinders, and Pythagoras' theorem from Years 8 and 9 is needed for the slant height. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the total surface area of a cone with radius $4$ cm and slant height $9$ cm.`, a: R`$S = \pi \times 4^2 + \pi \times 4 \times 9 = 16\pi + 36\pi = 52\pi \approx 163.36$ cm²` },
  { q: R`Find the total surface area of a cone with diameter $10$ m and slant height $13$ m.`, a: R`$r = 5$, so $S = 25\pi + 65\pi = 90\pi \approx 282.74$ m²` },
  { q: R`A cone has radius $9$ cm and perpendicular height $12$ cm. Find its total surface area.`, a: R`$l = \sqrt{9^2 + 12^2} = \sqrt{225} = 15$ cm, so $S = 81\pi + 135\pi = 216\pi \approx 678.58$ cm²` },
  { q: R`An open paper cup is a cone with radius $3.5$ cm and slant height $12$ cm. How much paper is used, ignoring any overlap?`, a: R`Curved surface only: $A = \pi \times 3.5 \times 12 = 42\pi \approx 131.95$ cm²` },
  { q: R`Find the total surface area of a cone with radius $2.5$ m and slant height $6$ m.`, a: R`$S = 6.25\pi + 15\pi = 21.25\pi \approx 66.76$ m²` },
  { q: R`A cone has radius $7$ cm and height $10$ cm. Find its total surface area to 2 decimal places.`, a: R`$l = \sqrt{49 + 100} = \sqrt{149} \approx 12.2066$ cm, so $S = 49\pi + \pi \times 7 \times \sqrt{149} \approx 422.37$ cm² (keep the full value of $\sqrt{149}$ until the end)` },
  { q: R`A cone has a total surface area of $90\pi$ cm² and a radius of $5$ cm. Find its slant height and its perpendicular height.`, a: R`$l = \dfrac{90\pi - 25\pi}{5\pi} = \dfrac{65}{5} = 13$ cm, then $h = \sqrt{13^2 - 5^2} = 12$ cm` },
  { q: R`A cone has radius $4$ cm and slant height $10$ cm. Its curved surface is cut open and laid flat. What is the angle of the sector?`, a: R`$\theta = \dfrac{r}{l} \times 360° = \dfrac{4}{10} \times 360° = 144°$` },
  { q: R`A waffle cone has a diameter of $5$ cm across the top and a slant height of $13$ cm. Find the area of waffle needed, to 2 decimal places.`, a: R`$r = 2.5$, open cone: $A = \pi \times 2.5 \times 13 = 32.5\pi \approx 102.10$ cm²` },
  { q: R`A solid cone has a total surface area of $400$ cm² and a radius of $6$ cm. Find its slant height to 2 decimal places.`, a: R`$l = \dfrac{400 - 36\pi}{6\pi} \approx \dfrac{286.90}{18.85} \approx 15.22$ cm` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Surface area of a cone", path: PATH }]}
      eyebrow="Maths explained · Year 10A"
      h1="How to find the surface area of a cone"
      lead="A solid cone has two surfaces: a flat circle on the bottom and a curved surface that wraps up to a point. Add the two and you have the total surface area. The catch is that the curved part needs the slant height, which questions often hide behind the ordinary height. Below: the formula, where πrl comes from, how to get the slant height, open cones, working backwards, and a calculator that shows each step."
      quickAnswer="Total surface area of a cone = πr² + πrl, where r is the radius and l is the slant height. πr² is the circular base and πrl is the curved surface. If you're given the height h instead, find l = √(r² + h²) first. For r = 3 cm and l = 10 cm: S = 9π + 30π = 39π ≈ 122.52 cm²."
      toc={[
        ["formula", "The formula"],
        ["net", "Where πrl comes from"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["open", "Open cones"],
        ["reverse", "Finding the slant height"],
        ["composite", "Cones on other solids"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a cone question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_surface_area_of_a_cone"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Surface area of a cone: common questions"
      links={[
        { href: "/worksheets/year-10a-pyramids-cones-spheres", label: "Year 10A pyramids, cones and spheres worksheets" },
        { href: "/maths/volume-of-a-cone", label: "Volume of a cone" },
        { href: "/maths/surface-area-of-a-cylinder", label: "Surface area of a cylinder" },
        { href: "/maths/pythagoras-theorem", label: "Pythagoras' theorem" },
        { href: "/year-10-maths-test", label: "Year 10 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a cone?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="formula" className="tb-section" aria-labelledby="h-formula">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-formula" className="tb-h2 pg-h2">The surface area of a cone formula</h2>
          <div className="mx-formula"><MathMd md={R`$$S = \pi r^2 + \pi r l$$`} /></div>
          <MathMd md={R`- $\pi r^2$ is the **circular base**.
- $\pi r l$ is the **curved surface** (also called the lateral surface).
- $r$ is the **radius** of the base. If you're given the diameter, halve it.
- $l$ is the **slant height**: the length of the sloping side, from the tip (apex) down to the edge of the base. It is not the same as the perpendicular height $h$.
- Surface area is in **square units**: mm², cm² or m².

If you only know the height, get the slant height with Pythagoras. The radius, the height and the slant height form a right-angled triangle inside the cone, and the slant height is the hypotenuse:

$$l = \sqrt{r^2 + h^2}$$`} />
        </div>
      </section>

      <section id="net" className="tb-section" aria-labelledby="h-net">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-net" className="tb-h2 pg-h2">Where πrl comes from: the net of a cone</h2>
          <MathMd md={R`Snip a paper cone along one slant line and flatten it. The curved surface opens out into a **sector** of a circle (a pizza-slice shape). The radius of that sector is the slant height $l$, and its curved edge used to wrap around the base, so its length is the circumference of the base, $2\pi r$.

A whole circle of radius $l$ has area $\pi l^2$ and an edge of length $2\pi l$. The sector only has an edge of $2\pi r$, so it is the fraction $\frac{2\pi r}{2\pi l} = \frac{r}{l}$ of that circle:

$$\text{curved surface} = \frac{r}{l} \times \pi l^2 = \pi r l$$

The same fraction gives the angle of the sector, which is handy when you have to draw the net:

$$\theta = \frac{r}{l} \times 360°$$

For a cone with $r = 5$ cm and $l = 12$ cm, the net's sector has angle $\frac{5}{12} \times 360° = 150°$.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: radius and slant height</p>
            <MathMd md={R`A solid cone has radius $3$ cm and slant height $10$ cm. Find its total surface area.

Base:
$$\pi r^2 = \pi \times 3^2 = 9\pi$$

Curved surface:
$$\pi r l = \pi \times 3 \times 10 = 30\pi$$

Total:
$$S = 9\pi + 30\pi = 39\pi \approx 122.52 \text{ cm}^2$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: given the height, not the slant height</p>
            <MathMd md={R`A cone has radius $6$ cm and perpendicular height $8$ cm. Find its total surface area.

The formula needs $l$, so use Pythagoras first:
$$l = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10 \text{ cm}$$

Now the surface area:
$$S = \pi \times 6^2 + \pi \times 6 \times 10 = 36\pi + 60\pi = 96\pi \approx 301.59 \text{ cm}^2$$

Using $8$ in place of $l$ would give $36\pi + 48\pi = 84\pi \approx 263.89$ cm², which is too small.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: a decimal radius</p>
            <MathMd md={R`A spinning top is a solid cone with radius $1.5$ cm and slant height $4$ cm. Find its total surface area to 2 decimal places.

$$\pi r^2 = \pi \times 1.5^2 = 2.25\pi$$
$$\pi r l = \pi \times 1.5 \times 4 = 6\pi$$
$$S = 2.25\pi + 6\pi = 8.25\pi \approx 25.92 \text{ cm}^2$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Surface area of a cone calculator (with working)</h2>
          <p className="pg-intro">Start from the radius or diameter and the slant height, from the radius and the height, or just the curved surface of an open cone. You can also work back to the slant height from the total surface area.</p>
          <ConeSurfaceCalc placement="concept_surface_area_of_a_cone_calc" />
        </div>
      </section>

      <section id="open" className="tb-section" aria-labelledby="h-open">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-open" className="tb-h2 pg-h2">Open cones: curved surface only</h2>
          <MathMd md={R`Ice-cream cones, party hats, funnels and traffic-cone sleeves have no circular base. Read the question carefully: if the cone is open, leave out $\pi r^2$ and use

$$A = \pi r l$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A party hat is an open cone with a diameter of $16$ cm and a slant height of $20$ cm. How much card is needed, ignoring the overlap for gluing?

Radius: $r = 16 \div 2 = 8$ cm

$$A = \pi \times 8 \times 20 = 160\pi \approx 502.65 \text{ cm}^2$$

Its net is a sector with angle $\frac{8}{20} \times 360° = 144°$ cut from a circle of radius $20$ cm.`} />
          </div>
        </div>
      </section>

      <section id="reverse" className="tb-section" aria-labelledby="h-reverse">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-reverse" className="tb-h2 pg-h2">Finding the slant height from the surface area</h2>
          <MathMd md={R`Take the base away from the total, then divide by $\pi r$:

$$l = \frac{S - \pi r^2}{\pi r}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A solid cone has a total surface area of $200\pi$ cm² and a radius of $8$ cm. Find its slant height, then its perpendicular height.

Base: $\pi \times 8^2 = 64\pi$

Curved surface: $200\pi - 64\pi = 136\pi$

$$l = \frac{136\pi}{8\pi} = 17 \text{ cm}$$

Height, by Pythagoras:
$$h = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15 \text{ cm}$$

Check: $64\pi + \pi \times 8 \times 17 = 64\pi + 136\pi = 200\pi$ ✓`} />
          </div>
        </div>
      </section>

      <section id="composite" className="tb-section" aria-labelledby="h-composite">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-composite" className="tb-h2 pg-h2">Cones on top of other solids</h2>
          <MathMd md={R`When a cone sits on a cylinder (a grain silo, a pencil tip, a rocket), the cone's base is hidden where the two join, so don't count it. Only count surfaces you could touch from outside.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A grain silo is a cylinder with radius $3$ m and height $10$ m, with a cone-shaped roof that has a slant height of $5$ m. The walls and roof are to be painted, but not the floor. Find the area to be painted.

Cylinder walls (curved surface):
$$2\pi r h = 2\pi \times 3 \times 10 = 60\pi$$

Cone roof (curved surface only, its base is joined to the cylinder):
$$\pi r l = \pi \times 3 \times 5 = 15\pi$$

Total to paint:
$$60\pi + 15\pi = 75\pi \approx 235.62 \text{ m}^2$$`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using the height instead of the slant height.** $\pi r l$ needs the sloping length. If you're given $h$, work out $l = \sqrt{r^2 + h^2}$ first.
- **Subtracting in Pythagoras.** To find the slant height you **add**: $l^2 = r^2 + h^2$. You only subtract when finding $h$ from $l$.
- **Leaving out the base.** A solid cone needs $\pi r^2 + \pi r l$. Only drop $\pi r^2$ when the cone is open.
- **Including a hidden base.** When a cone is joined to a cylinder or hemisphere, the circle where they meet isn't on the outside.
- **Using the diameter as the radius.** Halve the diameter before you substitute.
- **Rounding the slant height too early.** Keep the full value of $\sqrt{r^2 + h^2}$ in your calculator and round only the final answer.
- **Cubic units.** Surface area is an area, so the answer is in cm² or m², not cm³.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. Give answers in terms of π where you can, and to 2 decimal places otherwise.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Dropped marks on a surface area question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Cones by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-pythagoras", text: "Pythagoras' theorem, the skill you need to get a cone's slant height from its height." },
              { slug: "year-9-surface-area-volume", text: "Surface area of prisms and cylinders, and nets of solids." },
              { slug: "year-10-surface-area-volume", text: "Surface area and volume of composite solids made from prisms and cylinders." },
              { slug: "year-10a-pyramids-cones-spheres", text: "Surface area and volume of cones, pyramids and spheres, slant heights and composite solids." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
