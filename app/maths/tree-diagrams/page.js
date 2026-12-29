import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import TreeDiagram from "@/components/maths/TreeDiagram";
import TreeDiagramCalc from "@/components/maths/TreeDiagramCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: probability tree diagrams, with and
// without replacement, dependent events and three-stage trees.
// Built by the daily page task (Dec 2026); not yet read by Ryan, so it's in
// UNREVIEWED_PATHS (lib/reviewed.js). Every example, practice answer and
// calculator test case was recomputed by script before publishing.

const PATH = "/maths/tree-diagrams";
const TITLE = "Probability Tree Diagrams: How to Draw and Use Them (Calculator) | Tuterly";
const DESCRIPTION =
  "How to draw a probability tree diagram, multiply along the branches and add the paths, with and without replacement, with worked examples and a free calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

// Worked example 1: 3 red, 2 blue, with replacement.
const TREE_WITH = {
  children: [
    { label: "Red", p: "3/5", children: [
      { label: "Red", p: "3/5", result: "9/25" },
      { label: "Blue", p: "2/5", result: "6/25" },
    ] },
    { label: "Blue", p: "2/5", children: [
      { label: "Red", p: "3/5", result: "6/25" },
      { label: "Blue", p: "2/5", result: "4/25" },
    ] },
  ],
};

// Worked example 2: 4 caramel, 6 mint, without replacement (products left unsimplified to match the working).
const TREE_WITHOUT = {
  children: [
    { label: "Caramel", p: "4/10", children: [
      { label: "Caramel", p: "3/9", result: "12/90" },
      { label: "Mint", p: "6/9", result: "24/90" },
    ] },
    { label: "Mint", p: "6/10", children: [
      { label: "Caramel", p: "4/9", result: "24/90" },
      { label: "Mint", p: "5/9", result: "30/90" },
    ] },
  ],
};

// Worked example 3: rain and a late bus (dependent events, decimals).
const TREE_BUS = {
  children: [
    { label: "Rain", p: "0.3", children: [
      { label: "Late", p: "0.4", result: "0.12" },
      { label: "On time", p: "0.6", result: "0.18" },
    ] },
    { label: "No rain", p: "0.7", children: [
      { label: "Late", p: "0.1", result: "0.07" },
      { label: "On time", p: "0.9", result: "0.63" },
    ] },
  ],
};

