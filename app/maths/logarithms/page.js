import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import LogarithmCalc from "@/components/maths/LogarithmCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: logarithms. Built by the daily page task
// (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/logarithms";
const TITLE = "Logarithms Explained: Log Form, Index Form and the Log Laws, with a Calculator | Tuterly";
const DESCRIPTION =
  "What a logarithm is, changing between log and index form, evaluating logs, the log laws and solving 2ˣ = 20. Worked examples, practice and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is a logarithm in simple terms?", a: "A logarithm is a power. log₂ 8 asks: what power of 2 gives 8? The answer is 3, because 2³ = 8, so log₂ 8 = 3. In general, log_b x = y means exactly the same thing as bʸ = x. The small number b is the base, x is the number you're taking the log of, and y is the answer." },
  { q: "How do you change from index form to log form?", a: "Keep the base as the base, and swap the other two around the equals sign. The power becomes the answer to the log. So 5³ = 125 becomes log₅ 125 = 3, and 10⁻² = 0.01 becomes log₁₀ 0.01 = −2. Going back, log₃ x = 4 becomes x = 3⁴ = 81." },
  { q: "What are the three log laws?", a: "The product law: log_b(mn) = log_b m + log_b n. The quotient law: log_b(m ÷ n) = log_b m − log_b n. The power law: log_b(mⁿ) = n log_b m. They come straight from the index laws, and they only work when every log has the same base. There is no law for log_b(m + n)." },
  { q: "What does log mean with no base written?", a: "On a calculator and in most school questions, log on its own means log base 10, so log 1000 = 3. Your calculator's ln key is a different log, the natural logarithm, which uses the base e ≈ 2.718. You meet ln in senior maths. For Years 10 and 10A, log with no base is base 10." },
  { q: "Why can't you take the log of 0 or a negative number?", a: "Because no power of a positive base gives 0 or a negative number. 2ˣ is always positive: 2³ = 8, 2⁰ = 1 and 2⁻³ = ⅛, and it gets closer to 0 but never reaches it. So log₂ 0 and log₂(−4) have no answer, and your calculator gives an error. The base also has to be positive and not 1." },
  { q: "How do you work out a log on a calculator?", a: "For base 10, press log. For any other base, use the change of base rule: log_b x = log x ÷ log b. So log₂ 10 = log 10 ÷ log 2 ≈ 1 ÷ 0.30103 ≈ 3.3219. Many scientific calculators also have a key that lets you type the base directly." },
  { q: "What year level learns logarithms?", a: "In the Victorian Curriculum 2.0, Year 10 students interpret and use logarithmic scales such as pH and decibels (VC2M10M02). Year 10A goes further: the definition of a logarithm and the log laws (VC2M10AN03), and using logs to solve exponential equations (VC2M10AA04). Logarithms then carry on into VCE Mathematical Methods. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Evaluate $\log_2 64$.`, a: R`$2^6 = 64$, so $\log_2 64 = 6$` },
  { q: R`Evaluate $\log_{10} 100\,000$.`, a: R`$10^5 = 100\,000$, so the answer is $5$` },
  { q: R`Evaluate $\log_7 1$.`, a: R`$7^0 = 1$, so $\log_7 1 = 0$` },
  { q: R`Evaluate $\log_3 \tfrac{1}{27}$.`, a: R`$3^{-3} = \tfrac{1}{27}$, so the answer is $-3$` },
  { q: R`Evaluate $\log_{25} 5$.`, a: R`$25^{\frac{1}{2}} = \sqrt{25} = 5$, so the answer is $\tfrac{1}{2}$` },
  { q: R`Write $4^3 = 64$ in logarithmic form.`, a: R`$\log_4 64 = 3$` },
  { q: R`Find $x$ if $\log_6 x = 2$.`, a: R`$x = 6^2 = 36$` },
  { q: R`Find $b$ if $\log_b 81 = 4$.`, a: R`$b^4 = 81$, so $b = \sqrt[4]{81} = 3$` },
  { q: R`Simplify $\log_6 4 + \log_6 9$.`, a: R`$\log_6 (4 \times 9) = \log_6 36 = 2$` },
  { q: R`Simplify $\log_3 54 - \log_3 2$.`, a: R`$\log_3 (54 \div 2) = \log_3 27 = 3$` },
  { q: R`Simplify $2\log_{10} 5 + \log_{10} 4$.`, a: R`$\log_{10} 25 + \log_{10} 4 = \log_{10} 100 = 2$` },
  { q: R`(Year 10A) Solve $5^x = 40$, correct to $2$ decimal places.`, a: R`$x = \dfrac{\log 40}{\log 5} \approx \dfrac{1.6021}{0.6990} \approx 2.29$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Logarithms", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="Logarithms: what they are and how to use the log laws"
      lead="A logarithm answers one question: what power do I need? That's all a log is, a power written a different way, which is why every log question can be turned back into an index question you already know how to do. Below: the definition, switching between log form and index form, the values worth knowing by heart, the three log laws, the change of base rule, solving equations like 2ˣ = 20, and a calculator that shows each step."
      quickAnswer="A logarithm is a power. log_b x = y means bʸ = x, so log₂ 8 = 3 because 2³ = 8. The log laws are log_b(mn) = log_b m + log_b n, log_b(m ÷ n) = log_b m − log_b n and log_b(mⁿ) = n log_b m. For a base your calculator doesn't have, use log_b x = log x ÷ log b."
      toc={[
        ["definition", "What a logarithm is"],
        ["forms", "Log form and index form"],
        ["values", "Values to know"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["laws", "The log laws"],
        ["change", "Change of base"],
        ["equations", "Solving 2ˣ = 20"],
        ["scales", "Logarithmic scales"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a log question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_logarithms"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Logarithms: common questions"
      links={[
        { href: "/worksheets/year-10a-logarithms", label: "Year 10A logarithms worksheets" },
        { href: "/worksheets/year-10a-exponential-log-equations", label: "Year 10A exponential and log equations worksheets" },
        { href: "/worksheets/year-10-logarithmic-scales", label: "Year 10 logarithmic scales worksheets" },
        { href: "/maths-tests/year-10/indices-exponentials-and-logarithms", label: "Year 10 and 10A indices, exponentials and logarithms practice test" },
        { href: "/maths/index-laws", label: "Index laws" },
        { href: "/maths/compound-interest", label: "Compound interest" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Logs still feel backwards?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="definition" className="tb-section" aria-labelledby="h-definition">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-definition" className="tb-h2 pg-h2">What a logarithm is</h2>
          <p className="pg-intro">You already know that 2³ = 8. A logarithm asks the same question backwards: starting from 2 and 8, what is the power?</p>
          <div className="mx-formula"><MathMd md={R`$$\log_b x = y \quad \text{means} \quad b^{y} = x$$`} /></div>
          <MathMd md={R`- $b$ is the **base**. It must be positive and not equal to $1$.
- $x$ is the number you are taking the log of. It must be **greater than $0$**.
- $y$ is the **logarithm**: the power you raise $b$ to in order to get $x$.

Read $\log_2 8$ as "log base $2$ of $8$". Since $2^3 = 8$, $\log_2 8 = 3$. When a log has no base written, like $\log 1000$, the base is $10$, so $\log 1000 = 3$.`} />
        </div>
      </section>

      <section id="forms" className="tb-section" aria-labelledby="h-forms">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-forms" className="tb-h2 pg-h2">Changing between log form and index form</h2>
          <MathMd md={R`The base stays the base. The power in index form becomes the answer in log form.

| Index form | Log form |
|---|---|
| $2^5 = 32$ | $\log_2 32 = 5$ |
| $10^3 = 1000$ | $\log_{10} 1000 = 3$ |
| $5^0 = 1$ | $\log_5 1 = 0$ |
| $3^{-2} = \tfrac{1}{9}$ | $\log_3 \tfrac{1}{9} = -2$ |
| $49^{\frac{1}{2}} = 7$ | $\log_{49} 7 = \tfrac{1}{2}$ |

A quick way to remember it: in $\log_b x = y$, the base $b$ sits at the bottom, and the answer $y$ is the power that goes on $b$.`} />
        </div>
      </section>

      <section id="values" className="tb-section" aria-labelledby="h-values">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-values" className="tb-h2 pg-h2">Values worth knowing</h2>
          <MathMd md={R`These four come straight from the definition and save a lot of working.

- $\log_b 1 = 0$, because $b^0 = 1$. So $\log_9 1 = 0$.
- $\log_b b = 1$, because $b^1 = b$. So $\log_4 4 = 1$.
- $\log_b b^{n} = n$. So $\log_5 5^{7} = 7$.
- $b^{\log_b x} = x$. So $3^{\log_3 10} = 10$.

And two that have **no answer**: $\log_b 0$ and the log of any negative number, because a positive base raised to any power is always positive.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: evaluating logs without a calculator</p>
            <MathMd md={R`Evaluate (a) $\log_3 81$ (b) $\log_{10} 0.01$ (c) $\log_4 2$ (d) $\log_2 \tfrac{1}{16}$.

For each one, ask what power of the base gives the number.

(a) $3^4 = 81$, so $\log_3 81 = 4$

(b) $0.01 = \tfrac{1}{100} = 10^{-2}$, so $\log_{10} 0.01 = -2$

(c) $4^{\frac{1}{2}} = \sqrt{4} = 2$, so $\log_4 2 = \tfrac{1}{2}$

(d) $\tfrac{1}{16} = 2^{-4}$, so $\log_2 \tfrac{1}{16} = -4$

A number between $0$ and $1$ always has a negative log (when the base is bigger than $1$).`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: finding the number or the base</p>
            <MathMd md={R`(a) Find $x$ if $\log_5 x = 3$. (b) Find $b$ if $\log_b 64 = 2$.

(a) Change to index form:
$$x = 5^3 = 125$$

(b) Change to index form:
$$b^2 = 64$$
$$b = 8$$

The base can't be negative, so $b = -8$ is not an answer, even though $(-8)^2 = 64$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: a population that triples</p>
            <MathMd md={R`A colony of $500$ bacteria triples every hour, so after $t$ hours there are $500 \times 3^{t}$ bacteria. After how many hours are there $40\,500$?

$$500 \times 3^{t} = 40\,500$$

Divide both sides by $500$:
$$3^{t} = 81$$

Change to log form:
$$t = \log_3 81 = 4$$

After $4$ hours. Check: $500 \times 3^4 = 500 \times 81 = 40\,500$ ✓`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Logarithm calculator (with working)</h2>
          <p className="pg-intro">Evaluate a log, find the number from the base and the log, or find the base. The calculator gives an exact answer such as 2/3 when there is one, and shows the index form every time.</p>
          <LogarithmCalc placement="concept_logarithms_calc" />
        </div>
      </section>

      <section id="laws" className="tb-section" aria-labelledby="h-laws">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-laws" className="tb-h2 pg-h2">The log laws</h2>
          <p className="mx-example__k">Product law</p>
          <div className="mx-formula"><MathMd md={R`$$\log_b (mn) = \log_b m + \log_b n$$`} /></div>
          <p className="mx-example__k">Quotient law</p>
          <div className="mx-formula"><MathMd md={R`$$\log_b \left(\frac{m}{n}\right) = \log_b m - \log_b n$$`} /></div>
          <p className="mx-example__k">Power law</p>
          <div className="mx-formula"><MathMd md={R`$$\log_b (m^{n}) = n\log_b m$$`} /></div>
          <MathMd md={R`They are the index laws in disguise. When you multiply powers of the same base you **add** the indices ($2^3 \times 2^4 = 2^7$), and a log is an index, so multiplying inside a log means adding logs. All the logs must have the **same base** before you combine them.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: combining into one log</p>
            <MathMd md={R`Simplify $\log_2 12 + \log_2 4 - \log_2 6$.

Product law for the first two:
$$\log_2 (12 \times 4) - \log_2 6 = \log_2 48 - \log_2 6$$

Quotient law:
$$\log_2 \left(\frac{48}{6}\right) = \log_2 8 = 3$$

None of the three logs is a whole number on its own, but together they are exactly $3$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: using the power law first</p>
            <MathMd md={R`Simplify $\log_{10} 25 + 2\log_{10} 2$.

Power law: $2\log_{10} 2 = \log_{10} 2^2 = \log_{10} 4$

$$\log_{10} 25 + \log_{10} 4 = \log_{10} (25 \times 4) = \log_{10} 100 = 2$$

Move the number in front up into a power **before** using the product law.`} />
          </div>
        </div>
      </section>

      <section id="change" className="tb-section" aria-labelledby="h-change">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-change" className="tb-h2 pg-h2">The change of base rule</h2>
          <div className="mx-formula"><MathMd md={R`$$\log_b x = \frac{\log x}{\log b}$$`} /></div>
          <MathMd md={R`Most logs aren't whole numbers, and a calculator's log key only does base $10$. Divide the base-$10$ log of the number by the base-$10$ log of the base.

$$\log_2 10 = \frac{\log 10}{\log 2} \approx \frac{1}{0.30103} \approx 3.3219$$

This makes sense: $2^3 = 8$ and $2^4 = 16$, so the power that gives $10$ must be between $3$ and $4$.`} />
        </div>
      </section>

      <section id="equations" className="tb-section" aria-labelledby="h-equations">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-equations" className="tb-h2 pg-h2">Solving exponential equations with logs (Year 10A)</h2>
          <MathMd md={R`When the unknown is in the power and the numbers aren't neat powers of each other, take logs. The power law brings the unknown down to where you can solve for it.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: solve 2ˣ = 20</p>
            <MathMd md={R`Write it in log form:
$$x = \log_2 20$$

Change of base:
$$x = \frac{\log 20}{\log 2} \approx \frac{1.30103}{0.30103} \approx 4.32$$

Check: $2^{4.32} \approx 19.97$, close to $20$ ✓ and between $2^4 = 16$ and $2^5 = 32$, as it should be.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: when does an investment double?</p>
            <MathMd md={R`Money invested at $5\%$ p.a., compounding yearly, is multiplied by $1.05$ each year. After how many whole years has it doubled?

$$1.05^{n} = 2$$
$$n = \log_{1.05} 2 = \frac{\log 2}{\log 1.05} \approx 14.21$$

After $14$ years it hasn't quite doubled ($1.05^{14} \approx 1.98$), so it takes **$15$ whole years** ($1.05^{15} \approx 2.08$).`} />
          </div>
        </div>
      </section>

      <section id="scales" className="tb-section" aria-labelledby="h-scales">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-scales" className="tb-h2 pg-h2">Logarithmic scales (Year 10)</h2>
          <MathMd md={R`Some quantities range over huge amounts, so they are measured on a scale that counts powers of $10$ instead. On a base-$10$ log scale, going up by $1$ means multiplying by $10$, and going up by $2$ means multiplying by $100$.

- **pH:** a solution with pH $3$ has $10^{5-3} = 100$ times the concentration of hydrogen ions of a solution with pH $5$.
- **Decibels:** every $10$ dB is a tenfold increase in sound intensity, so a $70$ dB sound has $10^{2} = 100$ times the intensity of a $50$ dB sound.

The [Year 10 logarithmic scales worksheets](/worksheets/year-10-logarithmic-scales) practise reading and comparing values on these scales.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Swapping the numbers when converting.** $\log_2 8 = 3$ means $2^3 = 8$, not $3^2 = 8$ or $2^8 = 3$. The base stays the base, and the log is the power.
- **Splitting a log of a sum.** $\log (m + n)$ is **not** $\log m + \log n$. The product law is about $\log (mn)$. For example, $\log 10 + \log 10 = 2$, but $\log 20 \approx 1.30$.
- **Dividing logs instead of using the quotient law.** $\dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$, but $\log_2 \left(\dfrac{8}{4}\right) = \log_2 2 = 1$. They aren't the same thing.
- **Mixing up $n\log m$ and $(\log m)^n$.** The power law moves a power **inside** the log to the front: $\log_2 8^2 = 2 \times 3 = 6$. That's different from $(\log_2 8)^2 = 9$.
- **Combining logs with different bases.** $\log_2 8 + \log_3 9$ can't be written as one log. Work each one out: $3 + 2 = 5$.
- **Taking the log of $0$ or a negative.** There's no power of a positive base that gives these, so check your working if one appears.
- **Using the wrong calculator key.** log is base $10$ and ln is base $e$. For any other base, use the change of base rule.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. For the first five, turn the log into a power question: what power of the base gives the number?</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost track of which number is the power? Snap that log question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Indices and logarithms by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-exponent-laws", text: "The index laws with positive whole number powers and the zero power, the base for every log law." },
              { slug: "year-10-exponential-equations", text: "Solving exponential equations by writing both sides with the same base." },
              { slug: "year-10-logarithmic-scales", text: "Reading and comparing values on logarithmic scales such as pH and decibels." },
              { slug: "year-10a-logarithms", text: "The definition of a logarithm, log and index form, and the product, quotient and power laws." },
              { slug: "year-10a-exponential-log-equations", text: "Solving exponential equations with logs and the inverse link between aˣ and logₐx." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
