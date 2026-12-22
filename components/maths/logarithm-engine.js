// Logarithm engine for LogarithmCalc.jsx. Three jobs, one for each unknown
// in log_b(x) = y: evaluate a logarithm (find y), find the number x from
// the base and the logarithm, and find the base b. Each one shows the
// matching index form b^y = x. Exact answers (whole numbers and simple
// fractions such as 2/3) are spotted and shown as exact; anything else
// uses the change of base rule with log base 10. Plain arithmetic, no AI.
// Kept free of imports so the logic can be tested on its own.

export const MODES = {
  evaluate: { tab: "Evaluate log", labels: ["Base (b)", "Number (x)"], start: ["2", "32"], ask: "log_b(x) = ?" },
  findX: { tab: "Find the number", labels: ["Base (b)", "Logarithm (y)"], start: ["3", "4"], ask: "log_b(?) = y" },
  findB: { tab: "Find the base", labels: ["Number (x)", "Logarithm (y)"], start: ["125", "3"], ask: "log_?(x) = y" },
};

// Accepts 5, -2.5, 1/8, -3/4 and 1,000. Returns null when blank, NaN when unreadable.
export function parseVal(v) {
  const s = String(v ?? "").trim().replace(/,/g, "").replace(/\s+/g, "").replace(/−/g, "-");
  if (!s) return null;
  const frac = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if (frac) {
    const d = Number(frac[2]);
    if (d === 0) return NaN;
    return Number(frac[1]) / d;
  }
  if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

// Up to dp decimal places, trailing zeros removed.
export function fmt(n, dp = 4) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return String(Object.is(r, -0) ? 0 : r);
}
export function fixed(n, dp) {
  return (Math.round(n * 10 ** dp) / 10 ** dp).toFixed(dp);
}
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

// A number as a whole number, a terminating decimal or a simple fraction p/q
// (q up to 12), or null if none fits.
export function asFraction(y) {
  for (let q = 1; q <= 12; q++) {
    const p = Math.round(y * q);
    if (Math.abs(y * q - p) < 1e-9) {
      const g = gcd(Math.abs(p), q);
      return { p: p / g, q: q / g };
    }
  }
  return null;
}
function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
const fracTex = ({ p, q }) => (q === 1 ? String(p) : `${p < 0 ? "-" : ""}\\tfrac{${Math.abs(p)}}{${q}}`);
const fracTxt = ({ p, q }) => (q === 1 ? String(p) : `${p}/${q}`);

// A value for display: exact when it is a short decimal, otherwise 4 dp.
function show(x) {
  const r = Number(fmt(x, 6));
  if (close(r, x) && Math.abs(r) < 1e15) return { tex: texNum(r), txt: txtNum(r), exact: true };
  return { tex: texNum(Number(fixed(x, 4))), txt: txtNum(Number(fixed(x, 4))), exact: false };
}
function txtNum(n) {
  if (Math.abs(n) >= 1e15 || (n !== 0 && Math.abs(n) < 1e-6)) return n.toExponential(4).replace(/\.?0+e/, "e");
  const [i, d] = String(n).split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return d ? `${g}.${d}` : g;
}
const texNum = (n) => txtNum(n).replace(/,/g, "{,}");
// Base for a subscript: small whole numbers stay as they are.
const sub = (b) => `{${texNum(b)}}`;
const paren = (tex, n) => (n < 0 ? `(${tex})` : tex);
// Keep a typed fraction such as 1/8 as a fraction on screen.
function showIn(raw, val) {
  const s = String(raw ?? "").trim().replace(/\s+/g, "").replace(/−/g, "-");
  const m = s.match(/^(-?)(\d+)\/(\d+)$/);
  if (m) return { tex: `${m[1]}\\tfrac{${m[2]}}{${m[3]}}`, txt: `${m[1]}${m[2]}/${m[3]}`, exact: true };
  return show(val);
}

