// Fractions, decimals and percentages converter engine for FdpCalc.jsx.
// Three jobs: a fraction (or mixed number) to a decimal and a percentage,
// spotting recurring decimals by long division; a decimal, including a
// recurring one typed with brackets like 0.1(6), to a fraction in simplest
// form; and a percentage to a fraction and a decimal. Exact integer
// arithmetic with BigInt, no AI. Kept free of imports so it can be tested
// on its own.

export const MODES = {
  fraction: { tab: "Fraction to decimal", label: "Fraction or mixed number", start: "5/8", hint: "Type 3/8, 2 1/4 or 7/12." },
  decimal: { tab: "Decimal to fraction", label: "Decimal", start: "0.45", hint: "Type 0.45 or 2.125. For a recurring decimal, put the repeating part in brackets: 0.(3) is 0.333…, 0.1(6) is 0.1666…" },
  percent: { tab: "Percentage to fraction", label: "Percentage", start: "37.5%", hint: "Type 40%, 12.5% or 150%." },
};

const MAX_DEN = 1000000n;
const MAX_SHOW = 24; // digits of a repeating block shown in full

const abs = (a) => (a < 0n ? -a : a);
function gcd(a, b) { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a || 1n; }
function simp(n, d) { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; }

// Prime factors of a BigInt (small enough here), as a map p -> power.
function factor(n) {
  const out = new Map();
  for (let p = 2n; p * p <= n; p += 1n) while (n % p === 0n) { out.set(p, (out.get(p) || 0) + 1); n /= p; }
  if (n > 1n) out.set(n, (out.get(n) || 0) + 1);
  return out;
}
const factorTex = (m) => [...m.entries()].map(([p, k]) => (k > 1 ? `${p}^{${k}}` : `${p}`)).join(" \\times ");

// Long division of n/d (n >= 0, d > 0): integer part, non-repeating digits
// and the repeating block (empty if it terminates).
export function longDivide(n, d) {
  const int = n / d;
  let r = n % d;
  const seen = new Map();
  const digits = [];
  while (r !== 0n && !seen.has(r)) {
    seen.set(r, digits.length);
    r *= 10n;
    digits.push(String(r / d));
    r %= d;
  }
  if (r === 0n) return { int, pre: digits.join(""), rep: "" };
  const at = seen.get(r);
  return { int, pre: digits.slice(0, at).join(""), rep: digits.slice(at).join("") };
}

