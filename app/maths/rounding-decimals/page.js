import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import RoundDecimalsCalc from "@/components/maths/RoundDecimalsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a rounder: rounding decimals to decimal places, carrying
// through 9s, rounding money and 5 cent cash rounding. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/rounding-decimals";
const TITLE = "How to Round Decimals: 1, 2 and 3 Decimal Places, 9s and Money (Years 7 to 10) | Tuterly";
const DESCRIPTION =
  "How to round decimals to 1, 2 or 3 decimal places and the nearest whole number, rounding up through 9s, the nearest cent and 5 cent cash rounding. Worked examples and a rounder.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you round to 2 decimal places?", a: "Keep the first two digits after the decimal point, then look at the third. If it is 5 or more, add 1 to the second digit; if it is 0 to 4, leave the second digit alone. Then drop every digit after the second. 12.4867 to 2 decimal places is 12.49, because the third digit is 6." },
  { q: "Which digit do you look at when rounding?", a: "Only the digit straight after the last one you keep. For 1 decimal place, look at the hundredths digit; for 2 decimal places, the thousandths digit; for the nearest whole number, the tenths digit. Digits further along make no difference, so 2.449 to 1 decimal place is 2.4." },
  { q: "Does 5 round up or down?", a: "In school maths, 5 rounds up: 7.5 to the nearest whole number is 8 and 0.4545 to 3 decimal places is 0.455. Some spreadsheets and programming languages treat exact halves differently, so if a computer answer is one digit off, that may be why." },
  { q: "How do you round a number like 2.996 to 2 decimal places?", a: "Keep 2.99 and look at the next digit, 6. It rounds up, but the 9 can't become 10, so it becomes 0 and 1 carries left, just like adding: 2.99 + 0.01 = 3.00. Write the answer as 3.00, keeping both zeros, because 2 decimal places means two digits after the point." },
  { q: "How do you round money to the nearest cent?", a: "Cents are hundredths of a dollar, so round to 2 decimal places. $68.75 shared between 3 people is $22.916 666..., which is $22.92 each. Always write money with two digits after the point: $4.50, not $4.5." },
  { q: "How does 5 cent rounding work in Australia?", a: "Australia stopped using 1 and 2 cent coins in 1992, so shops round a cash total to the nearest 5 cents. Totals ending in 1 or 2 cents round down to 0, 3 or 4 round up to 5, 6 or 7 round down to 5, and 8 or 9 round up to the next 10 cents. The whole bill is rounded, not each item, and card payments are charged the exact amount." },
  { q: "What is the difference between decimal places and significant figures?", a: "Decimal places are counted from the decimal point; significant figures are counted from the first digit that isn't zero. For 0.04567, 2 decimal places gives 0.05 but 2 significant figures gives 0.046. The significant figures page covers that second kind of rounding." },
  { q: "What year level learns rounding decimals?", a: "In the Victorian Curriculum 2.0, rounding decimals to an accuracy that suits the context is Year 7 Number (VC2M7N04), together with using rounding to estimate and check answers. After that it is used in every year for money, measurement and calculator answers." },
];

