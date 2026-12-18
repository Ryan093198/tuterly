// Linear inequality solver for InequalityCalc.jsx. Reads something like
// "5 - 3x > 17", "2(x + 6) < 5x - 9", "(x - 3)/4 >= 2" or "-5 < 2x + 3 <= 11",
// solves it with exact fractions, and returns the steps, the answer and the
// data for a number line. Plain JavaScript with no React, so the checking
// script can run the same code.

import { frac, fAdd, fSub, fMul, fDiv, fVal, fIsZero, fTex, gcd } from "./calc-utils";

const ZERO = frac(0);
const ONE = frac(1);

// ── Parsing ───────────────────────────────────────────────────────────
// Each side becomes a linear form { a, b } meaning a·x + b, with exact
// fractions. Products of two x terms are rejected (not linear).

function tokenise(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const txt = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(txt)) throw new Error(`“${txt}” isn’t a number I can read.`);
      out.push({ t: "num", v: txt });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) { out.push({ t: "var", v: ch }); i++; continue; }
    if ("+-*/()".includes(ch)) { out.push({ t: ch }); i++; continue; }
    throw new Error(`I can’t read the “${ch}”.`);
  }
  return out;
}

function decFrac(txt) {
  const [w, d = ""] = txt.split(".");
  const scale = 10 ** d.length;
  return frac(Number(w || "0") * scale + Number(d || "0"), scale);
}

function parseSide(text, state) {
  const toks = tokenise(text);
  if (!toks.length) throw new Error("One side of the inequality is empty.");
  let p = 0;
  const peek = () => toks[p];
  const lin = (a, b) => ({ a, b });
  const add = (u, v) => lin(fAdd(u.a, v.a), fAdd(u.b, v.b));
  const sub = (u, v) => lin(fSub(u.a, v.a), fSub(u.b, v.b));
  const mul = (u, v) => {
    if (!fIsZero(u.a) && !fIsZero(v.a)) throw new Error("That has x multiplied by x, so it isn’t a linear inequality.");
    return lin(fAdd(fMul(u.a, v.b), fMul(v.a, u.b)), fMul(u.b, v.b));
  };
  const div = (u, v) => {
    if (!fIsZero(v.a)) throw new Error("Dividing by an expression with x in it makes this non-linear. Try a different question.");
    if (fIsZero(v.b)) throw new Error("That divides by zero.");
    return lin(fDiv(u.a, v.b), fDiv(u.b, v.b));
  };

  function factor() {
    const tk = peek();
    if (!tk) throw new Error("The inequality seems to end too early.");
    if (tk.t === "-") { p++; const f = factor(); return lin(fSub(ZERO, f.a), fSub(ZERO, f.b)); }
    if (tk.t === "+") { p++; return factor(); }
    if (tk.t === "num") { p++; return lin(ZERO, decFrac(tk.v)); }
    if (tk.t === "var") {
      p++;
      if (state.letter && state.letter !== tk.v) throw new Error(`Use one letter only. I found ${state.letter} and ${tk.v}.`);
      state.letter = tk.v;
      return lin(ONE, ZERO);
    }
    if (tk.t === "(") {
      p++;
      state.brackets = true;
      const e = expr();
      if (!peek() || peek().t !== ")") throw new Error("A bracket isn’t closed.");
      p++;
      return e;
    }
    throw new Error(`I wasn’t expecting “${tk.t}” there.`);
  }
  function term() {
    let v = factor();
    for (;;) {
      const tk = peek();
      if (!tk) break;
      if (tk.t === "*") { p++; v = mul(v, factor()); }
      else if (tk.t === "/") { p++; state.fractions = true; v = div(v, factor()); }
      else if (tk.t === "num" || tk.t === "var" || tk.t === "(") v = mul(v, factor());
      else break;
    }
    return v;
  }
  function expr() {
    let v = term();
    for (;;) {
      const tk = peek();
      if (tk && tk.t === "+") { p++; v = add(v, term()); }
      else if (tk && tk.t === "-") { p++; v = sub(v, term()); }
      else break;
    }
    return v;
  }
  const v = expr();
  if (p < toks.length) throw new Error(`I wasn’t expecting “${toks[p].v ?? toks[p].t}” there.`);
  return v;
}

// ── Output helpers ────────────────────────────────────────────────────

const OPS = { "<": "<", ">": ">", "<=": "≤", ">=": "≥" };
const TEX = { "<": "<", ">": ">", "<=": "\\le", ">=": "\\ge" };
const FLIP = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
const WORD = { "<": "less than", ">": "greater than", "<=": "less than or equal to", ">=": "greater than or equal to" };

