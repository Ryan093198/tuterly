import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import BestFitCalc from "@/components/maths/BestFitCalc";
import ScatterPlot from "@/components/maths/ScatterPlot";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: drawing a line of best fit by eye, finding
// its equation, interpreting it, making predictions and the least squares
// line. Built by the daily page task (Dec 2026); not yet read by Ryan, so
// it's in UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer
// and calculator case was recomputed by script before publishing.

const PATH = "/maths/line-of-best-fit";
const TITLE = "Line of Best Fit: Draw It and Find the Equation | Tuterly";
const DESCRIPTION =
  "How to draw a line of best fit on a scatterplot, find its equation and use it to make predictions. Worked examples, practice and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

// Maximum temperature (°C) and hot chocolates sold at a netball canteen.
const CANTEEN = [[8, 46], [10, 43], [12, 36], [13, 37], [15, 30], [16, 27], [18, 22], [20, 15]].map(([x, y]) => ({ x, y }));
const SUNFLOWER = [[1, 8], [2, 11], [3, 19], [4, 22], [5, 30]].map(([x, y]) => ({ x, y }));

const FAQS = [
  { q: "What is a line of best fit?", a: "It is the straight line that follows the trend of the points on a scatterplot as closely as possible. Some points sit above it and some below, and the gaps balance out. You use it to describe the trend with an equation and to estimate values you didn’t measure." },
  { q: "Is a line of good fit the same as a line of best fit?", a: "Nearly. Australian Year 10 courses often say line of good fit for a line drawn by eye, because two careful students can draw slightly different lines and both be right. Line of best fit usually means the one line a calculator or spreadsheet works out, called the least squares line. Many teachers use the two names for the same thing." },
  { q: "Does a line of best fit have to go through the origin?", a: "No. Only let it pass through (0, 0) if that’s where the points lead. A line that is forced through the origin usually ends up with the wrong gradient, which makes every prediction worse." },
  { q: "Does it have to pass through any of the points?", a: "No. It can miss every data point and still be a very good line. The one point worth aiming for is the mean point, which is the average of the x-values paired with the average of the y-values. It is usually not a data point itself." },
  { q: "How many points should be above and below the line?", a: "Roughly the same number, spread along the whole line. Watch for a line with all the high points at one end and all the low points at the other. The count is even, but the line is tilted the wrong way." },
  { q: "How do I find a line of best fit in Excel or Google Sheets?", a: "Put the x-values in one column and the y-values in the next. =SLOPE(y-values, x-values) gives the gradient and =INTERCEPT(y-values, x-values) gives the y-intercept. Note that the y-values go first. You can also make a scatter chart and add a linear trendline with its equation showing." },
  { q: "What year level learns the line of best fit?", a: "In the Victorian Curriculum 2.0, Year 10 students construct scatterplots and consider a line of good fit (VC2M10ST02). Year 10A goes further, using digital tools to fit a straight line, make predictions and discuss their limits (VC2M10AST03). Schools order topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Find the mean point of $(2, 9)$, $(4, 13)$, $(6, 14)$ and $(8, 20)$.`, a: R`$\bar{x} = \frac{20}{4} = 5$ and $\bar{y} = \frac{56}{4} = 14$, so the mean point is $(5, 14)$.` },
  { q: R`A line of best fit passes through $(5, 12)$ and $(25, 52)$. Find its equation.`, a: R`$m = \frac{52 - 12}{25 - 5} = \frac{40}{20} = 2$, then $c = 12 - 2 \times 5 = 2$. The equation is $y = 2x + 2$.` },
  { q: R`A line drawn by eye goes through $(3, 40)$ and $(13, 15)$. Find its equation.`, a: R`$m = \frac{15 - 40}{13 - 3} = \frac{-25}{10} = -2.5$, then $c = 40 + 2.5 \times 3 = 47.5$. The equation is $y = -2.5x + 47.5$.` },
  { q: R`Nina draws a line of best fit with $7$ points above it and $1$ below. What should she change?`, a: R`The line is too low. She should slide it up until the points are balanced on both sides, then check the tilt still matches the trend.` },
  { q: R`For a group of adults, height $h$ cm and arm span $s$ cm follow $h = 0.9s + 16.5$. Predict the height of someone with an arm span of $170$ cm.`, a: R`$h = 0.9 \times 170 + 16.5 = 153 + 16.5 = 169.5$ cm` },
  { q: R`The fares for a set of taxi trips follow $C = 1.8d + 4.2$, where $C$ is in dollars and $d$ is in kilometres. What do $1.8$ and $4.2$ tell you?`, a: R`Each extra kilometre adds about \$1.80 to the fare. The $4.2$ is the fare when $d = 0$, so it is a fixed charge of about \$4.20 before the trip starts.` },
  { q: R`A data set has $x$-values from $12$ to $40$. Is each prediction interpolation or extrapolation? (a) $x = 25$ (b) $x = 41$ (c) $x = 5$`, a: R`(a) Interpolation, since $25$ is between $12$ and $40$. (b) and (c) Extrapolation, since both are outside the data. Of those two, $x = 5$ is the riskier one because it is further away.` },
  { q: R`A line of best fit is $y = 0.5x + 20$. Is the data point $(30, 31)$ above or below the line, and by how much?`, a: R`The line gives $y = 0.5 \times 30 + 20 = 35$. The point is at $31$, so it is $4$ **below** the line.` },
  { q: R`Use $y = -1.2x + 54$ to estimate the value of $x$ when $y = 30$.`, a: R`$30 = -1.2x + 54$, so $1.2x = 24$ and $x = 20$.` },
  { q: R`**Year 10A.** Find the least squares line for $(1, 3)$, $(2, 7)$, $(3, 8)$, $(4, 12)$ and $(5, 15)$.`, a: R`The mean point is $(3, 9)$. The products are $12, 2, 0, 3, 12$, which add to $29$. The squares are $4, 1, 0, 1, 4$, which add to $10$. So $m = 29 \div 10 = 2.9$ and $c = 9 - 2.9 \times 3 = 0.3$. The line is $y = 2.9x + 0.3$.` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Line of best fit", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="Line of best fit"
      lead="Real data never lands on a perfect line. A line of best fit cuts through the scatter so you can see the trend, write it as an equation and estimate values nobody measured. Here’s how to draw one that earns full marks, and how to use it without claiming too much."
      quickAnswer="To draw a line of best fit, plot the points, mark the mean point (average x, average y), then rule a line through it that follows the trend with roughly equal numbers of points on each side. For the equation, pick two points on the line that are far apart, find the gradient m, then use y = mx + c to find c."
      toc={[
        ["draw", "Drawing the line by eye"],
        ["equation", "Finding the equation"],
        ["meaning", "What the equation tells you"],
        ["predict", "Making predictions"],
        ["calculator", "Line of best fit calculator"],
        ["least-squares", "The least squares line"],
        ["outliers", "Outliers and cause"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a scatterplot question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_line_of_best_fit"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Line of best fit: common questions"
      links={[
        { href: "/worksheets/year-10-scatterplots", label: "Year 10 scatterplots and lines of good fit worksheets" },
        { href: "/maths/straight-line-graphs", label: "Straight line graphs and y = mx + c" },
        { href: "/maths/gradient", label: "Gradient from two points" },
        { href: "/maths/mean-median-mode", label: "Mean, median, mode and range" },
        { href: "/maths/standard-deviation", label: "Standard deviation" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a scatterplot?"
      finalText="Snap the question with Tuterly. You’ll see each step of the working, then practise fresh questions on the same skill until it sticks. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="draw" className="tb-section" aria-labelledby="h-draw">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-draw" className="tb-h2 pg-h2">How to draw a line of best fit by eye</h2>
          <MathMd md={R`1. **Plot the data.** The variable you think is doing the explaining goes on the $x$-axis.
2. **Check it looks straight.** If the points follow a curve, a straight line is the wrong tool.
3. **Mark the mean point** $(\bar{x}, \bar{y})$: the average of the $x$-values with the average of the $y$-values.
4. **Put a clear ruler through the mean point** and turn it until it follows the trend, with about as many points above as below along the whole length.
5. **Rule one thin line** across the data.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 1: the netball canteen</p>
            <MathMd md={R`A netball club records the maximum temperature and the number of hot chocolates it sells on eight Saturdays (made-up data).

| Temperature, $x$ (°C) | 8 | 10 | 12 | 13 | 15 | 16 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|
| Hot chocolates, $y$ | 46 | 43 | 36 | 37 | 30 | 27 | 22 | 15 |

**Find the mean point.** The $x$-values add to $112$ and the $y$-values add to $256$.
$$\bar{x} = \frac{112}{8} = 14 \qquad \bar{y} = \frac{256}{8} = 32$$

**Rule the line** through $(14, 32)$, sloping down with the points.`} />
            <ScatterPlot points={CANTEEN} line={{ m: -2.5, c: 67 }} marks={[{ x: 14, y: 32, label: "(14, 32)", at: "tr" }]} xLabel="Maximum temperature (°C)" yLabel="Hot chocolates sold" label="Scatterplot of hot chocolates sold against maximum temperature for eight Saturdays, with a line of best fit sloping down through the mean point (14, 32)" />
            <MathMd md={R`Three points are above this line, three are below and two are on it. The high and low ones are mixed along its length, so the line is balanced.`} />
          </div>
        </div>
      </section>

      <section id="equation" className="tb-section" aria-labelledby="h-equation">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-equation" className="tb-h2 pg-h2">How to find the equation of a line of best fit</h2>
          <MathMd md={R`Choose two points **on the line**, not just any two data points. Pick them far apart, ideally where the line crosses grid lines, because a small reading error matters less over a long distance.`} />
          <div className="mx-formula"><MathMd md={R`$$m = \frac{y_2 - y_1}{x_2 - x_1} \qquad y = mx + c$$`} /></div>
          <div className="mx-example">
            <p className="mx-example__k">Example 2: the equation of the canteen line</p>
            <MathMd md={R`The line above passes through $(10, 42)$ and $(18, 22)$.

**Gradient:**
$$m = \frac{22 - 42}{18 - 10} = \frac{-20}{8} = -2.5$$

**Intercept:** put $(10, 42)$ into $y = mx + c$.
$$42 = -2.5 \times 10 + c$$
$$42 = -25 + c$$
$$c = 67$$

**Equation:** $y = -2.5x + 67$

**Check with the mean point:** $-2.5 \times 14 + 67 = -35 + 67 = 32$ ✓`} />
          </div>
          <MathMd md={R`Look at what wasn't used: on the $10$ °C day the canteen sold $43$, so the data point is $(10, 43)$. The line passes through $(10, 42)$, just under it, and that's the one that goes into the working.

If your graph doesn't start at $x = 0$, don't read $c$ off the left edge. That edge isn't the $y$-axis. Work $c$ out as above.`} />
        </div>
      </section>

      <section id="meaning" className="tb-section" aria-labelledby="h-meaning">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-meaning" className="tb-h2 pg-h2">What the gradient and intercept mean</h2>
          <MathMd md={R`Questions often ask you to **interpret** the equation. That means a sentence about the situation, with units.

- **Gradient:** how much $y$ changes, on average, each time $x$ goes up by $1$. Here, for each extra degree, the club sells about $2.5$ fewer hot chocolates.
- **Intercept:** the value of $y$ when $x = 0$. Here the line says $67$ hot chocolates at $0$ °C. Nobody measured a day that cold, so treat it as where the line starts and not as a fact about the canteen.`} />
        </div>
      </section>

      <section id="predict" className="tb-section" aria-labelledby="h-predict">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-predict" className="tb-h2 pg-h2">Making predictions, and when to trust them</h2>
          <MathMd md={R`Predicting **inside** the range of your $x$-values is called **interpolation**. Predicting **outside** it is **extrapolation**, which assumes the trend keeps going where you have no evidence.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 3: three predictions from one line</p>
            <MathMd md={R`Use $y = -2.5x + 67$. The data runs from $8$ °C to $20$ °C.

**(a) How many hot chocolates on an $11$ °C day?**
$$y = -2.5 \times 11 + 67 = 39.5$$
About $40$. This is interpolation and the points sit close to the line, so it is a sensible estimate.

**(b) The club sold $30$. About how warm was it?**
$$30 = -2.5x + 67$$
$$2.5x = 37$$
$$x = 14.8$$
About $15$ °C.

**(c) How many on a $30$ °C day?**
$$y = -2.5 \times 30 + 67 = -8$$
You can't sell $-8$ drinks. This is extrapolation, well past the warmest day in the data, and the line has stopped making sense.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Line of best fit calculator</h2>
          <p className="pg-intro">Paste in your data for the least squares line, or type two points from a line you drew. It’s set up with the canteen data, so you can see how close the line drawn by eye was.</p>
          <BestFitCalc placement="concept_line_of_best_fit_calc" />
        </div>
      </section>

      <section id="least-squares" className="tb-section" aria-labelledby="h-least-squares">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-least-squares" className="tb-h2 pg-h2">The least squares line (Year 10A)</h2>
          <MathMd md={R`Two people drawing by eye get two slightly different lines. Calculators and spreadsheets remove the guesswork with one rule: measure the vertical gap from each point to the line, square the gaps, and choose the line where those squares add to the smallest total. It always passes through the mean point.

You'll normally let technology do it, but it's worth doing once by hand with a small data set.`} />
          <div className="mx-example">
            <p className="mx-example__k">Example 4: least squares by hand</p>
            <MathMd md={R`A sunflower's height is measured once a week: $(1, 8)$, $(2, 11)$, $(3, 19)$, $(4, 22)$ and $(5, 30)$, in weeks and centimetres.

**Mean point:** $\bar{x} = \frac{15}{5} = 3$ and $\bar{y} = \frac{90}{5} = 18$.

**Fill in the table:**`} />
            <div className="mx-table mx-table--tight">
              <table>
                <thead><tr><th>x</th><th>y</th><th>x − 3</th><th>y − 18</th><th>Product</th><th>(x − 3)²</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>8</td><td>−2</td><td>−10</td><td>20</td><td>4</td></tr>
                  <tr><td>2</td><td>11</td><td>−1</td><td>−7</td><td>7</td><td>1</td></tr>
                  <tr><td>3</td><td>19</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
                  <tr><td>4</td><td>22</td><td>1</td><td>4</td><td>4</td><td>1</td></tr>
                  <tr><td>5</td><td>30</td><td>2</td><td>12</td><td>24</td><td>4</td></tr>
                  <tr><th>Total</th><td></td><td></td><td></td><th>55</th><th>10</th></tr>
                </tbody>
              </table>
            </div>
            <MathMd md={R`**Gradient:** total of the products divided by the total of the squares.
$$m = \frac{55}{10} = 5.5$$

**Intercept:** use the mean point.
$$c = 18 - 5.5 \times 3 = 1.5$$

The line is $y = 5.5x + 1.5$, so the sunflower grew about $5.5$ cm a week.`} />
            <ScatterPlot points={SUNFLOWER} line={{ m: 5.5, c: 1.5 }} marks={[{ x: 3, y: 18, label: "(3, 18)", at: "br" }]} xLabel="Week" yLabel="Height (cm)" label="Scatterplot of sunflower height against week with the least squares line y = 5.5x + 1.5 through the mean point (3, 18)" />
          </div>
        </div>
      </section>

      <section id="outliers" className="tb-section" aria-labelledby="h-outliers">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-outliers" className="tb-h2 pg-h2">Outliers, and what the line can’t tell you</h2>
          <MathMd md={R`An **outlier** is a point well away from the pattern. Check it for a recording mistake first. If it's real, keep it on the graph and mention it, but don't let one odd point drag a line drawn by eye away from all the others. A least squares line can't ignore it, so one outlier near the end of the data can swing the gradient noticeably.

A close fit also doesn't prove that one thing **causes** the other. Shoe size and reading age rise together in primary school, but bigger shoes don't teach anyone to read. Both go up with age.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Joining the dots.** A line of best fit is one straight ruled line, not a zigzag through every point.
- **Joining the first point to the last.** Those two might be the least typical points you have. Balance the line against all of them.
- **Forcing the line through $(0, 0)$.** Only do that if the points lead there.
- **Using data points that aren't on the line.** The gradient has to come from two points the line passes through.
- **Losing the negative.** If the line slopes down from left to right, $m$ must be negative. Check that before you find $c$.
- **Reading $c$ from a graph that doesn't start at $x = 0$.** Calculate it instead.
- **Rounding too early.** Keep the full gradient in your calculator while you find $c$ and make predictions, then round the final answer.
- **Treating a prediction as exact.** Write "about $40$", and say if you had to go outside the data.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">The first nine suit Year 10. The last one uses the least squares method. Try each one before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Got a scatterplot question wrong? Snap that one first." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">What leads up to it, by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-8-gradient", text: "Gradient from a graph and from two points, the first half of finding the equation." },
              { slug: "year-9-linear-equations", text: "Straight line graphs and their equations." },
              { slug: "year-10-scatterplots", text: "Scatterplots, describing association and drawing a line of good fit." },
              { slug: "year-10a-standard-deviation", text: "Distances from the mean, the same idea the least squares table uses." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
