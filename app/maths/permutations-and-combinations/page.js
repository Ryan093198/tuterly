import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";
import MathMd from "@/components/maths/MathMd";
import Practice from "@/components/maths/Practice";
import YearLinks from "@/components/maths/YearLinks";
import CountingCalc from "@/components/maths/CountingCalc";
import MethodStrip from "@/components/method/MethodStrip";

// Concept page with a calculator: factorials, the counting principle,
// permutations and combinations. Built by the daily page task (Dec 2026);
// not yet read by Ryan, so it's in UNREVIEWED_PATHS (lib/reviewed.js).
// Every example, practice answer and calculator test case was recomputed
// by script before publishing.

const PATH = "/maths/permutations-and-combinations";
const TITLE = "Permutations and Combinations: nPr, nCr and Factorials (with Calculator) | Tuterly";
const DESCRIPTION =
  "When order matters and when it doesn't: factorials, the counting principle, nPr and nCr, restrictions and repeated letters, with worked examples and a calculator.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const R = String.raw;

const FAQS = [
  { q: "What is the difference between a permutation and a combination?", a: "In a permutation the order matters; in a combination it doesn't. Picking a captain, vice-captain and treasurer from 8 people is a permutation, because swapping two people gives a different result: 8P3 = 336. Picking a committee of 3 from the same 8 is a combination, because the same 3 people make the same committee in any order: 8C3 = 56." },
  { q: "What are the formulas for nPr and nCr?", a: "nPr = n! ÷ (n − r)!, the number of ways to choose r things from n and put them in order. nCr = n! ÷ (r! × (n − r)!), the number of ways to choose r things from n when order doesn't matter. The two are linked: nCr = nPr ÷ r!, because each group of r can be ordered in r! ways." },
  { q: "Why is 0! equal to 1?", a: "Each factorial is the one before it multiplied by the next number: n! = n × (n − 1)!. Putting n = 1 gives 1! = 1 × 0!, so 0! must be 1. It also makes sense as a count: there is exactly one way to arrange nothing. Without 0! = 1, formulas such as 5C5 = 5! ÷ (5! × 0!) would not work." },
  { q: "How do I know if order matters?", a: "Ask whether swapping two of the chosen items gives a different result. Positions, roles, rankings, codes and seating plans change when you swap, so order matters. Teams, committees, groups, hands of cards and pizza toppings stay the same, so order doesn't matter." },
  { q: "How do I find nPr and nCr on a calculator?", a: "Most scientific calculators have nPr and nCr keys, often as a second function above the multiply or divide key. Type n, press nPr or nCr, type r and press equals: 8 nPr 3 gives 336 and 8 nCr 3 gives 56. The factorial key is usually labelled x!. Check the order of entry in your calculator's manual." },
  { q: "What year level learns permutations and combinations?", a: "In the Victorian Curriculum 2.0, counting principles and factorial notation are Year 10A probability (VC2M10AP01), including using them to calculate probabilities. Arrangements and selections are used again in senior maths. Schools sequence topics differently, so check your course." },
];