// a·x + b as LaTeX: 3x - 5, -x + \frac{1}{2}, 7.
function linTex({ a, b }, x) {
  const parts = [];
  if (!fIsZero(a)) {
    const abs = frac(Math.abs(a.n), a.d);
    const coef = abs.n === 1 && abs.d === 1 ? "" : fTex(abs);
    parts.push(`${a.n < 0 ? "-" : ""}${coef}${x}`);
  }
  if (!fIsZero(b) || !parts.length) {
    if (!parts.length) parts.push(fTex(b));
    else parts.push(`${b.n < 0 ? "-" : "+"} ${fTex(frac(Math.abs(b.n), b.d))}`);
  }
  return parts.join(" ");
}

// The student's own input as LaTeX, close to how they typed it.
function inputTex(s) {
  return s
    .replace(/<=/g, " \\le ")
    .replace(/>=/g, " \\ge ")
    .replace(/\*/g, " \\times ")
    .replace(/\s+/g, " ")
    .trim();
}

const lcm = (a, b) => (a / gcd(a, b)) * b;
const scale = (u, k) => ({ a: fMul(u.a, k), b: fMul(u.b, k) });
const numText = (f) => {
  if (f.d === 1) return String(f.n).replace("-", "−");
  const dec = fVal(f);
  const round = Math.round(dec * 1000) / 1000;
  return `${f.n}/${f.d}`.replace("-", "−") + ` (${Math.abs(round - dec) < 1e-12 ? "" : "about "}${String(round).replace("-", "−")})`;
};
const valTex = (f) => {
  if (f.d === 1) return String(f.n);
  const dec = fVal(f);
  const round = Math.round(dec * 1000) / 1000;
  return `${fTex(f)} ${Math.abs(round - dec) < 1e-12 ? "=" : "\\approx"} ${round}`;
};

// Normalise what people type: unicode signs, "≤", "=<", "≥", "=>", and
// the multiplication and minus characters.
function normalise(raw) {
  return String(raw ?? "")
    .replace(/[−–—]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/≤|=</g, "<=")
    .replace(/≥|=>/g, ">=")
    .trim();
}

// ── Solving ───────────────────────────────────────────────────────────

export function solve(raw, testRaw = "") {
  const s = normalise(raw);
  if (!s) return { error: "Type an inequality, such as 5 - 3x > 17." };
  if (s.includes("=") && !/[<>]/.test(s)) return { error: "That’s an equation. Use <, >, <= or >= to make it an inequality." };
  const pieces = s.split(/(<=|>=|<|>)/);
  const sides = pieces.filter((_, i) => i % 2 === 0);
  const ops = pieces.filter((_, i) => i % 2 === 1);
  if (ops.length === 0) return { error: "Include an inequality sign: <, >, <= or >=." };
  if (ops.length > 2) return { error: "I can solve one inequality, or a double one like -5 < 2x + 3 <= 11." };
  if (/=/.test(sides.join(""))) return { error: "Use <= or >= for “or equal to”, not =." };

  const state = { letter: null, brackets: false, fractions: false };
  let forms;
  try {
    forms = sides.map((t) => parseSide(t, state));
  } catch (e) {
    return { error: e.message };
  }
  const x = state.letter || "x";
  if (!state.letter) return { error: "There’s no letter to solve for. Include one, such as x." };

  const res = ops.length === 1
    ? solveSingle(forms[0], ops[0], forms[1], x, state, s)
    : solveDouble(forms, ops, x, state, s);
  if (res.error) return res;

  // Optional: test a value in the original inequality.
  const tv = String(testRaw ?? "").replace(/[−–]/g, "-").trim();
  if (tv) {
    if (!/^-?(\d+\.?\d*|\.\d+)(\/\d+)?$/.test(tv)) return { ...res, test: { error: "Type the test value as a number, like 4, -2.5 or 3/4." } };
    const [top, bot = "1"] = tv.split("/");
    if (Number(bot) === 0) return { ...res, test: { error: "That test value divides by zero." } };
    const neg = top.startsWith("-");
    let v = decFrac(neg ? top.slice(1) : top);
    if (neg) v = fSub(ZERO, v);
    v = fDiv(v, frac(Number(bot)));
    res.test = testValue(forms, ops, v, x);
  }
  return res;
}

const holds = (l, op, r) => {
  const d = fVal(fSub(l, r));
  const eps = 1e-12;
  if (op === "<") return d < -eps;
  if (op === ">") return d > eps;
  if (op === "<=") return d <= eps;
  return d >= -eps;
};
const at = (u, v) => fAdd(fMul(u.a, v), u.b);