// Decimal as TeX: 0.1\overline{6} for a recurring decimal.
function decTex({ int, pre, rep }, neg) {
  const s = neg ? "-" : "";
  if (!pre && !rep) return `${s}${int}`;
  if (!rep) return `${s}${int}.${pre}`;
  if (rep.length > MAX_SHOW) return `${s}${int}.${pre}${rep.slice(0, MAX_SHOW)}\\ldots`;
  return `${s}${int}.${pre}\\overline{${rep}}`;
}
const fracTex = ({ n, d }) => (d === 1n ? `${n}` : n < 0n ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`);
const fracPlain = ({ n, d }) => (d === 1n ? `${n}` : `${n}/${d}`);
function mixedTex({ n, d }) {
  if (d === 1n || abs(n) < d) return fracTex({ n, d });
  const s = n < 0n ? "-" : "";
  const a = abs(n);
  return `${s}${a / d}\\tfrac{${a % d}}{${d}}`;
}

// "3/8", "2 1/4", "-5/6", "7" -> { n, d } (not simplified), or an error.
export function parseFraction(raw) {
  const s = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (!s) return { error: "Type a fraction, like 3/8 or 2 1/4." };
  let m = s.match(/^(-?)(\d+) (\d+) ?\/ ?(\d+)$/);
  if (m) {
    const [w, a, b] = [BigInt(m[2]), BigInt(m[3]), BigInt(m[4])];
    if (b === 0n) return { error: "The denominator can't be 0." };
    const n = w * b + a;
    return { n: m[1] ? -n : n, d: b, mixed: { w, a, b } };
  }
  m = s.match(/^(-?)(\d+) ?\/ ?(\d+)$/);
  if (m) {
    const [a, b] = [BigInt(m[2]), BigInt(m[3])];
    if (b === 0n) return { error: "The denominator can't be 0." };
    return { n: m[1] ? -a : a, d: b };
  }
  m = s.match(/^(-?)(\d+)$/);
  if (m) return { n: BigInt(m[1] + m[2]), d: 1n };
  return { error: "That doesn't look like a fraction. Type it as 3/8 or as a mixed number like 2 1/4." };
}

// "0.45", "2.125", "0.(3)", "1.2(45)", ".5" -> { neg, int, pre, rep } strings.
export function parseDecimal(raw) {
  let s = String(raw ?? "").trim().replace(/\s+/g, "").replace(/,/g, "");
  if (!s) return { error: "Type a decimal, like 0.45." };
  s = s.replace(/\.{3}$|…$/, "");
  const m = s.match(/^(-?)(\d*)(?:\.(\d*)(?:\((\d+)\))?)?$/);
  if (!m || (!m[2] && !m[3] && !m[4])) return { error: "That doesn't look like a decimal. Type 0.45, or 0.1(6) for 0.1666…" };
  const rep = m[4] || "";
  if (rep && /^0+$/.test(rep)) return { neg: !!m[1], int: m[2] || "0", pre: m[3] || "", rep: "" };
  if ((m[3] || "").length + rep.length > 15) return { error: "That's more decimal places than this converter handles. Try 15 or fewer." };
  return { neg: !!m[1], int: m[2] || "0", pre: m[3] || "", rep };
}

export function solve(mode, raw) {
  const steps = [];

  if (mode === "fraction") {
    const f = parseFraction(raw);
    if (f.error) return f;
    const neg = f.n < 0n;
    const s = simp(abs(f.n), f.d);
    if (s.d > MAX_DEN) return { error: "That denominator is too big for this converter. Try one under a million." };
    if (f.mixed) steps.push(`Write the mixed number as an improper fraction: $${f.mixed.w}\\tfrac{${f.mixed.a}}{${f.mixed.b}} = \\dfrac{${f.mixed.w} \\times ${f.mixed.b} + ${f.mixed.a}}{${f.mixed.b}} = \\dfrac{${abs(f.n)}}{${f.d}}$`);
    if (s.d !== f.d) steps.push(`Simplify first (divide top and bottom by $${gcd(f.n, f.d)}$): $${fracTex({ n: abs(f.n), d: f.d })} = ${fracTex(s)}$`);
    const ld = longDivide(s.n, s.d);
    const dec = decTex(ld, neg);
    const lhs = f.mixed ? `${neg ? "-" : ""}${f.mixed.w}\\tfrac{${f.mixed.a}}{${f.mixed.b}}` : fracTex({ n: f.n, d: f.d });
    if (s.d === 1n) {
      steps.push(`The denominator is $1$, so this is the whole number $${dec}$.`);
    } else {
      const fs = factor(s.d);
      const only25 = [...fs.keys()].every((p) => p === 2n || p === 5n);
      steps.push(`Denominator $${s.d}${fs.size > 1 || [...fs.values()][0] > 1 ? ` = ${factorTex(fs)}` : ""}$. ${only25 ? "Its only prime factors are 2 and 5, so the decimal terminates (stops)." : "It has a prime factor other than 2 or 5, so the decimal recurs (repeats forever)."}`);
      const k = [...fs.entries()].filter(([p]) => p === 2n || p === 5n).reduce((mx, [, e]) => Math.max(mx, e), 0);
      const scale = 10n ** BigInt(k);
      if (only25 && s.d !== scale && k <= 6) {
        const mult = scale / s.d;
        steps.push(`Quick way: multiply top and bottom by $${mult}$ to get a power of 10: $${fracTex(s)} = \\dfrac{${s.n * mult}}{${scale}}$`);
      }
      steps.push(`Divide the numerator by the denominator: $${s.n} \\div ${s.d} = ${dec}$${ld.rep && ld.rep.length <= MAX_SHOW ? `, where the bar shows the digit${ld.rep.length > 1 ? "s" : ""} $${ld.rep}$ repeat${ld.rep.length > 1 ? "" : "s"}` : ""}${ld.rep.length > MAX_SHOW ? `. The repeating block is ${ld.rep.length} digits long` : ""}.`);
    }
    const pct = longDivide(s.n * 100n, s.d);
    const pctTex = decTex(pct, neg);
    steps.push(`Percentage: multiply by $100$. $${neg ? "-" : ""}${fracTex(s)} \\times 100\\% = ${pctTex}\\%$${pct.rep ? ` $\\approx ${roundStr(s.n * 100n, s.d, 2, neg)}\\%$` : ""}`);
    if (pct.rep) steps.push(`As an exact mixed number: $${mixedTex(simp(neg ? -s.n * 100n : s.n * 100n, s.d))}\\%$`);
    if (ld.rep) steps.push(`Rounded: $\\approx ${roundStr(s.n, s.d, 2, neg)}$ (2 decimal places) or $\\approx ${roundStr(s.n, s.d, 3, neg)}$ (3 decimal places).`);
    return {
      answer: `$${lhs} = ${s.d !== 1n && !f.mixed && s.d !== f.d ? `${neg ? "-" : ""}${fracTex(s)} = ` : ""}${dec} = ${pctTex}\\%$`,
      plain: `${decPlainShort(ld, neg)} = ${decPlainShort(pct, neg)}%`,
      decimal: ld, percent: pct, neg, frac: s, recurs: !!ld.rep, steps,
    };
  }

  if (mode === "decimal") {
    const p = parseDecimal(raw);
    if (p.error) return p;
    const { neg, int, pre, rep } = p;
    const sign = neg ? "-" : "";
    let f;
    if (!rep) {
      const k = pre.length;
      const scale = 10n ** BigInt(k);
      const top = BigInt(int + pre);
      f = simp(top, scale);
      if (k === 0) steps.push(`There are no decimal places, so this is the whole number $${sign}${BigInt(int)}$.`);
      else {
        const place = ["", "tenths", "hundredths", "thousandths", "ten-thousandths", "hundred-thousandths", "millionths"][k] || `$10^{${k}}$ths`;
        steps.push(`There ${k === 1 ? "is 1 decimal place" : `are ${k} decimal places`}, so the last digit is in the ${place} column. Write it over $${scale}$: $${sign}${int}.${pre} = ${sign}\\dfrac{${top}}{${scale}}$`);
        if (f.d !== scale) steps.push(`Simplify (divide top and bottom by $${gcd(top, scale)}$): $${sign}\\dfrac{${top}}{${scale}} = ${sign}${fracTex(f)}$`);
        else steps.push(`$${top}$ and $${scale}$ have no common factor, so it is already in simplest form.`);
      }
    } else {
      const m = pre.length, k = rep.length;
      const xTex = `${int}.${pre}\\overline{${rep}}`;
      const big = 10n ** BigInt(m + k), small = 10n ** BigInt(m);
      const topBig = BigInt(int + pre + rep), topSmall = BigInt(int + pre);
      const num = topBig - topSmall;
      const den = big - small;
      f = simp(num, den);
      steps.push(`Let $x = ${xTex} = ${int}.${pre}${rep.repeat(Math.max(2, Math.ceil(6 / k)))}\\ldots$`);
      if (m > 0) steps.push(`Move the non-repeating part past the point: $${small}x = ${topSmall}.\\overline{${rep}}$`);
      steps.push(`Move one full repeating block (${k} digit${k > 1 ? "s" : ""}) past the point: $${big}x = ${topBig}.\\overline{${rep}}$`);
      steps.push(`Subtract so the repeating parts cancel: $${big}x - ${m > 0 ? `${small}x` : "x"} = ${topBig} - ${topSmall}$, so $${den}x = ${num}$`);
      steps.push(`Divide: $x = \\dfrac{${num}}{${den}}${f.d !== den ? ` = ${fracTex(f)}` : ""}$${f.d !== den ? ` (dividing top and bottom by $${gcd(num, den)}$)` : ""}`);
    }
    const signed = { n: neg ? -f.n : f.n, d: f.d };
    if (f.d !== 1n && f.n > f.d) steps.push(`As a mixed number: $${mixedTex(signed)}$`);
    const pct = longDivide(f.n * 100n, f.d);
    steps.push(`Percentage: multiply by $100$, which moves the decimal point 2 places right: $${decTex(pct, neg)}\\%$`);
    const input = rep ? `${sign}${int}.${pre}\\overline{${rep}}` : `${sign}${int}${pre ? `.${pre}` : ""}`;
    return {
      answer: `$${input} = ${pre || rep ? `${fracTex(signed)} = ` : ""}${f.d !== 1n && f.n > f.d ? `${mixedTex(signed)} = ` : ""}${decTex(pct, neg)}\\%$`,
      plain: `${fracPlain(signed)}`,
      frac: signed, percent: pct, steps,
    };
  }

  if (mode === "percent") {
    const s = String(raw ?? "").trim().replace(/\s+/g, "").replace(/%$/, "");
    if (!s) return { error: "Type a percentage, like 40% or 12.5%." };
    const p = parseDecimal(s);
    if (p.error || p.rep) return { error: "Type the percentage as a number, like 40%, 12.5% or 150%." };
    const { neg, int, pre } = p;
    const sign = neg ? "-" : "";
    const scale = 10n ** BigInt(pre.length);
    const top = BigInt(int + pre);
    const f = simp(top, 100n * scale);
    const signed = { n: neg ? -f.n : f.n, d: f.d };
    const pStr = `${sign}${int}${pre ? `.${pre}` : ""}`;
    steps.push(`Per cent means "out of 100", so write it over $100$: $${pStr}\\% = \\dfrac{${pStr}}{100}$`);
    if (pre) steps.push(`Clear the decimal by multiplying top and bottom by $${scale}$: $\\dfrac{${sign}${top}}{${100n * scale}}$`);
    if (f.d !== 100n * scale) steps.push(`Simplify (divide top and bottom by $${gcd(top, 100n * scale)}$): $${fracTex(signed)}$`);
    if (f.d !== 1n && f.n > f.d) steps.push(`As a mixed number: $${mixedTex(signed)}$`);
    const ld = longDivide(f.n, f.d);
    steps.push(`Decimal: divide by $100$, which moves the decimal point 2 places left: $${decTex(ld, neg)}$`);
    return {
      answer: `$${pStr}\\% = ${fracTex(signed)} = ${decTex(ld, neg)}$`,
      plain: `${fracPlain(signed)}`,
      frac: signed, decimal: ld, steps,
    };
  }
  return { error: "Pick what you want to convert." };
}

// n/d rounded to dp places, as text (half up).
function roundStr(n, d, dp, neg) {
  const scale = 10n ** BigInt(dp);
  let q = (n * scale * 2n + d) / (2n * d);
  const ip = q / scale, fp = String(q % scale).padStart(dp, "0");
  return `${neg ? "-" : ""}${ip}.${fp}`;
}
function decPlainShort({ int, pre, rep }, neg) {
  const s = neg ? "-" : "";
  if (!pre && !rep) return `${s}${int}`;
  if (!rep) return `${s}${int}.${pre}`;
  return `${s}${int}.${pre}(${rep.length > MAX_SHOW ? rep.slice(0, MAX_SHOW) + "…" : rep})`;
}