export function solve(mode, raws) {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to work out." };
  const nums = m.labels.map((_, i) => parseVal(raws[i]));
  if (nums.some((v) => v === null)) return { error: "Fill in both numbers." };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 8, 0.5 or 1/8." };
  if (nums.some((v) => Math.abs(v) > 1e12)) return { error: "That number is too big for this calculator." };
  const steps = [];

  if (mode === "evaluate") {
    const [b, x] = nums;
    if (b <= 0 || close(b, 1)) return { error: "The base has to be a positive number that isn't 1." };
    if (x <= 0) return { error: `You can't take the log of ${x === 0 ? "0" : "a negative number"}: no power of a positive base gives ${x === 0 ? "0" : "a negative answer"}. The number has to be greater than 0.` };
    const y = Math.log(x) / Math.log(b);
    const f = asFraction(y);
    const exact = f && close(b ** (f.p / f.q), x);
    const bT = sub(b), xS = showIn(raws[1], x);
    steps.push(`$\\log_${bT} ${xS.tex}$ asks: what power of $${paren(texNum(b), b)}$ gives $${xS.tex}$? Write it as $${paren(texNum(b), b)}^{y} = ${xS.tex}$.`);
    if (exact && f.q === 1) {
      steps.push(`Try powers of $${texNum(b)}$: $${paren(texNum(b), b)}^{${f.p}} = ${xS.tex}$`);
      steps.push(`So $\\log_${bT} ${xS.tex} = ${f.p}$`);
      return { answer: `log_${txtNum(b)}(${xS.txt}) = ${f.p}`, steps, y };
    }
    if (exact) {
      steps.push(`A fractional power means a root: $${paren(texNum(b), b)}^{${fracTex(f)}} = \\left(\\sqrt${f.q === 2 ? "" : `[${f.q}]`}{${texNum(b)}}\\right)^{${f.p}} = ${xS.tex}$`);
      steps.push(`So $\\log_${bT} ${xS.tex} = ${fracTex(f)}$, which is $${texNum(Number(fmt(y, 4)))}$${close(Number(fmt(y, 4)), y) ? "" : " to 4 decimal places"}`);
      return { answer: `log_${txtNum(b)}(${xS.txt}) = ${fracTxt(f)}${close(Number(fmt(y, 4)), y) ? ` = ${fmt(y, 4)}` : ` ≈ ${fixed(y, 4)}`}`, steps, y, exactFrac: f };
    }
    const lx = Math.log10(x), lb = Math.log10(b);
    steps.push(`$${xS.tex}$ isn't a neat power of $${texNum(b)}$, so use the change of base rule with log base $10$ (the log key on a calculator): $\\log_${bT} ${xS.tex} = \\dfrac{\\log ${xS.tex}}{\\log ${texNum(b)}}$`);
    steps.push(`$\\log ${xS.tex} \\approx ${fixed(lx, 4)}$ and $\\log ${texNum(b)} \\approx ${fixed(lb, 4)}$`);
    steps.push(`$\\log_${bT} ${xS.tex} \\approx ${fixed(y, 4)}$ (to 4 decimal places, using the full calculator values)`);
    steps.push(`Check: $${paren(texNum(b), b)}^{${fixed(y, 4)}} \\approx ${show(b ** Number(fixed(y, 4))).tex}$, close to $${xS.tex}$ ✓`);
    return { answer: `log_${txtNum(b)}(${xS.txt}) ≈ ${fixed(y, 4)}`, steps, y };
  }

  if (mode === "findX") {
    const [b, y] = nums;
    if (b <= 0 || close(b, 1)) return { error: "The base has to be a positive number that isn't 1." };
    const x = b ** y;
    if (!Number.isFinite(x) || x > 1e15) return { error: "That answer is too big for this calculator." };
    const bT = sub(b), yS = show(y);
    const f = asFraction(y);
    const yTex = f && f.q > 1 ? fracTex(f) : yS.tex;
    steps.push(`Change to index form: $\\log_${bT} x = ${yTex}$ means $x = ${paren(texNum(b), b)}^{${yTex}}$`);
    if (y < 0) steps.push(`A negative power means one over the positive power: $${paren(texNum(b), b)}^{${yTex}} = \\dfrac{1}{${paren(texNum(b), b)}^{${f && f.q > 1 ? fracTex({ p: -f.p, q: f.q }) : texNum(-y)}}}$`);
    const xS = show(x);
    const inv = y < 0 ? 1 / x : null;
    const invExact = inv !== null && close(Number(fmt(inv, 6)), inv) && Number.isInteger(Number(fmt(inv, 6)));
    if (invExact) {
      steps.push(`$x = \\dfrac{1}{${texNum(Number(fmt(inv, 6)))}}${xS.exact ? ` = ${xS.tex}` : ` \\approx ${xS.tex}`}$`);
    } else {
      steps.push(`$x ${xS.exact ? "=" : "\\approx"} ${xS.tex}$`);
    }
    steps.push(`Check: $\\log_${bT} ${xS.tex} ${xS.exact ? "=" : "\\approx"} ${yTex}$ ✓`);
    const ans = invExact ? `x = 1/${txtNum(Number(fmt(inv, 6)))}${xS.exact ? ` = ${xS.txt}` : ` ≈ ${xS.txt}`}` : `x ${xS.exact ? "=" : "≈"} ${xS.txt}`;
    return { answer: ans, steps, x };
  }

  // findB: log_b(x) = y, so b^y = x and b = x^(1/y).
  const [x, y] = nums;
  if (x <= 0) return { error: "The number inside a log has to be greater than 0." };
  if (close(y, 0)) return { error: "A logarithm of 0 only happens when the number is 1, and then any base works. Try a logarithm that isn't 0." };
  if (close(x, 1)) return { error: "log of 1 is always 0, so no base gives that logarithm. Try a number other than 1." };
  const b = x ** (1 / y);
  if (!Number.isFinite(b) || close(b, 1)) return { error: "There's no base that works for those numbers." };
  const xS = showIn(raws[0], x), bS = show(b);
  const f = asFraction(y);
  const yTex = f && f.q > 1 ? fracTex(f) : show(y).tex;
  const invTex = f ? fracTex({ p: f.q * Math.sign(f.p), q: Math.abs(f.p) }) : `\\tfrac{1}{${show(y).tex}}`;
  steps.push(`Change to index form: $\\log_b ${xS.tex} = ${yTex}$ means $b^{${yTex}} = ${xS.tex}$`);
  steps.push(`Undo the power of $${yTex}$ by raising both sides to the power $${invTex}$: $b = ${/frac|^-/.test(xS.tex) ? `\\left(${xS.tex}\\right)` : xS.tex}^{${invTex}}$`);
  if (f && f.p === 1 && f.q === 1) {
    steps.push(`So $b = ${xS.tex}$`);
  } else if (f && f.p > 0 && f.q === 1) {
    steps.push(`That is the ${f.p === 2 ? "square" : f.p === 3 ? "cube" : `${ordinal(f.p)}`} root: $b = \\sqrt${f.p === 2 ? "" : `[${f.p}]`}{${xS.tex}} ${bS.exact ? "=" : "\\approx"} ${bS.tex}$`);
  } else {
    steps.push(`$b ${bS.exact ? "=" : "\\approx"} ${bS.tex}$`);
  }
  steps.push(`Check: $${paren(bS.tex, b)}^{${yTex}} ${bS.exact ? "=" : "\\approx"} ${xS.tex}$ ✓`);
  return { answer: `b ${bS.exact ? "=" : "≈"} ${bS.txt}`, steps, b };
}

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