function testValue(forms, ops, v, x) {
  const vals = forms.map((f) => at(f, v));
  let ok = true;
  const bits = [];
  for (let i = 0; i < ops.length; i++) {
    const good = holds(vals[i], ops[i], vals[i + 1]);
    ok = ok && good;
    bits.push(`$${fTex(vals[i])} ${TEX[ops[i]]} ${fTex(vals[i + 1])}$ is ${good ? "true" : "false"}`);
  }
  return { ok, text: `When $${x} = ${fTex(v)}$: ${bits.join(", and ")}. So $${x} = ${fTex(v)}$ ${ok ? "**is** a solution" : "is **not** a solution"}.` };
}

function solveSingle(L0, op0, R0, x, state, s) {
  const steps = [`Start with $${inputTex(s)}$.`];
  let L = L0, R = R0, op = op0;
  // Clear fractions and decimals first by multiplying by the lowest common
  // denominator, which is positive, so the sign never changes here.
  const k0 = [L.a, L.b, R.a, R.b].reduce((m, f) => lcm(m, f.d), 1);
  if (k0 > 1) {
    L = scale(L, frac(k0)); R = scale(R, frac(k0));
    steps.push(`Multiply both sides by $${k0}$ to clear the ${state.fractions ? "fractions" : "decimals"}. $${k0}$ is positive, so the sign stays the same: $${linTex(L, x)} ${TEX[op]} ${linTex(R, x)}$.`);
  } else if (state.brackets) {
    steps.push(`Expand the brackets and simplify each side: $${linTex(L, x)} ${TEX[op]} ${linTex(R, x)}$.`);
  }
  // Gather the letter on the left.
  if (!fIsZero(R.a)) {
    const t = R.a;
    L = { a: fSub(L.a, t), b: L.b };
    R = { a: ZERO, b: R.b };
    const tt = linTex({ a: frac(Math.abs(t.n), t.d), b: ZERO }, x);
    steps.push(`${t.n > 0 ? "Subtract" : "Add"} $${tt}$ ${t.n > 0 ? "from" : "to"} both sides: $${linTex(L, x)} ${TEX[op]} ${linTex(R, x)}$.`);
  }
  if (fIsZero(L.a)) {
    const ok = holds(L.b, op, R.b);
    steps.push(`The ${x} terms cancel, leaving $${fTex(L.b)} ${TEX[op]} ${fTex(R.b)}$, which is ${ok ? "always true" : "never true"}.`);
    return {
      steps,
      kind: ok ? "all" : "none",
      answer: ok ? `Every number is a solution` : `No solution`,
      answerTex: null,
      line: null,
      letter: x,
    };
  }
  if (!fIsZero(L.b)) {
    const t = L.b;
    R = { a: ZERO, b: fSub(R.b, t) };
    L = { a: L.a, b: ZERO };
    steps.push(`${t.n > 0 ? "Subtract" : "Add"} $${fTex(frac(Math.abs(t.n), t.d))}$ ${t.n > 0 ? "from" : "to"} both sides: $${linTex(L, x)} ${TEX[op]} ${fTex(R.b)}$.`);
  }
  const k = L.a;
  const val = fDiv(R.b, k);
  if (!(k.n === 1 && k.d === 1)) {
    if (k.n < 0) {
      const nop = FLIP[op];
      steps.push(`Divide both sides by $${fTex(k)}$. **Dividing by a negative number reverses the sign**, so $${TEX[op]}$ becomes $${TEX[nop]}$: $${x} ${TEX[nop]} ${fTex(val)}$.`);
      op = nop;
    } else {
      steps.push(`Divide both sides by $${fTex(k)}$. It’s positive, so the sign stays the same: $${x} ${TEX[op]} ${fTex(val)}$.`);
    }
  }
  const strict = op === "<" || op === ">";
  steps.push(`$${x}$ is ${WORD[op]} $${valTex(val)}$. On a number line, draw ${strict ? "an open" : "a closed"} circle at $${fTex(val)}$ ${strict ? "(it isn’t included)" : "(it is included)"} with an arrow pointing ${op[0] === "<" ? "left" : "right"}.`);
  return {
    steps,
    kind: "ray",
    answer: `${x} ${OPS[op]} ${numText(val)}`,
    answerTex: `${x} ${TEX[op]} ${fTex(val)}`,
    line: { kind: "ray", at: fVal(val), atLabel: fTex(val), closed: !strict, dir: op[0] === "<" ? "left" : "right" },
    letter: x,
    value: val,
    op,
  };
}