const FAQS = [
  { q: "How do you draw a probability tree diagram?", a: "Start with a dot. Draw one branch for each possible result of the first event and write its probability on the branch. From the end of each of those branches, draw a branch for each result of the second event, again with its probability. Each path from the start to an end is one outcome. Write the outcome and its probability at the end of the path." },
  { q: "Do you add or multiply on a tree diagram?", a: "Multiply along a path to find the probability of that one outcome, such as red then blue. Add down the ends of the paths when an event can happen in more than one way, such as one of each colour, which is red then blue or blue then red." },
  { q: "How does a tree diagram change without replacement?", a: "On the second set of branches the total goes down by one, because one item has already been taken. The colour that came out first also goes down by one. With 3 red and 2 blue, after a red the second branches are 2/4 red and 2/4 blue; after a blue they are 3/4 red and 1/4 blue." },
  { q: "How do you know a tree diagram is right?", a: "Two checks. The branches coming out of any one point must add to 1. And the probabilities at the ends of all the paths must add to 1. If either check fails, a branch probability is wrong." },
  { q: "When should I use a tree diagram instead of a table?", a: "A two-way table or grid is quickest when there are two stages with equally likely results, such as two dice. A tree diagram is better when the results aren't equally likely, when the second stage depends on the first (without replacement, or one event affecting another), or when there are three stages." },
  { q: "What year level learns tree diagrams?", a: "In the Victorian Curriculum 2.0 tree diagrams first appear in Year 8, for listing the outcomes of two events (VC2M8P02). Year 9 uses them for two-step experiments with and without replacement (VC2M9P01), and Year 10 extends them to three-step experiments, independence (VC2M10P02) and conditional probability (VC2M10P01). Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`A fair coin is tossed and a fair six-sided die is rolled. Draw a tree diagram and find the probability of a head and a $6$.`, a: R`$\tfrac{1}{2} \times \tfrac{1}{6} = \tfrac{1}{12}$` },
  { q: R`A bag holds $5$ green and $3$ yellow lollies. One is taken, its colour noted, and it is put back. Then a second is taken. Find P(two green) and P(one of each colour).`, a: R`P(two green) $= \tfrac{5}{8} \times \tfrac{5}{8} = \tfrac{25}{64}$. P(one of each) $= \tfrac{5}{8} \times \tfrac{3}{8} + \tfrac{3}{8} \times \tfrac{5}{8} = \tfrac{30}{64} = \tfrac{15}{32}$` },
  { q: R`The same bag of $5$ green and $3$ yellow lollies, but this time the first lolly is eaten. Find P(two yellow).`, a: R`$\tfrac{3}{8} \times \tfrac{2}{7} = \tfrac{6}{56} = \tfrac{3}{28}$` },
  { q: R`A class has $12$ girls and $13$ boys. A captain is chosen at random, then a vice-captain from the rest of the class. Find the probability both are girls.`, a: R`$\tfrac{12}{25} \times \tfrac{11}{24} = \tfrac{132}{600} = \tfrac{11}{50}$` },
  { q: R`Ella’s netball team has a $0.6$ chance of winning each game, and games are independent. Find the probability they win exactly one of their next two games.`, a: R`$0.6 \times 0.4 + 0.4 \times 0.6 = 0.24 + 0.24 = 0.48$` },
  { q: R`On the way to school there are two sets of traffic lights. The chance of a red at the first is $0.5$ and at the second is $0.3$, independently. Find the probability of at least one red.`, a: R`P(no reds) $= 0.5 \times 0.7 = 0.35$, so P(at least one red) $= 1 - 0.35 = 0.65$` },
  { q: R`The chance Ava’s alarm goes off is $0.9$. If it goes off, she is on time with probability $0.95$. If it doesn’t, she is on time with probability $0.4$. Find the probability she is on time.`, a: R`$0.9 \times 0.95 + 0.1 \times 0.4 = 0.855 + 0.04 = 0.895$` },
  { q: R`A drawer has $4$ black socks and $2$ white socks. Three socks are taken out without looking, one at a time. Find the probability all three are black.`, a: R`$\tfrac{4}{6} \times \tfrac{3}{5} \times \tfrac{2}{4} = \tfrac{24}{120} = \tfrac{1}{5}$` },
  { q: R`A bag has $2$ red and $3$ blue counters. Two are taken without replacement. Leo says P(two red) $= \tfrac{2}{5} \times \tfrac{2}{5} = \tfrac{4}{25}$. What did he do wrong, and what is the right answer?`, a: R`He didn’t take the first red out of the bag. After one red there is $1$ red left out of $4$: $\tfrac{2}{5} \times \tfrac{1}{4} = \tfrac{2}{20} = \tfrac{1}{10}$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Tree diagrams", path: PATH }]}
      eyebrow="Maths explained · Years 8 to 10"
      h1="Probability tree diagrams"
      lead="A tree diagram shows every outcome of two or more events, one set of branches for each stage, with a probability on every branch. Once it’s drawn, two rules do all the work: multiply along a path, and add the paths you need. Here’s how to draw one, how it changes without replacement, how to handle events that affect each other, and a calculator that draws the tree for you."
      quickAnswer="Draw one set of branches for each stage and write the probability on every branch. Multiply along a path to get the probability of that outcome: with 3 red and 2 blue counters, put back each time, P(red then red) = 3/5 × 3/5 = 9/25. Add the paths when an event can happen more than one way, and check that all the paths add to 1."
      toc={[
        ["what", "What a tree diagram shows"],
        ["drawing", "How to draw one"],
        ["without", "Without replacement"],
        ["dependent", "When one event affects another"],
        ["calculator", "Calculator"],
        ["three", "Three stages and ‘at least one’"],
        ["table", "Tree diagram or table?"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a tree diagram question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_tree_diagrams"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Tree diagrams: common questions"
      links={[
        { href: "/worksheets/year-8-probability", label: "Year 8 probability worksheets (tree, Venn and two-way tables)" },
        { href: "/worksheets/year-9-probability", label: "Year 9 probability worksheets (with and without replacement)" },
        { href: "/worksheets/year-10-probability", label: "Year 10 probability worksheets" },
        { href: "/maths-tests/year-9/probability-and-statistics", label: "Year 9 probability and statistics topic test" },
        { href: "/maths/probability", label: "How to calculate probability" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Lost marks on a tree diagram?"
      finalText="Snap the question with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="what" className="tb-section" aria-labelledby="h-what">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-what" className="tb-h2 pg-h2">What a tree diagram shows</h2>
          <MathMd md={R`A **tree diagram** lays out a probability experiment in stages. Each stage gets a set of branches, one for every result that could happen, with the probability written on the branch. Following one route from the start to an end, called a **path**, gives one outcome of the whole experiment.

Three rules cover almost every question:

1. **The branches from any one point add to $1$.** Something on those branches has to happen.
2. **Multiply along a path** to find the probability of that outcome.
3. **Add the ends of the paths** when the event you want can happen in more than one way.

As a final check, the probabilities at the ends of all the paths add to $1$.`} />
        </div>
      </section>

      <section id="drawing" className="tb-section" aria-labelledby="h-drawing">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-drawing" className="tb-h2 pg-h2">How to draw a tree diagram</h2>
          <div className="mx-example">
            <p className="mx-example__k">Worked example 1: two marbles, with replacement</p>
            <MathMd md={R`A bag has $3$ red and $2$ blue marbles. A marble is taken, its colour is noted and it is **put back**. Then a second marble is taken. Find the probability of two reds, and of one of each colour.

1. First draw: P(red) $= \tfrac{3}{5}$, P(blue) $= \tfrac{2}{5}$. Draw two branches.
2. The marble goes back, so the second draw is exactly the same: $\tfrac{3}{5}$ and $\tfrac{2}{5}$ from each first branch.
3. Multiply along each path to fill in the ends.`} />
            <TreeDiagram tree={TREE_WITH} label="Tree diagram for two draws with replacement from 3 red and 2 blue. First branches: red 3/5, blue 2/5. Second branches are the same. Outcomes: red red 9/25, red blue 6/25, blue red 6/25, blue blue 4/25." />
            <MathMd md={R`- P(two reds) $= \tfrac{3}{5} \times \tfrac{3}{5} = \tfrac{9}{25}$
- P(one of each) is two paths, red then blue **or** blue then red: $\tfrac{6}{25} + \tfrac{6}{25} = \tfrac{12}{25}$

Check: $\tfrac{9}{25} + \tfrac{6}{25} + \tfrac{6}{25} + \tfrac{4}{25} = \tfrac{25}{25} = 1$ ✓`} />
          </div>
        </div>
      </section>

      <section id="without" className="tb-section" aria-labelledby="h-without">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-without" className="tb-h2 pg-h2">Tree diagrams without replacement</h2>
          <MathMd md={R`When the first item is **not put back**, the second set of branches changes. The total drops by one, and so does the count of whatever came out first. So the second-stage fractions are different on each first branch.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 2: a box of chocolates</p>
            <MathMd md={R`A box has $10$ chocolates: $4$ caramel and $6$ mint. Mia eats two without looking. Find the probability that both are caramel, that she gets one of each, and that at least one is mint.

1. First chocolate: P(caramel) $= \tfrac{4}{10}$, P(mint) $= \tfrac{6}{10}$.
2. After a caramel, $9$ are left and $3$ are caramel: $\tfrac{3}{9}$ caramel, $\tfrac{6}{9}$ mint.
3. After a mint, $9$ are left and $5$ are mint: $\tfrac{4}{9}$ caramel, $\tfrac{5}{9}$ mint.`} />
            <TreeDiagram tree={TREE_WITHOUT} label="Tree diagram for two chocolates taken without replacement from 4 caramel and 6 mint. After caramel: caramel 3/9, mint 6/9. After mint: caramel 4/9, mint 5/9. Outcomes: 12/90, 24/90, 24/90 and 30/90." />
            <MathMd md={R`- P(both caramel) $= \tfrac{4}{10} \times \tfrac{3}{9} = \tfrac{12}{90} = \tfrac{2}{15}$
- P(one of each) $= \tfrac{24}{90} + \tfrac{24}{90} = \tfrac{48}{90} = \tfrac{8}{15}$
- P(at least one mint) is every path except caramel, caramel: $1 - \tfrac{2}{15} = \tfrac{13}{15}$

Check: $\tfrac{12 + 24 + 24 + 30}{90} = \tfrac{90}{90} = 1$ ✓. Leaving the ends over $90$ until the end makes adding paths easy.`} />
          </div>
        </div>
      </section>

      <section id="dependent" className="tb-section" aria-labelledby="h-dependent">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-dependent" className="tb-h2 pg-h2">When one event affects another</h2>
          <MathMd md={R`Tree diagrams aren’t only for bags and counters. Any time the chance of the second event depends on what happened first, the second branches carry different probabilities. Decimals work the same way as fractions.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 3: rain and a late bus</p>
            <MathMd md={R`On a school day the chance of rain is $0.3$. When it rains, Josh’s bus is late with probability $0.4$. When it doesn’t rain, the bus is late with probability $0.1$. Find the probability the bus is late.

1. First branches: rain $0.3$, no rain $1 - 0.3 = 0.7$.
2. After rain: late $0.4$, on time $0.6$. After no rain: late $0.1$, on time $0.9$.`} />
            <TreeDiagram tree={TREE_BUS} label="Tree diagram: rain 0.3 then late 0.4 or on time 0.6; no rain 0.7 then late 0.1 or on time 0.9. Outcomes 0.12, 0.18, 0.07 and 0.63." />
            <MathMd md={R`The bus can be late in two ways, so add those two paths:

$$P(\text{late}) = 0.3 \times 0.4 + 0.7 \times 0.1 = 0.12 + 0.07 = 0.19$$

Check: $0.12 + 0.18 + 0.07 + 0.63 = 1$ ✓. Because P(late) changes with the weather ($0.4$ or $0.1$), the two events are **not independent**.`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Tree diagram calculator</h2>
          <p className="pg-intro">Draw the tree for two draws from a bag, with or without replacement, or for two events with your own probabilities. You’ll get every path multiplied out, the common ‘same colour’ and ‘at least one’ answers, and the check that it all adds to 1.</p>
          <TreeDiagramCalc placement="concept_tree_diagrams_calc" />
        </div>
      </section>

      <section id="three" className="tb-section" aria-labelledby="h-three">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-three" className="tb-h2 pg-h2">Three stages and ‘at least one’</h2>
          <MathMd md={R`A third stage adds another set of branches to every end, so a three-stage tree with two results at each stage has $2 \times 2 \times 2 = 8$ paths. You rarely need to draw all of it. List only the paths the question asks about.

For **at least one**, it is usually quicker to find the one path where it doesn’t happen at all and take it from $1$.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example 4: guessing on a quiz</p>
            <MathMd md={R`A quiz has $3$ multiple-choice questions, each with $4$ options. Sam guesses every answer. Find the probability he gets all three right, exactly two right, and at least one right.

Each question: P(right) $= \tfrac{1}{4}$, P(wrong) $= \tfrac{3}{4}$, and the guesses are independent.

- **All three right** is one path: $\tfrac{1}{4} \times \tfrac{1}{4} \times \tfrac{1}{4} = \tfrac{1}{64}$
- **Exactly two right** is three paths (wrong on Q1, Q2 or Q3), each $\tfrac{1}{4} \times \tfrac{1}{4} \times \tfrac{3}{4} = \tfrac{3}{64}$, so $3 \times \tfrac{3}{64} = \tfrac{9}{64}$
- **At least one right** $= 1 - P(\text{all wrong}) = 1 - \left(\tfrac{3}{4}\right)^3 = 1 - \tfrac{27}{64} = \tfrac{37}{64}$`} />
          </div>
        </div>
      </section>

      <section id="table" className="tb-section" aria-labelledby="h-table">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-table" className="tb-h2 pg-h2">Tree diagram or table?</h2>
          <MathMd md={R`| Use a two-way table or grid when | Use a tree diagram when |
|---|---|
| there are exactly two stages | there are two or more stages |
| every result is equally likely (two dice, two coins) | the results have different probabilities |
| the second stage doesn’t depend on the first | the second stage depends on the first (without replacement, or one event affecting another) |

Two dice give $36$ equally likely pairs, which a grid shows at a glance. A tree for that would need $36$ paths. But the chocolates in Worked example 2 can’t go in a simple grid of equally likely cells, because the second chocolate depends on the first.`} />
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Adding along a path.** Along a path you multiply. $\tfrac{3}{5} + \tfrac{3}{5}$ is more than $1$, which is a sure sign something is wrong.
- **Forgetting to change the second branches without replacement.** If the first counter isn’t put back, both the total and that colour’s count drop by one.
- **Only counting one path for ‘one of each’.** Red then blue and blue then red are different paths. Add both.
- **Branches that don’t add to 1.** After a caramel, $\tfrac{3}{9} + \tfrac{6}{9} = 1$. If your branches give $\tfrac{3}{9} + \tfrac{6}{10}$, the denominators don’t match and one is wrong.
- **Working out ‘at least one’ the long way and missing a path.** Use $1 - P(\text{none})$ instead.
- **Simplifying the ends too early.** Leave the end probabilities over the same denominator (like $90$) until you have added the paths, then simplify.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Sketch a tree for each one, even a rough one. Decide first whether the second stage changes.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Forgot to take the first counter out of the bag? Snap the question and fix that step for good." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Tree diagrams by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-7-probability", text: "Sample spaces and probabilities for one-stage experiments, the starting point for every tree." },
              { slug: "year-8-probability", text: "Listing all the outcomes of two events with tree diagrams, two-way tables and Venn diagrams." },
              { slug: "year-9-probability", text: "Two-step experiments with and without replacement, using trees, tables and arrays." },
              { slug: "year-10-probability", text: "Three-step experiments, independence and conditional probability." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
