import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import FdpCalc from "@/components/maths/FdpCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: fractions, decimals and percentages. Built
// by the daily page task (Nov 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example and practice answer was
// recomputed by script before publishing.

const PATH = "/maths/fractions-to-decimals";
const TITLE = "How to Convert Fractions to Decimals and Percentages (with Converter) | Tuterly";
const DESCRIPTION =
  "Convert fractions to decimals and percentages, and back again: short division, recurring decimals, mixed numbers and a free converter that shows the working.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you turn a fraction into a decimal?", a: "Divide the numerator (top) by the denominator (bottom). For 3/8, work out 3 ÷ 8 = 0.375. If the denominator is a factor of 10, 100 or 1000, you can instead make an equivalent fraction over that power of 10: 7/20 = 35/100 = 0.35." },
  { q: "How do you know if a fraction will give a recurring decimal?", a: "Simplify the fraction, then look at the prime factors of the denominator. If the only prime factors are 2 and 5 (like 8 = 2 × 2 × 2 or 40 = 2 × 2 × 2 × 5), the decimal terminates. If any other prime appears (3, 7, 11 and so on), the decimal recurs. So 7/40 terminates, but 7/30 recurs because 30 = 2 × 3 × 5." },
  { q: "How do you write a recurring decimal?", a: "Put a dot or a bar over the digits that repeat. 0.333… is written 0.3 with a dot over the 3. For 0.454545…, the block 45 repeats, so it has a bar over 45 (or a dot over the 4 and the 5). For 0.1666…, only the 6 repeats, so only the 6 gets the dot." },
  { q: "How do you convert a fraction to a percentage?", a: "Multiply the fraction by 100%. For 3/5, 3/5 × 100% = 60%. Another way is to turn the fraction into a decimal first (0.6) and then move the decimal point two places to the right (60%)." },
  { q: "How do you change a decimal into a fraction?", a: "Read the place value of the last digit. 0.45 ends in the hundredths column, so it is 45/100, which simplifies to 9/20. 0.125 ends in the thousandths column, so it is 125/1000 = 1/8. Always simplify at the end." },
  { q: "Is 0.999… really equal to 1?", a: "Yes. Using the recurring decimal method, let x = 0.999…, so 10x = 9.999…. Subtracting gives 9x = 9, so x = 1. Another way to see it: 1/3 = 0.333…, and three lots of 1/3 make 1, while three lots of 0.333… make 0.999…." },
];

