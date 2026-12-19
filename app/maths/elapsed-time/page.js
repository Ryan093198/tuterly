import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import ElapsedTimeCalc from "@/components/maths/ElapsedTimeCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: elapsed time, 12- and 24-hour time,
// crossing midnight, finishing and starting times. Built by the daily page
// task (Dec 2026); not yet read by Ryan, so it's in UNREVIEWED_PATHS
// (lib/reviewed.js). Every example, practice answer and calculator case was
// recomputed by script before publishing.

const PATH = "/maths/elapsed-time";
const TITLE = "How to Calculate Elapsed Time: 12 and 24 Hour Time, Calculator | Tuterly";
const DESCRIPTION =
  "How to work out the time between two times: counting on, 24-hour time, crossing midnight, start and finish times. Worked examples and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "How do you calculate elapsed time?", a: "Count on from the starting time to the finishing time in jumps: first to the next whole hour, then in whole hours, then the leftover minutes. Add the jumps. From 9:45 am to 2:20 pm is 15 min + 4 h + 20 min = 4 h 35 min." },
  { q: "Why can't I just subtract the times like decimals?", a: "An hour has 60 minutes, not 100. Treating 14:20 − 9:45 as 14.20 − 9.45 gives 4.75, which looks like 4 h 75 min and is wrong. If you subtract, borrow 1 hour as 60 minutes: 14 h 20 min becomes 13 h 80 min, and 13 h 80 min − 9 h 45 min = 4 h 35 min." },
  { q: "How do you work out elapsed time across midnight?", a: "Split it at midnight. Find the time from the start to midnight, then from midnight to the finish, and add them. From 9:40 pm to 6:05 am is 2 h 20 min to midnight plus 6 h 5 min after it, which is 8 h 25 min." },
  { q: "How do you convert 24-hour time to 12-hour time?", a: "For hours 13 to 23, subtract 12 and write pm, so 16:50 is 4:50 pm. Hours 01 to 11 are am. 12:00 is noon (12:00 pm) and 00:00 is midnight (12:00 am), so 00:30 is 12:30 am." },
  { q: "Is 12 pm midday or midnight?", a: "12 pm is midday (noon) and 12 am is midnight. Because this is easy to mix up, timetables and tickets often use 24-hour time instead: 12:00 for noon and 00:00 for midnight." },
  { q: "How do you change minutes into decimal hours?", a: "Divide the minutes by 60. 45 minutes is 45 ÷ 60 = 0.75 hours, so 2 h 45 min is 2.75 hours. Going the other way, multiply the decimal part by 60: 1.4 hours is 1 hour and 0.4 × 60 = 24 minutes." },
  { q: "What year level learns elapsed time?", a: "In the Victorian Curriculum 2.0, calculating elapsed time and using timetables is Year 6 measurement (VC2M6M03). Year 8 extends it to problems with 12- and 24-hour time across time zones (VC2M8M04), and the same skills come up in Year 9 wages and rates questions. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the elapsed time from 8:25 am to 11:10 am.`, a: R`35 min to 9:00 am, 2 h to 11:00 am, then 10 min: **2 h 45 min**` },
  { q: R`A shop is open from 10:35 am to 3:05 pm. How long is it open?`, a: R`25 min to 11:00 am, 4 h to 3:00 pm, then 5 min: **4 h 30 min**` },
  { q: R`A ferry leaves at 06:45 and arrives at 13:20. How long is the trip?`, a: R`15 min to 07:00, 6 h to 13:00, then 20 min: **6 h 35 min**` },
  { q: R`Write 19:35 in 12-hour time, and write 12:40 am in 24-hour time.`, a: R`**7:35 pm** and **00:40**` },
  { q: R`A night shift starts at 22:15 and ends at 05:40 the next morning. How long is the shift?`, a: R`1 h 45 min to midnight, then 5 h 40 min: **7 h 25 min**` },
  { q: R`A hike starts at 9:35 am and takes 2 h 40 min. When does it finish?`, a: R`9:35 am + 2 h = 11:35 am, then 25 min to 12:00 pm and 15 min more: **12:15 pm**` },
  { q: R`A flight lands at 4:05 pm after 3 h 50 min in the air. When did it take off?`, a: R`4:05 pm − 3 h = 1:05 pm, then back 5 min to 1:00 pm and 45 min more: **12:15 pm**` },
  { q: R`A movie starts at 11:50 am and finishes at 2:12 pm. How long is it?`, a: R`10 min to 12:00 pm, 2 h to 2:00 pm, then 12 min: **2 h 22 min**` },
  { q: R`Write 3 h 24 min in decimal hours.`, a: R`$24 \div 60 = 0.4$, so **3.4 hours**` },
  { q: R`Write 1.75 hours in hours and minutes.`, a: R`$0.75 \times 60 = 45$, so **1 h 45 min**` },
  { q: R`Mia works from 10:30 pm to 7:15 am with a 30 minute unpaid break. How long is she paid for?`, a: R`10:30 pm to 7:15 am is 1 h 30 min + 7 h 15 min $=$ 8 h 45 min. Take off the break: **8 h 15 min**` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Elapsed time", path: PATH }]}
      eyebrow="Maths explained · Years 7 and 8"
      h1="How to calculate elapsed time"
      lead="Elapsed time is how much time passes between a start and a finish: the length of a shift, a bus trip or a movie. It trips students up because clocks count in 60s and restart every 12 or 24 hours, so you can't just subtract like ordinary numbers. Below: the counting-on method, 12- and 24-hour time, crossing midnight, finding a start or finish time, and a calculator that shows every jump."
      quickAnswer="To find elapsed time, count on from the starting time: first to the next whole hour, then in whole hours, then the leftover minutes, and add the jumps. From 9:45 am to 2:20 pm is 15 min + 4 h + 20 min = 4 h 35 min. If the time passes midnight, split it there and add the two parts."
      toc={[
        ["method", "The counting-on method"],
        ["examples", "Worked examples"],
        ["calculator", "Calculator"],
        ["24-hour", "12- and 24-hour time"],
        ["midnight", "Crossing midnight"],
        ["start-finish", "Finding a start or finish time"],
        ["subtract", "Using subtraction"],
        ["decimal", "Decimal hours"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a time question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_elapsed_time"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Elapsed time: common questions"
      links={[
        { href: "/worksheets/year-8-time-zones", label: "Year 8 time and time zones worksheets" },
        { href: "/maths/speed-distance-time", label: "Speed, distance and time" },
        { href: "/worksheets/year-9-wages-and-overtime", label: "Year 9 wages and overtime worksheets" },
        { href: "/worksheets/year-8-speed-distance-time", label: "Year 8 speed, distance and time worksheets" },
        { href: "/year-8-maths-test", label: "Year 8 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a timetable question?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="method" className="tb-section" aria-labelledby="h-method">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-method" className="tb-h2 pg-h2">The counting-on method</h2>
          <MathMd md={R`Picture a timeline from the starting time to the finishing time, and jump along it in friendly pieces:

1. **Jump to the next whole hour.** From 9:45 am, that is 15 minutes to 10:00 am.
2. **Jump in whole hours** until you reach the hour of the finishing time. From 10:00 am to 2:00 pm is 4 hours.
3. **Jump the leftover minutes.** From 2:00 pm to 2:20 pm is 20 minutes.
4. **Add the jumps**, regrouping 60 minutes as 1 hour if the minutes reach 60 or more.`} />
          <div className="mx-formula"><MathMd md={R`$$15 \text{ min} + 4 \text{ h} + 20 \text{ min} = 4 \text{ h } 35 \text{ min}$$`} /></div>
          <MathMd md={R`Counting on works the same way whether the times are written in 12-hour or 24-hour time, and it never needs borrowing. Remember the two facts it rests on: **1 hour = 60 minutes** and **1 day = 24 hours**.`} />
        </div>
      </section>

      <section id="examples" className="tb-section" aria-labelledby="h-examples">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-examples" className="tb-h2 pg-h2">Worked examples</h2>
          <div className="mx-example">
            <p className="mx-example__k">Example 1: morning to afternoon</p>
            <MathMd md={R`A school excursion leaves at 9:45 am and gets back at 2:20 pm. How long is the excursion?

- 9:45 am to 10:00 am: **15 min**
- 10:00 am to 2:00 pm: **4 h** (10, 11, 12, 1, 2 is four jumps of an hour)
- 2:00 pm to 2:20 pm: **20 min**

Total: $15 + 20 = 35$ minutes and $4$ hours, so the excursion takes **4 h 35 min**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: 24-hour time on a timetable</p>
            <MathMd md={R`A country train leaves at 07:38 and arrives at 16:15. How long is the journey?

- 07:38 to 08:00: **22 min**
- 08:00 to 16:00: $16 - 8 =$ **8 h**
- 16:00 to 16:15: **15 min**

Total: $22 + 15 = 37$ minutes, so the journey takes **8 h 37 min**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Example 3: when the minutes add to more than 60</p>
            <MathMd md={R`A cricket match starts at 10:40 am and ends at 5:25 pm. How long does it last?

- 10:40 am to 11:00 am: **20 min**
- 11:00 am to 5:00 pm: **6 h**
- 5:00 pm to 5:25 pm: **25 min**

The minutes add to $20 + 25 = 45$, so the match lasts **6 h 45 min**. If the minute jumps had come to $70$, you would write that as $1$ h $10$ min and add the hour on.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Elapsed time calculator (with working)</h2>
          <p className="pg-intro">Find the time between two times, the finishing time after a duration, or the starting time before one. It accepts 12-hour or 24-hour times and shows each jump.</p>
          <ElapsedTimeCalc placement="concept_elapsed_time_calc" />
        </div>
      </section>

      <section id="24-hour" className="tb-section" aria-labelledby="h-24-hour">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-24-hour" className="tb-h2 pg-h2">12-hour and 24-hour time</h2>
          <MathMd md={R`12-hour time restarts at 12 twice a day and needs **am** (midnight to just before noon) or **pm** (noon to just before midnight). 24-hour time counts the hours from 00 to 23, so it never needs am or pm. Timetables, tickets and phones often use it, written as 14:20 or 1420.

| 12-hour | 24-hour |
|---|---|
| 12:00 am (midnight) | 00:00 |
| 12:30 am | 00:30 |
| 7:05 am | 07:05 |
| 12:00 pm (noon) | 12:00 |
| 1:15 pm | 13:15 |
| 4:50 pm | 16:50 |
| 11:59 pm | 23:59 |

- **pm to 24-hour:** add 12 to the hour, except for 12 pm itself. 4:50 pm becomes 16:50.
- **24-hour to pm:** for hours 13 to 23, subtract 12. 19:35 becomes 7:35 pm.
- **The midnight hour:** 00:30 is 12:30 am, not 0:30 am.`} />
        </div>
      </section>

      <section id="midnight" className="tb-section" aria-labelledby="h-midnight">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-midnight" className="tb-h2 pg-h2">Elapsed time across midnight</h2>
          <MathMd md={R`If the finishing time looks "earlier" than the starting time, the time has passed midnight. Split the time at midnight and add the two parts.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example</p>
            <MathMd md={R`An overnight bus leaves at 21:40 and arrives at 06:05 the next morning. How long is the trip?

Before midnight:
- 21:40 to 22:00: **20 min**
- 22:00 to 24:00 (midnight): **2 h**

After midnight:
- 00:00 to 06:00: **6 h**
- 06:00 to 06:05: **5 min**

Total: $2 + 6 = 8$ hours and $20 + 5 = 25$ minutes, so **8 h 25 min**.`} />
          </div>
          <MathMd md={R`Another way: add 24 hours to the finishing time, then count on as usual. 06:05 the next day is the same as "30:05", and from 21:40 to 30:05 is 8 h 25 min.`} />
        </div>
      </section>

      <section id="start-finish" className="tb-section" aria-labelledby="h-start-finish">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-start-finish" className="tb-h2 pg-h2">Finding a finishing time or a starting time</h2>
          <MathMd md={R`If you know the duration, add it on to find the finish, or count it back to find the start. Do the hours first, then the minutes, jumping through the whole hour when the minutes go past it.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the finishing time</p>
            <MathMd md={R`A movie starts at 7:50 pm and runs for 2 h 35 min. When does it finish?

- Add the hours: 7:50 pm + 2 h = 9:50 pm
- Add the minutes in two jumps: 10 min takes you to 10:00 pm, and the other 25 min takes you to **10:25 pm**.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the starting time</p>
            <MathMd md={R`A roast takes 1 h 50 min to cook and has to be ready at 6:15 pm. When should it go in the oven?

- Count back the hours: 6:15 pm − 1 h = 5:15 pm
- Count back the minutes in two jumps: 15 min takes you back to 5:00 pm, and the other 35 min takes you back to **4:25 pm**.

Check by counting on: 4:25 pm to 5:00 pm is 35 min, 5:00 pm to 6:00 pm is 1 h, and 6:00 pm to 6:15 pm is 15 min. That is 1 h 50 min ✓`} />
          </div>
        </div>
      </section>

      <section id="subtract" className="tb-section" aria-labelledby="h-subtract">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-subtract" className="tb-h2 pg-h2">Using subtraction instead</h2>
          <MathMd md={R`You can also subtract the times in 24-hour form, as long as you borrow **60 minutes**, not 100. For 9:45 am to 2:20 pm, write them as 09:45 and 14:20:

| | h | min |
|---|---|---|
| Finish | 14 | 20 |
| Borrow 1 hour | 13 | 80 |
| Start | 9 | 45 |
| Difference | 4 | 35 |

You can't take 45 from 20, so 1 hour becomes 60 minutes: $20 + 60 = 80$. Then $80 - 45 = 35$ minutes and $13 - 9 = 4$ hours, which gives **4 h 35 min**, the same as counting on.`} />
        </div>
      </section>

      <section id="decimal" className="tb-section" aria-labelledby="h-decimal">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-decimal" className="tb-h2 pg-h2">Hours and minutes as decimal hours</h2>
          <MathMd md={R`Pay rates and speeds use hours, so you often need an elapsed time as a decimal.

- **Minutes to decimal hours:** divide the minutes by 60. 4 h 35 min is $4 + \dfrac{35}{60} \approx 4.58$ hours.
- **Decimal hours to minutes:** multiply the decimal part by 60. 2.3 hours is 2 hours and $0.3 \times 60 = 18$ minutes, so 2 h 18 min.

| Minutes | 15 | 20 | 30 | 40 | 45 |
|---|---|---|---|---|---|
| Decimal hours | 0.25 | about 0.33 | 0.5 | about 0.67 | 0.75 |`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Subtracting times like decimals.** $14.20 - 9.45 = 4.75$ is not 4 h 75 min. An hour has 60 minutes, so count on or borrow 60: the answer is 4 h 35 min.
- **Reading decimal hours as minutes.** 2.3 hours is 2 h 18 min, not 2 h 30 min. Multiply the decimal part by 60.
- **Getting 12 am and 12 pm backwards.** 12 pm is noon and 12 am is midnight, so 11:30 am to 12:30 pm is 1 hour, not 13 hours.
- **Converting 24-hour time by dropping the 1.** 16:50 is 4:50 pm (subtract 12), not 6:50 pm.
- **Getting a negative answer across midnight.** From 21:40 to 06:05, the finishing time is on the next day. Split at midnight instead of subtracting.
- **Forgetting to regroup.** 3 h 75 min should be written as 4 h 15 min.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Try each one before you open the answer. A quick timeline sketch helps with the trickier ones.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Lost marks on a time question? Snap that question first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Time and duration by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-time-zones", text: "Durations with 12- and 24-hour time, timetables, and time differences between Australian states and other countries." },
              { slug: "year-8-speed-distance-time", text: "Using a journey time in hours and minutes to find speed or distance." },
              { slug: "year-9-wages-and-overtime", text: "Hours worked from start and finish times, breaks, and pay at normal and overtime rates." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
