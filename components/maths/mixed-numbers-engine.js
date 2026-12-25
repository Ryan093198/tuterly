// Improper fractions and mixed numbers engine for MixedNumbersCalc.jsx.
// Whole-number arithmetic only: divide with remainder one way, multiply and
// add the other way, then simplify. No rounding anywhere.

const LIMIT = 1e9;

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

// A typed whole number: null if blank, NaN if not an integer.
function int(v) {
  const s = String(v ?? "").trim().replace(/,/g, "").replace(/^\u2212/, "-");
  if (!s) return null;
  if (!/^-?\d+$/.test(s)) return NaN;
  return Number(s);
}

const PARTS = ["", "wholes", "halves", "thirds", "quarters", "fifths", "sixths", "sevenths", "eighths", "ninths", "tenths", "elevenths", "twelfths"];
const parts = (d) => PARTS[d] || "parts";

const fracTex = (n, d) => `\\dfrac{${n}}{${d}}`;
const mixedTex = (w, n, d) => `${w}\\tfrac{${n}}{${d}}`;
const neg = (s, isNeg) => (isNeg ? `-${s}` : s);

/**
 * Improper fraction to a mixed number.
 * @param {string} nRaw numerator as typed (may be negative)
 * @param {string} dRaw denominator as typed
 */
export function toMixed(nRaw, dRaw) {
  const n = int(nRaw);
  const d = int(dRaw);
  if (n === null || d === null) return { error: "Enter a numerator (top) and a denominator (bottom)." };
  if (Number.isNaN(n) || Number.isNaN(d)) return { error: "Use whole numbers only, like 17 and 5." };
  if (d === 0) return { error: "The denominator can't be 0. A fraction with 0 on the bottom has no value." };
  if (Math.abs(n) > LIMIT || Math.abs(d) > LIMIT) return { error: "Use whole numbers up to 1,000,000,000." };

  const isNeg = n !== 0 && (n < 0) !== (d < 0);
  const a = Math.abs(n);
  const b = Math.abs(d);
  const steps = [];
  if (n < 0 && d < 0) steps.push("Both numbers are negative, and a negative divided by a negative is positive, so drop both signs.");
  else if (isNeg) steps.push(`Put the negative sign to one side and work with $${fracTex(a, b)}$. It goes back on at the end.`);

  if (a === 0) {
    return { answer: "$0$", steps: ["A numerator of $0$ means $0$ parts, so the fraction equals $0$."], value: 0, whole: 0, num: 0, den: b, negative: false };
  }

  if (a < b) {
    const g = gcd(a, b);
    steps.push(`The top ($${a}$) is smaller than the bottom ($${b}$), so this is a proper fraction. It is less than $1$, so there is no whole-number part to take out.`);
    if (g > 1) steps.push(`Simplify by dividing top and bottom by the HCF, $${g}$: $${fracTex(a, b)} = ${fracTex(a / g, b / g)}$.`);
    const ans = neg(fracTex(a / g, b / g), isNeg);
    return { answer: `$${ans}$`, steps, value: (isNeg ? -1 : 1) * (a / b), whole: 0, num: a / g, den: b / g, negative: isNeg, proper: true };
  }

  const q = Math.floor(a / b);
  const r = a % b;
  steps.push(`Divide the numerator by the denominator: $${a} \\div ${b} = ${q}$ remainder $${r}$.`);
  if (r === 0) {
    steps.push(`There is no remainder, so $${fracTex(a, b)}$ is exactly the whole number $${q}$.`);
    steps.push(`Check: $${q} \\times ${b} = ${a}$ ✓`);
    if (isNeg) steps.push(`Put the negative sign back: $${-q}$.`);
    return { answer: `$${neg(String(q), isNeg)}$`, steps, value: (isNeg ? -1 : 1) * q, whole: q, num: 0, den: b, negative: isNeg };
  }
  steps.push(`The quotient, $${q}$, is the whole number. The remainder, $${r}$, is how many ${parts(b)} are left over, so it goes over the same denominator: $${mixedTex(q, r, b)}$.`);
  const g = gcd(r, b);
  let fn = r;
  let fd = b;
  if (g > 1) {
    fn = r / g;
    fd = b / g;
    steps.push(`Simplify the fraction part by dividing by the HCF, $${g}$: $\\tfrac{${r}}{${b}} = \\tfrac{${fn}}{${fd}}$, so the answer is $${mixedTex(q, fn, fd)}$.`);
  }
  steps.push(`Check: $${q} \\times ${b} + ${r} = ${q * b + r}$ ✓`);
  if (isNeg) steps.push(`Put the negative sign back in front of the whole mixed number: $${neg(mixedTex(q, fn, fd), true)}$, which means $-\\left(${q} + \\tfrac{${fn}}{${fd}}\\right)$.`);
  const lo = isNeg ? -(q + 1) : q;
  const hi = isNeg ? -q : q + 1;
  steps.push(`On a number line it sits between $${lo}$ and $${hi}$.`);
  return {
    answer: `$${neg(mixedTex(q, fn, fd), isNeg)}$`,
    steps,
    value: (isNeg ? -1 : 1) * (a / b),
    whole: q,
    num: fn,
    den: fd,
    negative: isNeg,
  };
}