function solveDouble(forms, ops, x, state, s) {
  const [A, M, B] = forms;
  if (!fIsZero(A.a) || !fIsZero(B.a)) return { error: `In a double inequality, keep ${x} in the middle only, like -5 < 2${x} + 3 <= 11.` };
  if (fIsZero(M.a)) return { error: `Put ${x} in the middle part, like -5 < 2${x} + 3 <= 11.` };
  const up = (o) => o === "<" || o === "<=";
  if (up(ops[0]) !== up(ops[1])) return { error: "Both signs in a double inequality must point the same way, like -5 < 2x + 3 <= 11." };
  const steps = [`Start with $${inputTex(s)}$. Whatever you do to the middle, do to all three parts.`];
  let lo = A.b, mid = M, hi = B.b, o1 = ops[0], o2 = ops[1];
  const show = () => `$${fTex(lo)} ${TEX[o1]} ${linTex(mid, x)} ${TEX[o2]} ${fTex(hi)}$`;
  const k0 = [lo, hi, mid.a, mid.b].reduce((m, f) => lcm(m, f.d), 1);
  if (k0 > 1) {
    lo = fMul(lo, frac(k0)); hi = fMul(hi, frac(k0)); mid = scale(mid, frac(k0));
    steps.push(`Multiply all three parts by $${k0}$ to clear the ${state.fractions ? "fractions" : "decimals"}: ${show()}.`);
  } else if (state.brackets) {
    steps.push(`Expand the middle: ${show()}.`);
  }
  if (!fIsZero(mid.b)) {
    const t = mid.b;
    lo = fSub(lo, t); hi = fSub(hi, t); mid = { a: mid.a, b: ZERO };
    steps.push(`${t.n > 0 ? "Subtract" : "Add"} $${fTex(frac(Math.abs(t.n), t.d))}$ ${t.n > 0 ? "from" : "to"} all three parts: ${show()}.`);
  }
  const k = mid.a;
  if (!(k.n === 1 && k.d === 1)) {
    lo = fDiv(lo, k); hi = fDiv(hi, k); mid = { a: ONE, b: ZERO };
    if (k.n < 0) {
      o1 = FLIP[o1]; o2 = FLIP[o2];
      steps.push(`Divide all three parts by $${fTex(k)}$. It’s negative, so **both signs reverse**: ${show()}.`);
    } else {
      steps.push(`Divide all three parts by $${fTex(k)}$: ${show()}.`);
    }
  }
  // Write it smallest number first.
  if (!up(o1)) {
    [lo, hi] = [hi, lo];
    [o1, o2] = [FLIP[o2], FLIP[o1]];
    steps.push(`Write it with the smaller number on the left: ${show()}.`);
  }
  const gap = fVal(fSub(hi, lo));
  const empty = gap < 0 || (gap === 0 && (o1 === "<" || o2 === "<"));
  if (empty) {
    steps.push(`No number is bigger than $${fTex(lo)}$ and smaller than $${fTex(hi)}$ at the same time, so there is no solution.`);
    return { steps, kind: "none", answer: "No solution", answerTex: null, line: null, letter: x };
  }
  const loC = o1 === "<=", hiC = o2 === "<=";
  steps.push(`$${x}$ is between $${valTex(lo)}$ and $${valTex(hi)}$. Draw ${loC ? "a closed" : "an open"} circle at $${fTex(lo)}$ and ${hiC ? "a closed" : "an open"} circle at $${fTex(hi)}$, joined by a line.`);
  // Whole-number solutions, when there aren't too many.
  const first = loC ? Math.ceil(fVal(lo) - 1e-12) : Math.floor(fVal(lo) + 1e-12) + 1;
  const last = hiC ? Math.floor(fVal(hi) + 1e-12) : Math.ceil(fVal(hi) - 1e-12) - 1;
  let ints = null;
  if (last >= first && last - first <= 14) {
    ints = [];
    for (let i = first; i <= last; i++) ints.push(i);
    steps.push(`The integers that work are ${ints.join(", ").replace(/-/g, "−")}.`);
  }
  return {
    steps,
    kind: "interval",
    answer: `${numText(lo)} ${OPS[o1]} ${x} ${OPS[o2]} ${numText(hi)}`,
    answerTex: `${fTex(lo)} ${TEX[o1]} ${x} ${TEX[o2]} ${fTex(hi)}`,
    line: { kind: "interval", lo: fVal(lo), hi: fVal(hi), loLabel: fTex(lo), hiLabel: fTex(hi), loClosed: loC, hiClosed: hiC },
    letter: x,
    lo, hi, o1, o2, ints,
  };
}

export const START = { ineq: "5 - 3x > 17", test: "-5" };
export const EXAMPLES = ["4x - 7 <= 13", "5 - 3x > 17", "2(x + 6) < 5x - 9", "(x - 3)/4 >= 2", "-5 < 2x + 3 <= 11"];