const PRACTICE = [
  { q: R`Evaluate $6!$.`, a: R`$6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720$` },
  { q: R`Simplify $\dfrac{9!}{7!}$ without a calculator.`, a: R`$\dfrac{9!}{7!} = 9 \times 8 = 72$` },
  { q: R`A club of $7$ members chooses a president and a vice-president. In how many ways can this be done?`, a: R`Order matters (the two roles are different): $^{7}P_{2} = 7 \times 6 = 42$` },
  { q: R`A pizza shop offers $10$ toppings. How many different pizzas have exactly $4$ different toppings?`, a: R`Order doesn't matter: $^{10}C_{4} = \dfrac{10 \times 9 \times 8 \times 7}{4!} = \dfrac{5040}{24} = 210$` },
  { q: R`How many $4$-digit PINs can be made from the digits $0$ to $9$ (a) if digits can repeat, (b) if no digit is used twice?`, a: R`(a) $10^4 = 10\,000$ (b) $^{10}P_{4} = 10 \times 9 \times 8 \times 7 = 5040$` },
  { q: R`How many different arrangements are there of the letters of LEVEL?`, a: R`$5$ letters with two Ls and two Es: $\dfrac{5!}{2!\,2!} = \dfrac{120}{4} = 30$` },
  { q: R`Six different books are put on a shelf. The two maths books must go at the two ends. How many arrangements are possible?`, a: R`The maths books fill the ends in $2!$ ways, and the other $4$ books fill the middle in $4!$ ways: $2 \times 24 = 48$` },
  { q: R`In a game you choose $6$ different numbers from $1$ to $45$, in any order. How many different entries are possible?`, a: R`$^{45}C_{6} = 8\,145\,060$` },
  { q: R`A bag holds $4$ red and $6$ blue marbles. Three are taken out at random, without replacement. Find the probability that all three are red.`, a: R`$\dfrac{^{4}C_{3}}{^{10}C_{3}} = \dfrac{4}{120} = \dfrac{1}{30}$` },
  { q: R`Show that $^{12}C_{10} = {}^{12}C_{2}$ and find its value.`, a: R`Choosing $10$ to take is the same as choosing $2$ to leave out. $^{12}C_{2} = \dfrac{12 \times 11}{2} = 66$` },
];

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: "/maths" }, { name: "Permutations and combinations", path: PATH }]}
      eyebrow="Maths explained · Years 10 and 10A"
      h1="Permutations and combinations"
      lead="How many ways can 8 swimmers fill the three places on a podium? How many ways can you pick 3 of them for a team? The two questions sound alike, but the first answer is 336 and the second is 56, because on a podium the order matters and in a team it doesn't. Here’s how factorials, the counting principle, permutations (nPr) and combinations (nCr) work, how to handle restrictions and repeated letters, and how to use counting to find probabilities, with a calculator that shows the working."
      quickAnswer="Order matters (positions, codes, rankings): use permutations, nPr = n! ÷ (n − r)!. Order doesn't matter (teams, groups, hands): use combinations, nCr = n! ÷ (r! × (n − r)!). For example, 8P3 = 8 × 7 × 6 = 336 and 8C3 = 336 ÷ 3! = 56."
      toc={[
        ["factorials", "Factorials"],
        ["principle", "The counting principle"],
        ["permutations", "Permutations"],
        ["combinations", "Combinations"],
        ["calculator", "Calculator"],
        ["which", "Does order matter?"],
        ["restrictions", "Restrictions and repeated letters"],
        ["probability", "Counting and probability"],
        ["mistakes", "Common mistakes"],
        ["practice", "Practice questions"],
        ["years", "By year level"],
        ["faq", "FAQ"],
      ]}
      ctaTitle="Stuck on a counting question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own. Years 7 to 10."
      placement="concept_permutations_combinations"
      pageType="WebPage"
      faqs={FAQS}
      faqTitle="Permutations and combinations: common questions"
      links={[
        { href: "/worksheets/year-10a-permutations-combinations", label: "Year 10A counting and arrangements worksheets" },
        { href: "/worksheets/year-10-probability", label: "Year 10 probability worksheets" },
        { href: "/worksheets/year-10-tree-diagrams", label: "Year 10 tree diagrams worksheets" },
        { href: "/maths/probability", label: "Probability explained" },
        { href: "/year-10-maths-test", label: "Year 10 maths practice test" },
        { href: "/maths", label: "All maths topics explained" },
      ]}
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      finalTitle="Got a permutations question wrong in homework?"
      finalText="Snap it with Tuterly. You’ll see every step of the working, then get fresh questions on the same skill until it’s mastered. Built for the Australian Curriculum by Bayside Academics."
    >
      <section id="factorials" className="tb-section" aria-labelledby="h-factorials">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-factorials" className="tb-h2 pg-h2">Factorials</h2>
          <MathMd md={R`The factorial of a whole number $n$, written $n!$ and read “$n$ factorial”, is every whole number from $n$ down to $1$ multiplied together:

$$n! = n \times (n - 1) \times (n - 2) \times \dots \times 2 \times 1$$

It counts the ways to arrange $n$ different things in a row. Three people, Ali, Bree and Cam, can stand in a line in $3! = 3 \times 2 \times 1 = 6$ ways: ABC, ACB, BAC, BCA, CAB and CBA. By definition, $0! = 1$.

Factorials grow very quickly: $5! = 120$, $10! = 3\,628\,800$, and $13!$ is already over $6$ billion.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: simplifying factorials</p>
            <MathMd md={R`Evaluate (a) $\dfrac{8!}{6!}$ and (b) $\dfrac{10!}{7!\,3!}$ without a calculator.

(a) Write the top until it reaches $6!$, then cancel:

$$\frac{8!}{6!} = \frac{8 \times 7 \times 6!}{6!} = 8 \times 7 = 56$$

(b) Cancel $7!$ first, then divide by $3! = 6$:

$$\frac{10!}{7!\,3!} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = \frac{720}{6} = 120$$`} />
          </div>
        </div>
      </section>

      <section id="principle" className="tb-section" aria-labelledby="h-principle">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-principle" className="tb-h2 pg-h2">The counting principle</h2>
          <MathMd md={R`If one choice can be made in $a$ ways and a second choice in $b$ ways, the two together can be made in $a \times b$ ways. This is the **multiplication principle** (or fundamental counting principle), and every formula on this page comes from it. Draw a box for each choice, write the number of options in each box, and multiply.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a meal deal</p>
            <MathMd md={R`A café meal deal is one main, one drink and one dessert. There are $4$ mains, $3$ drinks and $2$ desserts. How many different meal deals are there?

$$\boxed{4} \times \boxed{3} \times \boxed{2} = 24$$

Each of the $4$ mains can go with any of the $3$ drinks ($12$ pairs), and each pair with either dessert, giving $24$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: letters and digits</p>
            <MathMd md={R`A code is made of $3$ letters (A to Z) followed by $3$ digits ($0$ to $9$). Letters and digits can repeat. How many codes are possible?

1. Letters: $26 \times 26 \times 26 = 17\,576$
2. Digits: $10 \times 10 \times 10 = 1000$
3. Codes: $17\,576 \times 1000 = 17\,576\,000$

If the letters could **not** repeat, the letter boxes would hold $26$, $25$ and $24$, giving $15\,600 \times 1000 = 15\,600\,000$ codes.`} />
          </div>
        </div>
      </section>

      <section id="permutations" className="tb-section" aria-labelledby="h-permutations">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-permutations" className="tb-h2 pg-h2">Permutations: when order matters</h2>
          <MathMd md={R`A **permutation** is an arrangement where the order matters. The number of ways to choose $r$ things from $n$ different things and arrange them is

$$^{n}P_{r} = \frac{n!}{(n - r)!}$$

In practice it is the first $r$ factors of $n!$: start at $n$ and multiply $r$ numbers going down. Some books write $P(n, r)$ or $_{n}P_{r}$ for the same thing.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: a podium</p>
            <MathMd md={R`Eight swimmers race in a final. In how many ways can the gold, silver and bronze medals be awarded?

1. Gold can go to any of $8$ swimmers, then silver to any of the $7$ left, then bronze to any of the $6$ left.
2. Using the formula: $$^{8}P_{3} = \frac{8!}{5!} = 8 \times 7 \times 6 = 336$$

Order matters: Ana gold and Bea silver is a different result from Bea gold and Ana silver.`} />
          </div>
        </div>
      </section>

      <section id="combinations" className="tb-section" aria-labelledby="h-combinations">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-combinations" className="tb-h2 pg-h2">Combinations: when order doesn't matter</h2>
          <MathMd md={R`A **combination** is a selection where the order doesn't matter. The number of ways to choose $r$ things from $n$ is

$$^{n}C_{r} = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}$$

It is the permutation count divided by $r!$, because every group of $r$ can be put in order in $r!$ ways, and a combination counts that group only once:

$$^{n}C_{r} = \frac{^{n}P_{r}}{r!}$$`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: the same 8 swimmers, a team of 3</p>
            <MathMd md={R`The coach picks $3$ of the $8$ swimmers for a training squad. How many different squads are possible?

1. Ordered choices: $^{8}P_{3} = 336$.
2. The squad Ana, Bea, Cai is the same squad in any of its $3! = 6$ orders, so each squad was counted $6$ times.
3. $$^{8}C_{3} = \frac{336}{6} = 56$$

Same people, same $r$, but $56$ instead of $336$, because a squad has no first or last member.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: two choices in one question</p>
            <MathMd md={R`A committee of $2$ teachers and $3$ students is chosen from $4$ teachers and $6$ students. How many committees are possible?

1. Teachers: $^{4}C_{2} = \dfrac{4 \times 3}{2} = 6$
2. Students: $^{6}C_{3} = \dfrac{6 \times 5 \times 4}{6} = 20$
3. Each teacher pair can go with each student group, so multiply: $6 \times 20 = 120$`} />
          </div>
        </div>
      </section>

      <section id="calculator" className="tb-section" aria-labelledby="h-calculator">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-calculator" className="tb-h2 pg-h2">Permutations and combinations calculator</h2>
          <p className="pg-intro">Choose what to find, enter n (and r), and the calculator shows the formula, the cancelling and the exact answer.</p>
          <CountingCalc placement="concept_permutations_combinations_calc" />
        </div>
      </section>

      <section id="which" className="tb-section" aria-labelledby="h-which">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-which" className="tb-h2 pg-h2">Does order matter?</h2>
          <MathMd md={R`Ask yourself: if I swap two of the chosen items, do I get a different result?

| Situation | Swap two and it changes? | Use |
|---|---|---|
| First, second and third in a race | Yes | $^{n}P_{r}$ |
| Captain and vice-captain | Yes | $^{n}P_{r}$ |
| A PIN or locker code with no repeats | Yes | $^{n}P_{r}$ |
| A PIN where digits can repeat | Yes | $n^r$ |
| A team, squad or committee | No | $^{n}C_{r}$ |
| A hand of cards | No | $^{n}C_{r}$ |
| Lotto-style numbers | No | $^{n}C_{r}$ |

A “combination lock” is really a permutation: $1\text{-}2\text{-}3$ won't open a lock set to $3\text{-}2\text{-}1$.`} />
        </div>
      </section>

      <section id="restrictions" className="tb-section" aria-labelledby="h-restrictions">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-restrictions" className="tb-h2 pg-h2">Restrictions and repeated letters</h2>
          <MathMd md={R`Deal with the restriction **first**, then fill the rest. Two common tricks: glue items that must be together into one block, and divide by the arrangements of any repeated items.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: two friends who must sit together</p>
            <MathMd md={R`Five friends sit in a row for a photo. Mia and Noah insist on sitting next to each other. How many arrangements are possible? How many have them apart?

1. Glue Mia and Noah into one block. There are now $4$ things to arrange: $4! = 24$.
2. Inside the block they can sit Mia-Noah or Noah-Mia: $2! = 2$.
3. Together: $24 \times 2 = 48$.
4. With no restriction there are $5! = 120$ arrangements, so apart: $120 - 48 = 72$.`} />
          </div>
          <div className="mx-example">
            <p className="mx-example__k">Worked example: repeated letters</p>
            <MathMd md={R`How many different arrangements are there of the letters of BALLOON?

1. There are $7$ letters, so $7! = 5040$ if every letter were different.
2. The two Ls can swap without changing the word, and so can the two Os. Divide by $2!$ for each:
$$\frac{7!}{2!\,2!} = \frac{5040}{4} = 1260$$`} />
          </div>
        </div>
      </section>

      <section id="probability" className="tb-section" aria-labelledby="h-probability">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-probability" className="tb-h2 pg-h2">Using counting to find probabilities</h2>
          <MathMd md={R`When every outcome is equally likely,

$$P(\text{event}) = \frac{\text{number of ways the event can happen}}{\text{total number of outcomes}}$$

and both counts can come from $^{n}C_{r}$ or $^{n}P_{r}$. The [probability page](/maths/probability) covers the basics.`} />
          <div className="mx-example">
            <p className="mx-example__k">Worked example: choosing two students</p>
            <MathMd md={R`A group has $5$ girls and $3$ boys. Two are chosen at random to give a talk. What is the probability that both are girls?

1. Total ways to choose $2$ from $8$: $^{8}C_{2} = \dfrac{8 \times 7}{2} = 28$
2. Ways to choose $2$ girls from $5$: $^{5}C_{2} = \dfrac{5 \times 4}{2} = 10$
3. $$P(\text{both girls}) = \frac{10}{28} = \frac{5}{14}$$

Check with a tree diagram: $\dfrac{5}{8} \times \dfrac{4}{7} = \dfrac{20}{56} = \dfrac{5}{14}$ ✓`} />
          </div>
        </div>
      </section>

      <section id="mistakes" className="tb-section" aria-labelledby="h-mistakes">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-mistakes" className="tb-h2 pg-h2">Common mistakes</h2>
          <MathMd md={R`- **Using permutations for a group.** A committee of $3$ from $8$ is $^{8}C_{3} = 56$, not $^{8}P_{3} = 336$. If the people have no roles, order doesn't matter.
- **Adding instead of multiplying.** $4$ mains, $3$ drinks and $2$ desserts give $4 \times 3 \times 2 = 24$ meal deals, not $4 + 3 + 2 = 9$. Use “and” to mean multiply.
- **Treating $0!$ as $0$.** In fact $0! = 1$. Otherwise $^{5}C_{5} = \dfrac{5!}{5!\,0!}$ would mean dividing by zero, when there is clearly one way to choose all five.
- **Cancelling factorials like ordinary numbers.** $\dfrac{8!}{4!}$ is not $2!$. It is $8 \times 7 \times 6 \times 5 = 1680$.
- **Forgetting the order inside a block.** When two people must sit together, multiply by $2!$ for the two ways they can sit: $4! \times 2! = 48$, not $24$.
- **Forgetting repeated letters.** BALLOON has $\dfrac{7!}{2!\,2!} = 1260$ arrangements, not $7! = 5040$.`} />
        </div>
      </section>

      <section id="practice" className="tb-section" aria-labelledby="h-practice">
        <div className="tb-wrap pg-narrow">
          <h2 id="h-practice" className="tb-h2 pg-h2">Practice questions with answers</h2>
          <p className="pg-intro">Decide whether order matters before you open the answer.</p>
          <Practice items={PRACTICE} />
        </div>
      </section>

      <MethodStrip lead="Mixed up nPr and nCr in a test? Find the exact step that went wrong." />

      <section id="years" className="tb-section" aria-labelledby="h-years">
        <div className="tb-wrap">
          <h2 id="h-years" className="tb-h2 pg-h2">Counting and probability by year level</h2>
          <p className="pg-intro">Following the Victorian Curriculum 2.0. Schools sequence topics differently, so check your course.</p>
          <YearLinks
            rows={[
              { slug: "year-9-probability", text: "Listing outcomes of two-step experiments with tables and tree diagrams, the first counting by hand." },
              { slug: "year-10-tree-diagrams", text: "Multi-step chance experiments with tree diagrams, with and without replacement." },
              { slug: "year-10-probability", text: "Independent and dependent events, and conditional probability." },
              { slug: "year-10a-permutations-combinations", text: "The counting principle, factorial notation and arrangements, used to calculate probabilities." },
            ]}
          />
        </div>
      </section>
    </GuideShell>
  );
}