/**
 * Mixed number to an improper fraction.
 * @param {string} wRaw whole number part (may be negative)
 * @param {string} nRaw numerator of the fraction part
 * @param {string} dRaw denominator of the fraction part
 */
export function toImproper(wRaw, nRaw, dRaw) {
  const w = int(wRaw);
  const n = int(nRaw);
  const d = int(dRaw);
  if (w === null || n === null || d === null) return { error: "Fill in the whole number, the numerator and the denominator." };
  if ([w, n, d].some(Number.isNaN)) return { error: "Use whole numbers only, like 3, 2 and 5." };
  if (d === 0) return { error: "The denominator can't be 0." };
  if (d < 0 || n < 0) return { error: "Put any negative sign on the whole number, like -3 and 2/5." };
  if ([w, n, d].some((x) => Math.abs(x) > LIMIT)) return { error: "Use whole numbers up to 1,000,000,000." };

  const isNeg = w < 0;
  const a = Math.abs(w);
  const steps = [];
  if (isNeg) steps.push(`$${neg(mixedTex(a, n, d), true)}$ means $-\\left(${a} + \\tfrac{${n}}{${d}}\\right)$, so convert $${mixedTex(a, n, d)}$ and put the negative sign back at the end.`);
  if (n >= d) steps.push(`The fraction part $\\tfrac{${n}}{${d}}$ is already improper, which is unusual in a mixed number, but the method still works.`);
  const wd = a * d;
  const top = wd + n;
  if (a === 0) {
    steps.push(`The whole number is $0$, so the answer is just the fraction part, $${fracTex(n, d)}$.`);
  } else {
    steps.push(`Multiply the whole number by the denominator: $${a} \\times ${d} = ${wd}$. That is how many ${parts(d)} are in $${a}$ whole${a === 1 ? "" : "s"}.`);
    steps.push(`Add the numerator: $${wd} + ${n} = ${top}$.`);
    steps.push(`Keep the same denominator: $${mixedTex(a, n, d)} = ${fracTex(top, d)}$.`);
  }
  const g = gcd(top, d);
  let tn = top;
  let td = d;
  if (top !== 0 && g > 1) {
    tn = top / g;
    td = d / g;
    steps.push(`Simplify by dividing top and bottom by the HCF, $${g}$: $${fracTex(top, d)} = ${td === 1 ? tn : fracTex(tn, td)}$.`);
  }
  if (a !== 0) steps.push(`Check: $${top} \\div ${d} = ${Math.floor(top / d)}$ remainder $${top % d}$ ✓`);
  if (isNeg) steps.push(`Put the negative sign back: $${neg(td === 1 ? String(tn) : fracTex(tn, td), true)}$.`);
  const body = top === 0 ? "0" : td === 1 ? String(tn) : fracTex(tn, td);
  return { answer: `$${neg(body, isNeg && top !== 0)}$`, steps, value: (isNeg ? -1 : 1) * (top / d), num: (isNeg ? -1 : 1) * tn, den: td };
}
