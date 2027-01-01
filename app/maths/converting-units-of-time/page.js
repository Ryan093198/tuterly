import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import TimeUnitsCalc from "@/components/maths/TimeUnitsCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a converter: seconds, minutes, hours, days and weeks,
// where the steps are 60, 60, 24 and 7 rather than powers of 10, decimal
// hours to hours and minutes, times in mixed units (h min s), and big
// conversions such as seconds in a year. Built by the daily page task
// (Jan 2027); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and converter case was
// recomputed by script before publishing.

const PATH = "/maths/converting-units-of-time";
const TITLE = "Converting Units of Time: Seconds, Minutes, Hours, Converter | Tuterly";
const DESCRIPTION =
  "How to convert minutes to hours, hours to seconds and days to minutes, decimal hours to hours and minutes, and mixed times. Worked examples and a converter.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you convert minutes to hours?", a: "Divide by 60, because there are 60 minutes in an hour. 150 minutes is 150 ÷ 60 = 2.5 hours, which is 2 hours 30 minutes. If the division doesn't come out evenly, the whole number is the hours and the remainder is the minutes: 200 ÷ 60 is 3 remainder 20, so 200 minutes is 3 h 20 min." },
  { q: "How do you convert decimal hours to hours and minutes?", a: "Keep the whole number as the hours, then multiply the decimal part by 60 to get the minutes. 2.7 hours is 2 hours and 0.7 × 60 = 42 minutes, so 2 h 42 min. Don't read the decimal digits as minutes: 2.7 hours is not 2 hours 7 minutes or 2 hours 70 minutes." },
  { q: "Why is 1.5 hours not 1 hour 50 minutes?", a: "The .5 means half an hour, and half of 60 minutes is 30 minutes. So 1.5 hours is 1 hour 30 minutes. Decimals count in tenths and hundredths, but minutes count in sixtieths, so the digits after the point are never the minutes." },
  { q: "How many seconds are in an hour and in a day?", a: "An hour has 60 × 60 = 3600 seconds. A day has 24 × 3600 = 86 400 seconds, and a week has 7 × 86 400 = 604 800 seconds." },
  { q: "How many weeks are in a year?", a: "A 365-day year is 365 ÷ 7 = 52 weeks and 1 day, and a 366-day leap year is 52 weeks and 2 days. That is why 52 weeks is used in pay and salary questions even though it is slightly short of a full year." },
  { q: "How many seconds are in a year?", a: "A 365-day year has 365 × 86 400 = 31 536 000 seconds. A leap year has one more day, so 31 622 400 seconds. Months can't be converted exactly like this, because they have 28, 29, 30 or 31 days." },
  { q: "What year level learns converting units of time?", a: "In the Victorian Curriculum 2.0, converting between units of time first appears in Year 4 measurement (VC2M4M03). Year 8 uses it in problems involving time and duration, including 12- and 24-hour time and time zones (VC2M8M04), and Year 9 applies it to rates and to very small and very large timescales (VC2M9M02). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Convert 6 hours to minutes.`, a: R`Minutes are shorter, so multiply: $6 \times 60 =$ **360 min**` },
  { q: R`Convert 420 seconds to minutes.`, a: R`Minutes are longer, so divide: $420 \div 60 =$ **7 min**` },
  { q: R`Convert 2.25 hours to minutes.`, a: R`$2.25 \times 60 =$ **135 min**` },
  { q: R`Write 45 minutes in hours, as a decimal.`, a: R`$45 \div 60 =$ **0.75 h**` },
  { q: R`Write 5.6 hours in hours and minutes.`, a: R`$0.6 \times 60 = 36$, so **5 h 36 min** (not 5 h 60 min)` },
  { q: R`Write 500 seconds in minutes and seconds.`, a: R`$500 \div 60 = 8$ remainder $20$, so **8 min 20 s**` },
  { q: R`Convert 4 days to hours.`, a: R`$4 \times 24 =$ **96 h**` },
  { q: R`Convert 3 weeks to hours.`, a: R`$3 \times 7 = 21$ days, and $21 \times 24 =$ **504 h**` },
  { q: R`Write 2 h 15 min 30 s in seconds.`, a: R`$2 \times 3600 + 15 \times 60 + 30 = 7200 + 900 + 30 =$ **8130 s**` },
  { q: R`A cyclist rides for 2 h 24 min. Write this in decimal hours.`, a: R`$24 \div 60 = 0.4$, so **2.4 h** (not 2.24 h)` },
  { q: R`Order from shortest to longest: 1.3 h, 80 min, 4700 s, 1 h 17 min.`, a: R`In minutes: 78, 80, about 78.3, 77. Shortest to longest: **1 h 17 min, 1.3 h, 4700 s, 80 min**` },
  { q: R`A podcast season has 9 episodes, each 38 min 40 s long. How long is the whole season in hours and minutes?`, a: R`$38 \times 60 + 40 = 2320$ s per episode. $9 \times 2320 = 20\,880$ s. $20\,880 \div 3600 = 5$ remainder $2880$, and $2880 \div 60 = 48$, so **5 h 48 min**` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Converting units of time", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 9"
      h1="Converting units of time: seconds, minutes, hours and days"
      lead="Time is the one measurement where the metric shortcut of moving the decimal point doesn't work. Seconds and minutes go up in 60s, hours in 24s and days in 7s, so 2.5 hours is 150 minutes and 1.2 hours is not 1 hour 20 minutes. This page sets out the time ladder, shows how to convert in both directions with worked examples, how to change decimal hours into hours and minutes, how to add and subtract times such as 1 h 12 min 30 s, and has a converter that shows every step."
      quickAnswer="To convert units of time, use 60 s = 1 min, 60 min = 1 h, 24 h = 1 day and 7 days = 1 week. To change to a shorter unit, multiply by the number of the shorter unit in the longer one. To change to a longer unit, divide. For example, 3.5 h = 3.5 × 60 = 210 min, and 165 min = 165 ÷ 60 = 2.75 h, which is 2 h 45 min."
      toc={[
        ["units", "Units of time"],
        ["ladder", "The time ladder"],
        ["examples", "Worked examples"],
        ["calculator", "Converter"],
        ["decimal", "Decimal hours and minutes"],
        ["mixed", "Adding and subtracting times"],
        ["big", "Seconds in a day, week and year"],
        ["problems", "Word problems"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a time question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_time_units"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Converting units of time: common questions"
      links={[
        { href: "/worksheets/year-8-time-zones", label: "Year 8 time and time zones worksheets" },
        { href: "/maths-tests/year-8/measurement-and-pythagoras-theorem", label: "Year 8 measurement practice test" },
        { href: "/worksheets/year-9-converting-rates", label: "Year 9 converting rates worksheets" },
        { href: "/maths/elapsed-time", label: "Elapsed time: the time between two times" },
        { href: "/maths/speed-distance-time", label: "Speed, distance and time" },
        { href: "/maths/converting-units-of-length", label: "Converting units of length" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a time conversion wrong?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="units" className="tb-section" aria-labelledby="h-units">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-units" className="tb-h2 pg-h2">Units of time</h2>
          <MathMd md={R`These are the relationships you need to know by heart. Each one is exact.

| Unit | Equal to |
|---|---|
| 1 minute (min) | 60 seconds |
| 1 hour (h) | 60 minutes |
| 1 day | 24 hours |
| 1 week | 7 days |
| 1 fortnight | 14 days |

The second has the symbol **s** (not sec), and the hour is **h** (not hr). Longer calendar units are less tidy. A year is 365 days, or 366 in a leap year, and a month can be 28, 29, 30 or 31 days. So months and years only convert exactly when a question tells you which numbers to use, such as 52 weeks in a year.`} />
        </div>
      </section>

      <section id="ladder" className="tb-section" aria-labelledby="h-ladder">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-ladder" className="tb-h2 pg-h2">The time ladder</h2>
          <MathMd md={R`Put the units in order from longest to shortest. Each rung has its own number, and that is the whole difficulty with time: you can't just move the decimal point.`} />
          <div className="mx-formula"><MathMd md={R`$$\text{week} \ \xrightarrow{\ \times 7\ } \ \text{day} \ \xrightarrow{\ \times 24\ } \ \text{h} \ \xrightarrow{\ \times 60\ } \ \text{min} \ \xrightarrow{\ \times 60\ } \ \text{s}$$`} /></div>
          <MathMd md={R`Going down the ladder to a **shorter** unit, you need **more** of them, so multiply. Going up to a **longer** unit, you need **fewer**, so divide. When you jump more than one rung, use every number on the way:

| Conversion | Rungs crossed | Multiply or divide by |
|---|---|---|
| hours and seconds | min, s | $60 \times 60 = 3600$ |
| days and minutes | h, min | $24 \times 60 = 1440$ |
| weeks and hours | day, h | $7 \times 24 = 168$ |
| days and seconds | h, min, s | $24 \times 60 \times 60 = 86\,400$ |`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: hours to minutes</p>
            <MathMd md={R`A netball carnival runs for 4.5 hours. How many minutes is that?

- Minutes are shorter than hours, so there will be more of them: **multiply**.
- There are 60 minutes in an hour: $4.5 \times 60 = 270$

The carnival runs for **270 minutes**. Check: 4 hours is 240 minutes and half an hour is 30 more.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: seconds to minutes and seconds</p>
            <MathMd md={R`A song is 235 seconds long. Write its length in minutes and seconds.

- Minutes are longer, so **divide** by 60: $235 \div 60 = 3$ remainder $55$, because $3 \times 60 = 180$ and $235 - 180 = 55$.
- The quotient is the minutes and the remainder is the seconds.

The song is **3 min 55 s**. A calculator shows $235 \div 60 = 3.9166\ldots$, about 3.92 minutes, and that is not 3 min 92 s. The remainder is the reliable way to get the seconds.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: days to minutes, two rungs</p>
            <MathMd md={R`A school camp lasts 3 days. How many minutes is that?

- Days to hours: $3 \times 24 = 72$ h
- Hours to minutes: $72 \times 60 = 4320$ min

The camp is **4320 minutes** long. In one step, $24 \times 60 = 1440$ minutes in a day, and $3 \times 1440 = 4320$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 4: minutes to decimal hours</p>
            <MathMd md={R`A train trip from Melbourne to a country town takes 165 minutes. Write the time in hours.

- Hours are longer, so **divide**: $165 \div 60 = 2.75$

The trip takes **2.75 hours**, which is 2 hours and $0.75 \times 60 = 45$ minutes, so 2 h 45 min.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 5: seconds to hours, minutes and seconds</p>
            <MathMd md={R`A phone records a walk as lasting $10\,000$ seconds. Write this in hours, minutes and seconds.

1. An hour is 3600 s. $10\,000 \div 3600 = 2$ remainder $2800$, so 2 hours with 2800 s left over.
2. $2800 \div 60 = 46$ remainder $40$, so 46 minutes with 40 s left over.

The walk lasted **2 h 46 min 40 s**. Check: $7200 + 2760 + 40 = 10\,000$ ✓`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Time converter (with working)</h2>
          <p className="pg-intro">Convert between seconds, minutes, hours, days and weeks. It shows each step of 60, 24 or 7, marks a rounded decimal with ≈, and writes the answer in mixed units such as 2 h 45 min.</p>
          <TimeUnitsCalc placement="concept_time_units_calc" />
        </div>
      </section>

      <section id="decimal" className="tb-section" aria-labelledby="h-decimal">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-decimal" className="tb-h2 pg-h2">Decimal hours and minutes</h2>
          <MathMd md={R`Timesheets, speed questions and calculators all use decimal hours, so you need to move between 2.4 h and 2 h 24 min quickly.

- **Decimal hours to hours and minutes:** keep the whole number, then multiply the decimal part by 60. 6.4 h is 6 h and $0.4 \times 60 = 24$ min, so **6 h 24 min**.
- **Hours and minutes to decimal hours:** divide the minutes by 60 and add. 3 h 48 min is $3 + \dfrac{48}{60} = 3 + 0.8 =$ **3.8 h**.

Every 6 minutes is one tenth of an hour, which makes the common ones easy to remember:

| Decimal part | 0.1 | 0.2 | 0.25 | 0.5 | 0.75 | 0.9 |
|---|---|---|---|---|---|---|
| Minutes | 6 | 12 | 15 | 30 | 45 | 54 |

Working out how long something took from two clock times, like 9:45 am to 2:20 pm, is a different skill. See [elapsed time](/maths/elapsed-time) for the counting-on method.`} />
        </div>
      </section>

      <section id="mixed" className="tb-section" aria-labelledby="h-mixed">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mixed" className="tb-h2 pg-h2">Adding and subtracting times in h, min and s</h2>
          <MathMd md={R`Line up the hours, minutes and seconds in columns. Carrying and borrowing work in 60s, not 10s: every 60 seconds you collect becomes 1 minute, and every 60 minutes becomes 1 hour.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: adding with carrying</p>
            <MathMd md={R`A triathlete's swim, ride and run take 28 min 45 s, 1 h 12 min 30 s and 41 min 50 s. Find her total time.

1. Seconds: $45 + 30 + 50 = 125$ s. That is 2 min 5 s, so write 5 s and carry 2 min.
2. Minutes: $28 + 12 + 41 + 2 = 83$ min. That is 1 h 23 min, so write 23 min and carry 1 h.
3. Hours: $1 + 1 = 2$ h.

Her total time is **2 h 23 min 5 s**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: subtracting with borrowing</p>
            <MathMd md={R`A runner's new marathon time is 3 h 18 min 20 s. Her old best was 3 h 24 min 5 s. How much faster was she?

1. Seconds: 5 − 20 won't go, so borrow 1 minute from the 24 minutes. That gives $60 + 5 = 65$ s, and $65 - 20 = 45$ s.
2. Minutes: 23 min are left, and $23 - 18 = 5$ min.
3. Hours: $3 - 3 = 0$ h.

She was **5 min 45 s** faster. Check by converting both to seconds: $12\,245 - 11\,900 = 345$ s, and $345 = 5 \times 60 + 45$ ✓`} />
          </div>
        </div>
      </section>

      <section id="big" className="tb-section" aria-labelledby="h-big">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-big" className="tb-h2 pg-h2">Seconds in a day, a week and a year</h2>
          <MathMd md={R`Multiply along the ladder and the numbers grow quickly. These come up in science and in Year 9 work on very large and very small timescales.

| Period | Hours | Minutes | Seconds |
|---|---|---|---|
| 1 day | 24 | 1440 | 86 400 |
| 1 week | 168 | 10 080 | 604 800 |
| 365-day year | 8760 | 525 600 | 31 536 000 |
| 366-day leap year | 8784 | 527 040 | 31 622 400 |

For example, a year in seconds is $365 \times 24 \times 60 \times 60 = 31\,536\,000$, about $3.2 \times 10^7$ s in [scientific notation](/maths/scientific-notation).`} />
        </div>
      </section>

      <section id="problems" className="tb-section" aria-labelledby="h-problems">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-problems" className="tb-h2 pg-h2">Word problems with time</h2>
          <MathMd md={R`Put every time into the same unit first, do the calculation, then give the answer in the unit the question asks for.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: screen time for a week</p>
            <MathMd md={R`Sam's phone says his screen time averaged 185 minutes a day last week. How much is that for the whole week, in hours and minutes?

1. Total minutes: $7 \times 185 = 1295$ min.
2. $1295 \div 60 = 21$ remainder $35$, because $21 \times 60 = 1260$.

That is **21 h 35 min** for the week.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: batches in a shift</p>
            <MathMd md={R`Each tray of bread rolls bakes for 12 min 30 s, and the trays go in one after another. How many trays can be baked in 2.5 hours?

1. One tray: 30 s is half a minute, so 12 min 30 s $= 12.5$ min.
2. The shift: $2.5 \times 60 = 150$ min.
3. $150 \div 12.5 = 12$.

**12 trays** can be baked. Dividing 2.5 by 12.5 straight away would give 0.2, because the two times were in different units.`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using 100 instead of 60.** Metric habits creep in: 2.5 h becomes 250 min. An hour is 60 minutes, so 2.5 h is $2.5 \times 60 = 150$ min.
- **Reading the decimal part as minutes.** 3.2 h is not 3 h 20 min. The 0.2 is two tenths of an hour: $0.2 \times 60 = 12$, so 3 h 12 min.
- **Typing hours and minutes into a calculator as a decimal.** 1 h 45 min is not 1.45 h. It is $1 + \dfrac{45}{60} = 1.75$ h.
- **Multiplying when you should divide.** If 300 s turns into 18 000 min, check the size: minutes are longer than seconds, so there should be fewer of them. $300 \div 60 = 5$ min.
- **Forgetting that a day is 24 hours.** 2 days is 48 h, not 120 h or 24 h. Only seconds and minutes use 60.
- **Not carrying when adding times.** 50 min + 25 min is 75 min, which must be written as 1 h 15 min, not 1 h 75 min or 0.75 h.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Decide first whether the answer should be a bigger or smaller number, then work it out and open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on hours and minutes? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Where time conversions come up</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-time-zones", text: "Problems with time and duration, 12- and 24-hour time and time zones, where hours and minutes have to be converted and carried." },
              { slug: "year-8-speed-distance-time", text: "Speed, distance and time, where a journey of 2 h 24 min has to become 2.4 h before you divide." },
              { slug: "year-9-converting-rates", text: "Converting rates such as km/h to m/s and L/min to mL/s, which means converting the time part of the rate." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