const PRACTICE = [
  { q: R`Round $6.3782$ to $1$ decimal place.`, a: R`Keep $6.3$. The next digit is $7$, so the $3$ rounds up: $6.4$` },
  { q: R`Round $6.3782$ to $2$ decimal places.`, a: R`Keep $6.37$. The next digit is $8$, so the $7$ rounds up: $6.38$` },
  { q: R`Round $0.4545$ to $3$ decimal places.`, a: R`Keep $0.454$. The next digit is $5$, and $5$ rounds up: $0.455$` },
  { q: R`Round $14.096$ to $2$ decimal places.`, a: R`Keep $14.09$. The next digit is $6$, so the $9$ carries: $14.09 + 0.01 = 14.10$. Keep the zero: $14.10$` },
  { q: R`Round $59.97$ to $1$ decimal place.`, a: R`Keep $59.9$. The next digit is $7$, so the $9$ carries twice: $59.9 + 0.1 = 60.0$` },
  { q: R`Round $2.449$ to $1$ decimal place.`, a: R`Keep $2.4$. The next digit is $4$, so leave it: $2.4$. (Don't round to $2.45$ first.)` },
  { q: R`Round $81.5$ to the nearest whole number.`, a: R`The tenths digit is $5$, so round up: $82$` },
  { q: R`Round $-3.765$ to $2$ decimal places.`, a: R`Round $3.765$ as usual: the next digit is $5$, so $3.76$ becomes $3.77$. Keep the sign: $-3.77$` },
  { q: R`Give $5 \div 7$ correct to $3$ decimal places.`, a: R`$5 \div 7 = 0.714\,285\ldots$ The next digit after $0.714$ is $2$, so the answer is $0.714$` },
  { q: R`Three friends share a $\$100$ gift card equally. How much is each share, to the nearest cent?`, a: R`$100 \div 3 = 33.333\ldots$, so $\$33.33$ each (with $1$ cent left over)` },
  { q: R`A cash total at the shop is $\$47.38$. How much do you pay in cash?`, a: R`The last digit is $8$, which rounds up to the next $10$ cents: $\$47.40$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Rounding decimals", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 10"
      h1="How to round decimals"
      lead="Calculators give far more digits than anyone needs. Rounding to a set number of decimal places keeps the answer readable and as accurate as the question asks. Below: the one rule that works for 1, 2 or 3 decimal places and the nearest whole number, what to do when a 9 rounds up, rounding money to the cent and cash to 5 cents, and a rounder that shows each step."
      quickAnswer="To round to n decimal places, keep n digits after the decimal point and look at the very next digit. If it is 5 or more, add 1 to the last digit you keep; if it is 4 or less, leave it. Then drop every digit after it. 12.4867 is 12.5 to 1 decimal place, 12.49 to 2 and 12.487 to 3."
      toc={[
        ["rule", "The rounding rule"],
        ["places", "1, 2 and 3 decimal places"],
        ["whole", "To the nearest whole number"],
        ["nines", "Rounding up through 9s"],
        ["calculator", "Rounder"],
        ["calc-answers", "Rounding calculator answers"],
        ["money", "Rounding money"],
        ["cash", "5 cent cash rounding"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a rounding question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_rounding_decimals"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Rounding decimals: common questions"
      links={[
        { href: "/worksheets/year-7-rounding-estimation", label: "Year 7 rounding and estimation worksheets" },
        { href: "/worksheets/year-7-decimal-operations", label: "Year 7 decimal operations worksheets" },
        { href: "/maths-tests/year-7/decimals", label: "Year 7 decimals topic test" },
        { href: "/maths/significant-figures", label: "How to round to significant figures" },
        { href: "/maths/fractions-to-decimals", label: "Fractions, decimals and percentages" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Dropping marks on decimal places?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="rule" className="tb-section" aria-labelledby="h-rule">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-rule" className="tb-h2 pg-h2">The rounding rule</h2>
          <div className="mx-formula"><MathMd md={R`**Keep** $n$ digits after the point $\;\to\;$ **look** at the next digit $\;\to\;$ $5$ or more: **round up**; $0$ to $4$: **leave it** $\;\to\;$ **drop** the rest`} /></div>
          <MathMd md={R`The places after the decimal point are tenths, hundredths, thousandths and so on. To round to $2$ decimal places you keep up to the hundredths, so the digit that decides is the thousandths:

| Round to | Look at the |
|---|---|
| whole number | tenths digit |
| $1$ d.p. | hundredths digit |
| $2$ d.p. | thousandths digit |
| $3$ d.p. | ten-thousandths digit |

You only ever look at **one** digit: the one straight after the last digit you keep. Everything further along is ignored, however big it is.`} />
        </div>
      </section>

      <section id="places" className="tb-section" aria-labelledby="h-places">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-places" className="tb-h2 pg-h2">Rounding to 1, 2 and 3 decimal places</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`An electronic timer records a 100 m sprint as $12.4867$ seconds. Round the time to $1$, $2$ and $3$ decimal places.

**1 d.p.** Keep $12.4$. The next digit is $8$, which is $5$ or more, so the $4$ becomes $5$:
$$12.4867 \approx 12.5 \text{ s}$$

**2 d.p.** Keep $12.48$. The next digit is $6$, so the $8$ becomes $9$:
$$12.4867 \approx 12.49 \text{ s}$$

**3 d.p.** Keep $12.486$. The next digit is $7$, so the $6$ becomes $7$:
$$12.4867 \approx 12.487 \text{ s}$$`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a digit that stays</p>
            <MathMd md={R`A bottle holds $1.2539$ litres. Round this to $2$ decimal places.

Keep $1.25$. The next digit is $3$, which is less than $5$, so the $5$ stays and the $3$ and $9$ are dropped:
$$1.2539 \approx 1.25 \text{ L}$$

The $9$ at the end doesn't matter. Only the $3$, straight after the hundredths digit, decides.`} />
          </div>
        </div>
      </section>

      <section id="whole" className="tb-section" aria-labelledby="h-whole">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-whole" className="tb-h2 pg-h2">Rounding to the nearest whole number</h2>
          <MathMd md={R`Rounding to the nearest whole number is the same as rounding to $0$ decimal places. Look at the tenths digit only.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Round each measurement to the nearest whole number: $7.5$ L, $38.49$ kg and $0.62$ m.

- $7.5$: the tenths digit is $5$, so round up: $8$ L.
- $38.49$: the tenths digit is $4$, so the $38$ stays: $38$ kg. The $9$ is not looked at.
- $0.62$: the tenths digit is $6$, so round up from $0$: $1$ m.`} />
          </div>
          <MathMd md={R`$38.49$ is a good one to remember. It is closer to $38$ than to $39$, because $38.49$ is less than the halfway point $38.5$.`} />
        </div>
      </section>

      <section id="nines" className="tb-section" aria-labelledby="h-nines">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-nines" className="tb-h2 pg-h2">Rounding up through 9s</h2>
          <MathMd md={R`When the last digit you keep is a $9$ and it has to round up, it can't become $10$. It becomes $0$ and $1$ carries to the digit on its left, exactly as when you add. Then keep every zero the question asks for.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A timber plank is measured as $2.996$ m. Round this to $2$ decimal places.

Keep $2.99$. The next digit is $6$, so round up by one hundredth:
$$2.99 + 0.01 = 3.00$$
$$2.996 \approx 3.00 \text{ m}$$

The answer is $3.00$, not $3$. Two decimal places means two digits after the point, even when they are zeros.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: carrying more than once</p>
            <MathMd md={R`Round $19.97$ to $1$ decimal place, and $0.0995$ to $3$ decimal places.

$19.97$: keep $19.9$. The next digit is $7$, so add one tenth. The $9$ in the tenths carries into the ones, and that $9$ carries into the tens:
$$19.9 + 0.1 = 20.0$$

$0.0995$: keep $0.099$. The next digit is $5$, so add one thousandth:
$$0.099 + 0.001 = 0.100$$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Rounding decimals rounder (with working)</h2>
          <p className="pg-intro">Type a number and how many decimal places you need, or 0 for the nearest whole number. The rounder shades the digits it keeps, underlines the digit that decides, and writes out each step. Switch to cash mode to round a bill to the nearest 5 cents.</p>
          <RoundDecimalsCalc placement="concept_rounding_decimals_calc" />
        </div>
      </section>

      <section id="calc-answers" className="tb-section" aria-labelledby="h-calc-answers">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calc-answers" className="tb-h2 pg-h2">Rounding calculator answers</h2>
          <MathMd md={R`Division often gives a decimal that never ends. Write a few more digits than you need, then round once.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`Give $22 \div 7$ correct to $2$ and to $4$ decimal places.

$$22 \div 7 = 3.142\,857\ldots$$

**2 d.p.** Keep $3.14$. The next digit is $2$, so leave it: $3.14$.

**4 d.p.** Keep $3.1428$. The next digit is $5$, so round up: $3.1429$.`} />
          </div>
          <MathMd md={R`In a question with several steps, keep the full calculator value until the end. If you round to $3.14$ and then multiply by $100$, you get $314$, but $\frac{22}{7} \times 100 = 314.29$ to $2$ decimal places. The early rounding cost almost a third of a unit.`} />
        </div>
      </section>

      <section id="money" className="tb-section" aria-labelledby="h-money">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-money" className="tb-h2 pg-h2">Rounding money to the nearest cent</h2>
          <MathMd md={R`A cent is one hundredth of a dollar, so "to the nearest cent" means $2$ decimal places. Money is always written with exactly two digits after the point: $\$4.50$, never $\$4.5$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: sharing a bill</p>
            <MathMd md={R`Three friends split a $\$68.75$ restaurant bill equally. How much should each pay?

$$68.75 \div 3 = 22.916\,666\ldots$$

Keep $22.91$. The next digit is $6$, so round up: **$\$22.92$ each**.

Check: $3 \times 22.92 = 68.76$, one cent more than the bill. With a shared bill, one person can pay $\$22.91$ so the total comes to exactly $\$68.75$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: buying fuel</p>
            <MathMd md={R`Petrol costs $198.9$ cents per litre. A driver buys $43.6$ litres. What is the cost to the nearest cent?

Change cents per litre to dollars: $198.9$ c $= \$1.989$.
$$43.6 \times 1.989 = 86.7204$$

Keep $86.72$. The next digit is $0$, so it stays: **$\$86.72$**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: price per item</p>
            <MathMd md={R`A pack of $6$ cans costs $\$8.50$. Find the price per can.

$$8.50 \div 6 = 1.416\,666\ldots$$

Keep $1.41$. The next digit is $6$, so round up: **about $\$1.42$ per can**.`} />
          </div>
        </div>
      </section>

      <section id="cash" className="tb-section" aria-labelledby="h-cash">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-cash" className="tb-h2 pg-h2">Rounding cash to the nearest 5 cents</h2>
          <MathMd md={R`Australia stopped using $1$ and $2$ cent coins in $1992$. A shop still prices items to the cent, but when you pay the **total** in cash, it is rounded to the nearest $5$ cents. Look at the last digit of the cents:

| Last digit | Rounds to |
|---|---|
| $0$ or $5$ | stays |
| $1$ or $2$ | down to $0$ |
| $3$ or $4$ | up to $5$ |
| $6$ or $7$ | down to $5$ |
| $8$ or $9$ | up to $10$ |

For example, $\$24.62 \to \$24.60$, $\$17.83 \to \$17.85$, $\$8.56 \to \$8.55$ and $\$9.99 \to \$10.00$, while $\$5.05$ stays as it is.

Card and phone payments are charged the exact amount, so this only happens with cash.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`A student buys a sandwich for $\$6.48$ and a drink for $\$3.29$ and pays cash. How much do they pay?

Add first, then round the total:
$$6.48 + 3.29 = 9.77$$

The last digit is $7$, which rounds down to $5$: **$\$9.75$**.

Rounding each item first would give $\$6.50 + \$3.30 = \$9.80$, which is wrong. Only the total is rounded.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Rounding in stages.** $2.449$ to $1$ decimal place is $2.4$. Rounding to $2.45$ first and then to $2.5$ is wrong, because the first step changes the digit you look at. Round once, from the original number.
- **Looking at the wrong digit.** For $3.2671$ to $2$ decimal places, the deciding digit is the $7$ (thousandths), not the $1$ at the end. The answer is $3.27$.
- **Dropping a zero you need.** $14.096$ to $2$ decimal places is $14.10$. Writing $14.1$ only shows $1$ decimal place.
- **Filling with zeros.** $4.312$ to $1$ decimal place is $4.3$, not $4.300$. Zeros fill places in whole numbers (as in [significant figures](/maths/significant-figures)), but after the decimal point the dropped digits simply go.
- **Losing the carry.** $0.96$ to $1$ decimal place is $1.0$. Writing $0.10$ forgets that the $9$ carried into the ones place.
- **Money with one digit after the point.** $\$4.5$ should be written $\$4.50$.
- **Cash rounding each item.** Round the total of the bill, not each price.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. The rounder above will check your working.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got 14.1 when the answer was 14.10? Snap that question. It's the one worth studying." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Rounding decimals by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-rounding-estimation", text: "Rounding decimals to a sensible accuracy, and estimating to check whether an answer is reasonable." },
              { slug: "year-7-decimal-operations", text: "Adding, subtracting, multiplying and dividing decimals, with answers rounded where needed." },
              { slug: "year-10-approximations-and-rounding-errors", text: "How rounding too early, or using 3.14 for π, changes a final answer." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
