// Tree diagram engine for TreeDiagramCalc.jsx. Two jobs:
//   bag:    two draws from a bag of 2 or 3 colours, with or without
//           replacement (the branch fractions change on the second draw)
//   events: two events A and B, with P(A), P(B given A) and
//           P(B given not A), so it handles independent and dependent cases
// Exact fractions throughout, plain arithmetic, no AI. Kept free of imports
// so the logic can be tested on its own. Each result carries a `tree`
// ({ label, p, children }) that TreeDiagram.jsx draws.

export const MODES = {
  bag: "Bag of counters, two draws",
  events: "Two events",
};

export const START = {
  mode: "bag",
  names: ["Red", "Blue", ""],
  counts: ["3", "2", ""],
  replace: "without",
  a: "Rain",
  b: "Late",
  pA: "0.3",
  pBA: "0.4",
  pBnA: "0.1",
};

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export function frac(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
const mul = (a, b) => frac(a.n * b.n, a.d * b.d);
const add = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
const ONE = { n: 1, d: 1 };
const ZERO = { n: 0, d: 1 };
const value = (a) => a.n / a.d;

// "3/8", "0.375", "37.5%" or "1" to an exact fraction. null if empty, NaN if unreadable.
export function parseProb(raw) {
  const s = String(raw ?? "").trim().replace(/\s+/g, "");
  if (!s) return null;
  let m = s.match(/^(\d+)\/(\d+)$/);
  if (m) {
    const d = Number(m[2]);
    if (d === 0) return NaN;
    return frac(Number(m[1]), d);
  }
  m = s.match(/^(\d*\.?\d+)(%?)$/);
  if (!m) return NaN;
  const places = (m[1].split(".")[1] || "").length;
  if (places > 6) return NaN;
  const scale = 10 ** places;
  const f = frac(Math.round(Number(m[1]) * scale), scale);
  return m[2] ? frac(f.n, f.d * 100) : f;
}

const tex = (a) => (a.d === 1 ? String(a.n) : `\\tfrac{${a.n}}{${a.d}}`);
// Unsimplified product, e.g. 3/5 × 2/4 = 6/20, before simplifying.
const raw = (n, d) => (d === 1 ? String(n) : `\\tfrac{${n}}{${d}}`);
export const plain = (a) => (a.d === 1 ? String(a.n) : `${a.n}/${a.d}`);
const isDec = (a) => { let d = a.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
function decStr(x) {
  const r = Math.round(x * 1e4) / 1e4;
  return String(Object.is(r, -0) ? 0 : r);
}
// "0.25" when it terminates within 4 dp, otherwise "≈ 0.3333".
const decOf = (a) => (isDec(a) && Math.abs(value(a) * 1e4 - Math.round(value(a) * 1e4)) < 1e-9 ? `= ${decStr(value(a))}` : `≈ ${value(a).toFixed(4)}`);
// Show as a decimal when the user typed decimals, otherwise as a fraction.
const show = (a, asDec) => (asDec && isDec(a) && Math.abs(value(a) * 1e6 - Math.round(value(a) * 1e6)) < 1e-9 ? decStr(value(a)) : plain(a));
const showTex = (a, asDec) => (asDec && isDec(a) ? decStr(value(a)) : tex(a));
const answer = (a) => (a.d === 1 ? String(a.n) : `${plain(a)} ${decOf(a)}`);

function parseCount(rawv) {
  const s = String(rawv ?? "").trim();
  if (!s) return null;
  if (!/^\d+$/.test(s)) return NaN;
  return Number(s);
}

function solveBag({ names = [], counts = [], replace = "without" }) {
  const colours = [];
  for (let i = 0; i < 3; i++) {
    const c = parseCount(counts[i]);
    const name = String(names[i] ?? "").trim().slice(0, 8);
    if (c === null && !name) continue;
    if (c === null) return { error: `Enter how many ${name || "counters of colour " + (i + 1)} there are.` };
    if (Number.isNaN(c)) return { error: "Counts must be whole numbers, like 3." };
    if (c === 0) continue;
    if (c > 500) return { error: "Keep each count to 500 or fewer." };
    colours.push({ name: name || `Colour ${i + 1}`, count: c });
  }
  if (colours.length < 2) return { error: "Enter at least two colours with a count of 1 or more." };
  const lower = colours.map((c) => c.name.toLowerCase());
  if (new Set(lower).size !== lower.length) return { error: "Give each colour a different name." };
  const total = colours.reduce((s, c) => s + c.count, 0);
  const without = replace === "without";
  const t2 = without ? total - 1 : total;

  const steps = [];
  steps.push(`The bag has ${colours.map((c) => `${c.count} ${c.name.toLowerCase()}`).join(", ")}: $${total}$ counters in all.`);
  steps.push(`First draw: ${colours.map((c) => `P(${c.name.toLowerCase()}) $= ${raw(c.count, total)}$`).join(", ")}. These add to $1$.`);
  steps.push(without
    ? `Without replacement, the second draw has $${t2}$ counters left, and one fewer of whatever colour came out first.`
    : `With replacement, the counter goes back, so the second draw has the same $${total}$ counters and the same fractions.`);

  const outcomes = [];
  const tree = { children: [] };
  for (const c1 of colours) {
    const p1 = frac(c1.count, total);
    const node = { label: c1.name, p: plain(frac(c1.count, total)), pRaw: `${c1.count}/${total}`, children: [] };
    for (const c2 of colours) {
      const n2 = without && c2 === c1 ? c2.count - 1 : c2.count;
      if (n2 === 0) continue;
      const p2 = frac(n2, t2);
      const p = mul(p1, p2);
      const label = `${c1.name}, ${c2.name}`;
      node.children.push({ label: c2.name, pRaw: `${n2}/${t2}`, result: plain(p), outcome: label });
      outcomes.push({
        label,
        c1: c1.name,
        c2: c2.name,
        p,
        work: `$${raw(c1.count, total)} \\times ${raw(n2, t2)} = ${raw(c1.count * n2, total * t2)}${p.d !== total * t2 ? ` = ${tex(p)}` : ""}$`,
      });
    }
    tree.children.push(node);
  }
  steps.push("Multiply along each path to get the probability of that outcome.");
  const sum = outcomes.reduce((s, o) => add(s, o.p), ZERO);
  const same = outcomes.filter((o) => o.c1 === o.c2).reduce((s, o) => add(s, o.p), ZERO);
  const first = colours[0].name;
  const noFirst = outcomes.filter((o) => o.c1 !== first && o.c2 !== first).reduce((s, o) => add(s, o.p), ZERO);
  const atLeast = sub(ONE, noFirst);
  const summary = [
    { k: "Both the same colour", v: answer(same), how: "add the paths where both draws match" },
    { k: "Two different colours", v: answer(sub(ONE, same)), how: "1 − P(same colour)" },
    { k: `At least one ${first.toLowerCase()}`, v: answer(atLeast), how: `1 − P(no ${first.toLowerCase()})` },
  ];
  steps.push(`Check: all the outcome probabilities add to $${tex(sum)}$${sum.n === sum.d ? " ✓" : ""}.`);
  return {
    tree,
    outcomes: outcomes.map((o) => ({ label: o.label, work: o.work, answer: answer(o.p), dec: o.p.d === 1 ? "" : decOf(o.p) })),
    summary,
    steps,
    total: sum,
  };
}

function solveEvents({ a, b, pA, pBA, pBnA }) {
  const A = String(a ?? "").trim().slice(0, 8) || "A";
  const B = String(b ?? "").trim().slice(0, 8) || "B";
  if (A.toLowerCase() === B.toLowerCase()) return { error: "Give the two events different names." };
  const vals = [parseProb(pA), parseProb(pBA), parseProb(pBnA)];
  const labels = [`P(${A})`, `P(${B} given ${A})`, `P(${B} given not ${A})`];
  for (let i = 0; i < 3; i++) {
    if (vals[i] === null) return { error: `Enter ${labels[i]}.` };
    if (Number.isNaN(vals[i])) return { error: `${labels[i]} must be a fraction, decimal or percentage, like 1/4, 0.25 or 25%.` };
    if (value(vals[i]) > 1) return { error: `${labels[i]} can’t be more than 1.` };
  }
  const asDec = [pA, pBA, pBnA].every((s) => !String(s).includes("/"));
  const [p, q, r] = vals;
  const np = sub(ONE, p), nq = sub(ONE, q), nr = sub(ONE, r);
  const notA = `not ${A}`, notB = `not ${B}`;
  const paths = [
    { label: `${A} and ${B}`, x: p, y: q, a1: A, b1: B },
    { label: `${A} and ${notB}`, x: p, y: nq, a1: A, b1: notB },
    { label: `${notA} and ${B}`, x: np, y: r, a1: notA, b1: B },
    { label: `${notA} and ${notB}`, x: np, y: nr, a1: notA, b1: notB },
  ].map((o) => ({ ...o, p: mul(o.x, o.y) }));
  const S = (f) => show(f, asDec);
  const tree = {
    children: [
      { label: A, p: S(p), children: [
        { label: B, p: S(q), result: S(paths[0].p) },
        { label: notB, p: S(nq), result: S(paths[1].p) },
      ] },
      { label: notA, p: S(np), children: [
        { label: B, p: S(r), result: S(paths[2].p) },
        { label: notB, p: S(nr), result: S(paths[3].p) },
      ] },
    ],
  };
  const T = (f) => showTex(f, asDec);
  const steps = [
    `First branches: P(${A}) $= ${T(p)}$, so P(${notA}) $= 1 - ${T(p)} = ${T(np)}$.`,
    `After ${A}: P(${B}) $= ${T(q)}$ and P(${notB}) $= ${T(nq)}$. After ${notA}: P(${B}) $= ${T(r)}$ and P(${notB}) $= ${T(nr)}$.`,
    q.n * r.d === r.n * q.d
      ? `P(${B}) is the same on both sets of branches, so the events are independent.`
      : `P(${B}) changes depending on whether ${A} happened, so the events are not independent.`,
    "Multiply along each path, then add the paths that make up the event you want.",
  ];
  const pB = add(paths[0].p, paths[2].p);
  const exactlyOne = add(paths[1].p, paths[2].p);
  const atLeastOne = sub(ONE, paths[3].p);
  const fmtAns = (f) => (asDec && isDec(f) ? decStr(value(f)) : answer(f));
  const sum = paths.reduce((s, o) => add(s, o.p), ZERO);
  steps.push(`Check: the four paths add to $${T(sum)}$${sum.n === sum.d ? " ✓" : ""}.`);
  return {
    tree,
    outcomes: paths.map((o) => ({
      label: o.label,
      work: `$${T(o.x)} \\times ${T(o.y)} = ${T(o.p)}$`,
      answer: fmtAns(o.p),
      dec: asDec || o.p.d === 1 ? "" : decOf(o.p),
    })),
    summary: [
      { k: `P(${B})`, v: fmtAns(pB), how: `add the two paths that end in ${B}` },
      { k: "Exactly one happens", v: fmtAns(exactlyOne), how: "add the two middle paths" },
      { k: "At least one happens", v: fmtAns(atLeastOne), how: `1 − P(${notA} and ${notB})` },
    ],
    steps,
    total: sum,
  };
}

export function solveTree(v) {
  if (!v || !MODES[v.mode]) return { error: "Pick what kind of tree diagram you want." };
  return v.mode === "bag" ? solveBag(v) : solveEvents(v);
}
