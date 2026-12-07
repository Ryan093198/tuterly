// Negative numbers engine for NegativeNumbersCalc.jsx. Takes two numbers and
// one of the four operations, works out the answer with the sign rules
// written out step by step, and (optionally) checks a student's own answer,
// naming the usual slip when it spots one (right size, wrong sign). Plain
// arithmetic, no AI. Kept free of imports so the logic can be tested on its
// own.

export const OPS = {
  add: { sym: "+", tex: "+", label: "+ add" },
  sub: { sym: "−", tex: "-", label: "− subtract" },
  mul: { sym: "×", tex: "\\times", label: "× multiply" },
  div: { sym: "÷", tex: "\\div", label: "÷ divide" },
};

// Accepts ordinary hyphens, the proper minus sign and en dashes as minus.
export function parseNum(v) {
  const s = String(v ?? "")
    .trim()
    .replace(/[−–‒]/g, "-")
    .replace(/[\s,]/g, "")
    .replace(/^\((.*)\)$/, "$1");
  if (!s) return null;
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
  return Number(s);
}

// Up to dp decimal places, trailing zeros removed, no "-0".
export function fmt(n, dp = 4) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return String(Object.is(r, -0) ? 0 : r);
}
const isExact = (x, dp = 4) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
const clean = (x) => Number(fmt(x, 10));

// A number as LaTeX: proper minus sign, and brackets round a negative when
// it follows an operation sign, like 5 - (-3).
const tex = (x) => (x < 0 ? `-${fmt(-x)}` : fmt(x));
const texB = (x) => (x < 0 ? `(-${fmt(-x)})` : fmt(x));
const plain = (x) => (x < 0 ? `−${fmt(-x)}` : fmt(x));
const sizeOf = (x) => fmt(Math.abs(x));

function addSteps(a, b, steps) {
  const r = clean(a + b);
  if (a === 0 || b === 0) {
    steps.push(`Adding $0$ changes nothing, so the answer is the other number: $${tex(r)}$.`);
    return r;
  }
  const signA = a < 0 ? "negative" : "positive";
  if ((a < 0) === (b < 0)) {
    steps.push(`Both numbers are ${signA}, so add their sizes: $${sizeOf(a)} + ${sizeOf(b)} = ${fmt(Math.abs(a) + Math.abs(b))}$.`);
    steps.push(`Keep the shared sign: the answer is $${tex(r)}$.`);
  } else {
    const big = Math.abs(a) >= Math.abs(b) ? a : b;
    const small = big === a ? b : a;
    steps.push(`The signs are different, so subtract the smaller size from the larger: $${sizeOf(big)} - ${sizeOf(small)} = ${fmt(Math.abs(Math.abs(big) - Math.abs(small)))}$.`);
    if (r === 0) steps.push(`The sizes are equal, so they cancel out: the answer is $0$.`);
    else steps.push(`The answer takes the sign of the number with the larger size, $${tex(big)}$, so it is $${tex(r)}$.`);
  }
  const dir = b > 0 ? "right" : "left";
  steps.push(`On a number line: start at $${tex(a)}$ and move $${sizeOf(b)}$ to the ${dir}. You land on $${tex(r)}$.`);
  return r;
}

export function solve(op, aRaw, bRaw, mineRaw = "") {
  const a = parseNum(aRaw);
  const b = parseNum(bRaw);
  if (a === null || b === null) return { error: "Type a number in both boxes." };
  if (Number.isNaN(a) || Number.isNaN(b)) return { error: "Use numbers only, like -7 or 2.5. Type a minus sign in front of a negative number." };
  if (!OPS[op]) return { error: "Choose an operation." };
  const O = OPS[op];
  const steps = [];
  steps.push(`The question: $${tex(a)} ${O.tex} ${texB(b)}$`);
  let r;

  if (op === "add") {
    r = addSteps(a, b, steps);
  } else if (op === "sub") {
    const negB = b === 0 ? 0 : -b;
    steps.push(`Subtracting is the same as adding the opposite. The opposite of $${tex(b)}$ is $${tex(negB)}$, so rewrite it as $${tex(a)} + ${texB(negB)}$.`);
    if (b < 0) steps.push(`That is the "minus a negative is a plus" rule: the two minus signs next to each other become a plus.`);
    r = addSteps(a, negB, steps);
  } else {
    if (op === "div" && b === 0) return { error: "You can't divide by 0. Try a different second number." };
    const word = op === "mul" ? "Multiply" : "Divide";
    const size = op === "mul" ? Math.abs(a) * Math.abs(b) : Math.abs(a) / Math.abs(b);
    const sizeText = isExact(size) ? `= ${fmt(size)}` : `\\approx ${size.toFixed(4).replace(/0+$/, "")}`;
    steps.push(`${word} the sizes, ignoring the signs for now: $${sizeOf(a)} ${O.tex} ${sizeOf(b)} ${sizeText}$.`);
    r = clean(op === "mul" ? a * b : a / b);
    if (a === 0) {
      steps.push(`$0$ ${op === "mul" ? "times" : "divided by"} any number is $0$, and $0$ has no sign. The answer is $0$.`);
    } else if (op === "mul" && b === 0) {
      steps.push(`Any number times $0$ is $0$. The answer is $0$.`);
    } else {
      const negs = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0);
      if (negs === 0) steps.push(`Both numbers are positive, so the answer is positive.`);
      else if (negs === 1) steps.push(`Exactly one of the numbers is negative (the signs are different), so the answer is negative.`);
      else steps.push(`Both numbers are negative (the signs are the same), so the answer is positive.`);
      steps.push(`The answer is $${isExact(r) ? tex(r) : `${r < 0 ? "-" : ""}${Math.abs(r).toFixed(4).replace(/0+$/, "")}\\ldots`}$.`);
    }
  }

  const exact = isExact(r);
  const answer = `${plain(a)} ${O.sym} ${b < 0 ? `(${plain(b)})` : plain(b)} ${exact ? "=" : "≈"} ${exact ? plain(r) : (r < 0 ? "−" : "") + Math.abs(r).toFixed(4).replace(/0+$/, "")}`;

  let check = null;
  const mine = parseNum(mineRaw);
  if (mine !== null) {
    if (Number.isNaN(mine)) check = { ok: false, text: "Your answer isn't a number the checker can read. Type it like -12 or 3.5." };
    else if (Math.abs(mine - r) < (exact ? 1e-9 : 1e-4)) check = { ok: true, text: `Correct: ${plain(clean(mine))} is right.` };
    else if (r !== 0 && Math.abs(mine + r) < (exact ? 1e-9 : 1e-4)) check = { ok: false, text: `Right size, wrong sign. The answer is ${exact ? plain(r) : answer.split(/[=≈] /).pop()}. Check the sign rule in the working.` };
    else check = { ok: false, text: `Not quite. You wrote ${plain(clean(mine))}, but the answer is ${exact ? plain(r) : answer.split(/[=≈] /).pop()}. Follow the working below.` };
  }

  return { value: r, answer, steps, check };
}