const PRACTICE = [
  { q: R`Convert $\dfrac{3}{4}$ to a decimal and a percentage.`, a: R`$3 \div 4 = 0.75 = 75\%$` },
  { q: R`Convert $\dfrac{9}{25}$ to a decimal without a calculator.`, a: R`Multiply top and bottom by $4$: $\dfrac{36}{100} = 0.36$` },
  { q: R`Convert $\dfrac{5}{16}$ to a decimal.`, a: R`$5 \div 16 = 0.3125$` },
  { q: R`Write $\dfrac{4}{9}$ as a recurring decimal.`, a: R`$4 \div 9 = 0.444\ldots = 0.\overline{4}$` },
  { q: R`Write $\dfrac{8}{11}$ as a recurring decimal and as a percentage to $1$ decimal place.`, a: R`$0.727272\ldots = 0.\overline{72}$, which is about $72.7\%$` },
  { q: R`Without dividing, decide whether $\dfrac{13}{40}$ and $\dfrac{13}{42}$ terminate or recur.`, a: R`$40 = 2^3 \times 5$, so $\dfrac{13}{40}$ terminates ($0.325$). $42 = 2 \times 3 \times 7$, so $\dfrac{13}{42}$ recurs.` },
  { q: R`Write $0.84$ as a fraction in simplest form.`, a: R`$\dfrac{84}{100} = \dfrac{21}{25}$` },
  { q: R`Write $3.0625$ as a mixed number.`, a: R`$0.0625 = \dfrac{625}{10\,000} = \dfrac{1}{16}$, so $3.0625 = 3\tfrac{1}{16}$` },
  { q: R`Write $0.\overline{6}$ as a fraction.`, a: R`$x = 0.666\ldots$, $10x = 6.666\ldots$, so $9x = 6$ and $x = \dfrac{6}{9} = \dfrac{2}{3}$` },
  { q: R`Write $0.2\overline{3}$ as a fraction.`, a: R`$10x = 2.333\ldots$ and $100x = 23.333\ldots$, so $90x = 21$ and $x = \dfrac{21}{90} = \dfrac{7}{30}$` },
  { q: R`Write $62.5\%$ as a fraction and as a decimal.`, a: R`$\dfrac{62.5}{100} = \dfrac{625}{1000} = \dfrac{5}{8} = 0.625$` },
  { q: R`Put in order from smallest to largest: $0.7$, $\dfrac{5}{7}$, $69\%$, $\dfrac{7}{10}$.`, a: R`$69\% = 0.69$, $0.7$ and $\dfrac{7}{10} = 0.7$ are equal, and $\dfrac{5}{7} \approx 0.714$. Order: $69\%$, then $0.7 = \dfrac{7}{10}$, then $\dfrac{5}{7}$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Fractions to decimals", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 9"
      h1="How to convert fractions to decimals and percentages"
      lead="A fraction, a decimal and a percentage are three ways of writing the same amount: 3/4, 0.75 and 75% are all three quarters. This page shows how to get from any one form to the others, including the fractions that turn into recurring decimals like 0.333…, and how to turn a recurring decimal back into a fraction. The converter shows every step."
      quickAnswer="To convert a fraction to a decimal, divide the numerator by the denominator: 3/8 = 3 ÷ 8 = 0.375. To get a percentage, multiply by 100: 0.375 × 100 = 37.5%. If the simplified denominator has a prime factor other than 2 or 5, the decimal recurs: 2/3 = 0.666…, written with a dot or bar over the 6."
      toc={[
        ["methods", "Fraction to decimal: two methods"],
        ["examples", "Worked examples"],
        ["calculator", "Converter with working"],
        ["recurring", "Terminating or recurring?"],
        ["back", "Decimals back to fractions"],
        ["recurring-back", "Recurring decimals to fractions"],
        ["percent", "Percentages"],
        ["table", "Common conversions"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a conversion question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_fractions_to_decimals"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Fractions, decimals and percentages: common questions"
      links={[
        { href: "/worksheets/year-7-fractions-decimals", label: "Year 7 fractions and decimals worksheets" },
        { href: "/worksheets/year-8-recurring-decimals", label: "Year 8 terminating and recurring decimals worksheets" },
        { href: "/worksheets/year-7-percentages", label: "Year 7 percentages worksheets" },
        { href: "/maths/simplifying-fractions", label: "Simplifying fractions" },
        { href: "/maths/percentages", label: "Percentages explained" },
        { href: "/year-7-maths-test", label: "Year 7 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks converting fractions?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="methods" className="tb-section" aria-labelledby="h-methods">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-methods" className="tb-h2 pg-h2">Fraction to decimal: two methods</h2>
          <MathMd md={R`A fraction is a division waiting to happen. $\dfrac{3}{8}$ means $3 \div 8$.

**Method 1: divide.** Divide the numerator by the denominator, using short division and adding zeros after the decimal point as you need them. This always works.

**Method 2: make the denominator 10, 100 or 1000.** If the denominator goes evenly into a power of 10, multiply the top and bottom by the same number to get there, then read off the decimal.
$$\frac{7}{20} = \frac{7 \times 5}{20 \times 5} = \frac{35}{100} = 0.35$$

Method 2 is quicker in your head, but it only works for denominators like $2, 4, 5, 8, 20, 25, 40, 50$ and $125$. For anything else, divide.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: short division</p>
            <MathMd md={R`Convert $\dfrac{3}{8}$ to a decimal.

1. Write $3 \div 8$ as $3.000 \div 8$. Adding zeros after the point doesn’t change the value.
2. $8$ into $3$ goes $0$ times, so write $0.$ and carry the $3$: $30 \div 8 = 3$ remainder $6$.
3. Carry the $6$: $60 \div 8 = 7$ remainder $4$.
4. Carry the $4$: $40 \div 8 = 5$ remainder $0$. The remainder is $0$, so the division stops.
$$\frac{3}{8} = 0.375$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: a power of 10 on the bottom</p>
            <MathMd md={R`Convert $\dfrac{11}{25}$ to a decimal and a percentage.

1. $25 \times 4 = 100$, so multiply the top and bottom by $4$:
$$\frac{11}{25} = \frac{44}{100}$$
2. $44$ hundredths is $0.44$.
3. Out of $100$ is exactly what per cent means, so it is also $44\%$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: a recurring decimal</p>
            <MathMd md={R`Convert $\dfrac{5}{11}$ to a decimal.

1. $5.0000 \div 11$: $50 \div 11 = 4$ remainder $6$.
2. $60 \div 11 = 5$ remainder $5$.
3. $50 \div 11 = 4$ remainder $6$. This is the same remainder as step 1, so the digits $4, 5$ will repeat forever.
$$\frac{5}{11} = 0.454545\ldots = 0.\overline{45}$$
The bar goes over the whole repeating block, $45$. Rounded to $2$ decimal places it is $0.45$, and as a percentage it is about $45.45\%$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: a mixed number</p>
            <MathMd md={R`Convert $2\tfrac{5}{6}$ to a decimal.

1. The whole number stays in front, so only $\dfrac{5}{6}$ needs converting.
2. $5.000 \div 6$: $50 \div 6 = 8$ remainder $2$, then $20 \div 6 = 3$ remainder $2$, then $20 \div 6 = 3$ remainder $2$ again.
3. So $\dfrac{5}{6} = 0.8333\ldots = 0.8\overline{3}$. Only the $3$ repeats, so only the $3$ gets the bar.
$$2\tfrac{5}{6} = 2.8\overline{3} \approx 2.83$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Fraction, decimal and percentage converter (with working)</h2>
          <p className="pg-intro">Type a fraction or mixed number to get the decimal and percentage, with recurring digits shown under a bar. Switch tabs to turn a decimal (including a recurring one) or a percentage back into a fraction in simplest form.</p>
          <FdpCalc placement="concept_fractions_to_decimals_calc" />
        </div>
      </section>

      <section id="recurring" className="tb-section" aria-labelledby="h-recurring">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-recurring" className="tb-h2 pg-h2">Will it terminate or recur?</h2>
          <MathMd md={R`A **terminating** decimal stops, like $0.375$. A **recurring** decimal goes on forever with a repeating pattern, like $0.\overline{45}$. You can tell which one you’ll get before you divide:

1. Simplify the fraction.
2. Write the denominator as a product of prime factors.
3. If the only primes are $2$ and $5$, the decimal terminates. If any other prime appears, it recurs.

| Fraction | Denominator | Decimal |
|---|---|---|
| $\tfrac{7}{40}$ | $2^3 \times 5$ | $0.175$ |
| $\tfrac{7}{30}$ | $2 \times 3 \times 5$ | $0.2\overline{3}$ |
| $\tfrac{9}{12} = \tfrac{3}{4}$ | $2^2$ | $0.75$ |
| $\tfrac{2}{7}$ | $7$ | $0.\overline{285714}$ |

Only $2$s and $5$s: $\tfrac{7}{40}$ and $\tfrac{3}{4}$ terminate. A $3$ or a $7$ appears: $\tfrac{7}{30}$ and $\tfrac{2}{7}$ recur.

The reason: our number system is built on $10 = 2 \times 5$, so only denominators made from $2$s and $5$s can be scaled up to $10$, $100$, $1000$ and so on. Notice $\tfrac{9}{12}$: $12$ has a factor of $3$, but it cancels when you simplify, so the decimal still terminates. That’s why step 1 matters.`} />
        </div>
      </section>

      <section id="back" className="tb-section" aria-labelledby="h-back">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-back" className="tb-h2 pg-h2">Decimals back to fractions</h2>
          <MathMd md={R`Use place value. The column of the **last** digit tells you the denominator: tenths over $10$, hundredths over $100$, thousandths over $1000$. Then simplify.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 5</p>
            <MathMd md={R`Write (a) $0.65$ and (b) $1.125$ as fractions in simplest form.

1. (a) The $5$ is in the hundredths column, so $0.65 = \dfrac{65}{100}$.
2. The HCF of $65$ and $100$ is $5$: $\dfrac{65}{100} = \dfrac{13}{20}$.
3. (b) Keep the $1$ as the whole number. The last digit of $0.125$ is in the thousandths column, so $0.125 = \dfrac{125}{1000}$.
4. The HCF is $125$: $\dfrac{125}{1000} = \dfrac{1}{8}$, so $1.125 = 1\tfrac{1}{8}$, or $\dfrac{9}{8}$ as an improper fraction.`} />
          </div>
        </div>
      </section>

      <section id="recurring-back" className="tb-section" aria-labelledby="h-recurring-back">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-recurring-back" className="tb-h2 pg-h2">Recurring decimals to fractions</h2>
          <MathMd md={R`Place value doesn’t work when the digits never stop, so use a little algebra. Call the decimal $x$, multiply by $10$, $100$ or $1000$ so a copy of the repeating part lines up, and subtract to make the endless tail cancel.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 6: the whole decimal repeats</p>
            <MathMd md={R`Write $0.\overline{27}$ as a fraction.

1. Let $x = 0.272727\ldots$
2. The repeating block has $2$ digits, so multiply by $100$: $100x = 27.272727\ldots$
3. Subtract the first line from the second. The tails $0.2727\ldots$ cancel:
$$100x - x = 27 \quad\Rightarrow\quad 99x = 27$$
4. $x = \dfrac{27}{99} = \dfrac{3}{11}$ (dividing top and bottom by $9$).

Check: $3 \div 11 = 0.2727\ldots$ ✓`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 7: only part of it repeats</p>
            <MathMd md={R`Write $0.4\overline{1}$ (that is, $0.41111\ldots$) as a fraction.

1. Let $x = 0.41111\ldots$
2. Multiply by $10$ to move the non-repeating $4$ past the point: $10x = 4.1111\ldots$
3. Multiply by $100$ to move one repeating digit past the point too: $100x = 41.1111\ldots$
4. Subtract. Both lines end in $.1111\ldots$, so the tails cancel:
$$100x - 10x = 41 - 4 \quad\Rightarrow\quad 90x = 37$$
5. $x = \dfrac{37}{90}$. $37$ is prime and doesn’t divide $90$, so this is already in simplest form.`} />
          </div>
        </div>
      </section>

      <section id="percent" className="tb-section" aria-labelledby="h-percent">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-percent" className="tb-h2 pg-h2">Percentages: multiply or divide by 100</h2>
          <MathMd md={R`- **Fraction or decimal to percentage:** multiply by $100\%$. $0.07 = 7\%$, $1.2 = 120\%$, $\tfrac{1}{3} = 33\tfrac{1}{3}\% \approx 33.3\%$.
- **Percentage to decimal:** divide by $100$ (move the point $2$ places left). $8\% = 0.08$, $112.5\% = 1.125$.
- **Percentage to fraction:** write it over $100$ and simplify.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 8</p>
            <MathMd md={R`Write $17.5\%$ as a fraction in simplest form and as a decimal.

1. Over $100$: $17.5\% = \dfrac{17.5}{100}$.
2. A fraction shouldn’t have a decimal in it, so multiply top and bottom by $10$: $\dfrac{175}{1000}$.
3. The HCF of $175$ and $1000$ is $25$: $\dfrac{175}{1000} = \dfrac{7}{40}$.
4. As a decimal: $17.5 \div 100 = 0.175$.`} />
          </div>
          <MathMd md={R`For more on percentages of amounts, increases and discounts, see [percentages explained](/maths/percentages).`} />
        </div>
      </section>

      <section id="table" className="tb-section" aria-labelledby="h-table">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-table" className="tb-h2 pg-h2">Common conversions worth knowing</h2>
          <MathMd md={R`| Fraction | Decimal | Percentage |
|---|---|---|
| $\tfrac{1}{2}$ | $0.5$ | $50\%$ |
| $\tfrac{1}{3}$ | $0.\overline{3}$ | $33\tfrac{1}{3}\%$ |
| $\tfrac{2}{3}$ | $0.\overline{6}$ | $66\tfrac{2}{3}\%$ |
| $\tfrac{1}{4}$ | $0.25$ | $25\%$ |
| $\tfrac{3}{4}$ | $0.75$ | $75\%$ |
| $\tfrac{1}{5}$ | $0.2$ | $20\%$ |
| $\tfrac{1}{6}$ | $0.1\overline{6}$ | $16\tfrac{2}{3}\%$ |
| $\tfrac{1}{8}$ | $0.125$ | $12.5\%$ |
| $\tfrac{1}{9}$ | $0.\overline{1}$ | $11\tfrac{1}{9}\%$ |
| $\tfrac{1}{10}$ | $0.1$ | $10\%$ |
| $\tfrac{1}{20}$ | $0.05$ | $5\%$ |
| $\tfrac{1}{25}$ | $0.04$ | $4\%$ |

Knowing these saves time on non-calculator papers. Others follow from them: $\tfrac{3}{8}$ is three lots of $\tfrac{1}{8}$, so $3 \times 0.125 = 0.375$.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Dividing the wrong way round.** $\tfrac{3}{8}$ is $3 \div 8 = 0.375$, not $8 \div 3 \approx 2.67$. A proper fraction is always less than $1$, so its decimal must start with $0.$
- **Writing the digits side by side.** $\tfrac{3}{5}$ is not $3.5$ or $0.35$. It is $3 \div 5 = 0.6$.
- **Putting the bar over too much.** $\tfrac{1}{6} = 0.1666\ldots$ is $0.1\overline{6}$, not $0.\overline{16}$, which would mean $0.161616\ldots$
- **Losing a zero.** $0.05$ is $\tfrac{5}{100} = \tfrac{1}{20}$, not $\tfrac{5}{10}$. Count the decimal places: two places means hundredths.
- **Forgetting to simplify.** $0.48 = \tfrac{48}{100}$ is correct, but most questions want $\tfrac{12}{25}$.
- **Rounding a recurring decimal and calling it exact.** $\tfrac{2}{3} = 0.67$ is wrong: $0.67$ is a rounded value. Write $0.\overline{6}$, or say $\tfrac{2}{3} \approx 0.67$.
- **Moving the point the wrong way for percentages.** $0.4$ is $40\%$, not $0.004\%$. Decimal to percentage makes the number bigger.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one by hand first, then check with the converter above if you like.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Keep writing 3/5 as 0.35? Study the mistake, not just the answer." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Fractions, decimals and percentages by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-fractions-decimals", text: "Multiplying and dividing fractions and decimals, and converting between them." },
              { slug: "year-7-percentages", text: "Converting between fractions, decimals and percentages, and percentages of amounts." },
              { slug: "year-8-recurring-decimals", text: "Terminating and recurring decimals, dot and bar notation, and converting recurring decimals back to fractions." },
              { slug: "year-8-irrational-numbers", text: "Rational numbers (including recurring decimals) compared with irrational numbers like √2 and π." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
