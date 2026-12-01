// Quadratic equations engine for QuadraticMethodsCalc.jsx. Solves
// ax² + bx + c = 0 three ways, showing the working for whichever method the
// student picks: factorising with the null factor law, completing the
// square, or the quadratic formula. Exact answers (fractions and simplified
// surds) when a, b and c are whole numbers. Plain arithmetic, no AI. Kept
// free of imports so the logic can be tested on its own.

export const METHODS = {
  factorise: { tab: "Factorise" },
  square: { tab: "Complete the square" },
  formula: { tab: "Quadratic formula" },
};

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/,/g, "").replace(/−/g, "-");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

const isWhole = (n) => Math.abs(n - Math.round(n)) < 1e-9;
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

export function fmt(n, dp = 4) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return String(Object.is(r, -0) ? 0 : r);
}
export function fixed(n, dp) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return (Object.is(r, -0) ? 0 : r).toFixed(dp);
}

// ── Fractions ──────────────────────────────────────────────────────────
function frac(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}
const fAdd = (x, y) => frac(x.n * y.d + y.n * x.d, x.d * y.d);
const fMul = (x, y) => frac(x.n * y.n, x.d * y.d);
const fNeg = (x) => ({ n: -x.n, d: x.d });
const fVal = (x) => x.n / x.d;
function fTex(x) {
  if (x.d === 1) return String(x.n);
  return `${x.n < 0 ? "-" : ""}\\frac{${Math.abs(x.n)}}{${x.d}}`;
}
const fTexB = (x) => (x.n < 0 ? `\\left(${fTex(x)}\\right)` : fTex(x));

// √n as k√r with r square-free.
function simplifySurd(n) {
  let k = 1, r = n;
  for (let f = 2; f * f <= r; f++) {
    while (r % (f * f) === 0) { r /= f * f; k *= f; }
  }
  return { k, r };
}
function surdTex(k, r) {
  if (r === 1) return String(k);
  return `${k === 1 ? "" : k}\\sqrt{${r}}`;
}

// ── Writing expressions ────────────────────────────────────────────────
// One term of a polynomial: coefficient (number or fraction), variable part.
function term(coef, v, first) {
  if (typeof coef === "number" && !isWhole(coef)) {
    if (coef === 0) return "";
    const body = `${fmt(Math.abs(coef))}${v}`;
    if (first) return `${coef < 0 ? "-" : ""}${body}`;
    return ` ${coef < 0 ? "-" : "+"} ${body}`;
  }
  const c = typeof coef === "number" ? frac(Math.round(coef), 1) : coef;
  if (c.n === 0) return "";
  const neg = c.n < 0;
  const abs = { n: Math.abs(c.n), d: c.d };
  let body;
  if (v && abs.n === 1 && abs.d === 1) body = v;
  else body = `${fTex(abs)}${v}`;
  if (first) return `${neg ? "-" : ""}${body}`;
  return ` ${neg ? "-" : "+"} ${body}`;
}
export function polyTex(a, b, c) {
  let s = term(a, "x^2", true);
  s += term(b, "x", !s);
  s += term(c, "", !s);
  return s || "0";
}
const linTex = (p, q) => { // px + q
  let s = term(p, "x", true);
  s += term(q, "", !s);
  return s;
};
const br = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));

// ── Exact roots of ax² + bx + c = 0 (whole a, b, c, D ≥ 0) ─────────────
function exactRoots(a, b, c) {
  const D = b * b - 4 * a * c;
  if (D === 0) {
    const x = frac(-b, 2 * a);
    return { rational: true, x1: x, x2: x, tex: fTex(x) };
  }
  const { k, r } = simplifySurd(D);
  if (r === 1) {
    const x1 = frac(-b + k, 2 * a), x2 = frac(-b - k, 2 * a);
    return { rational: true, x1, x2, tex: D === 0 ? fTex(x1) : null };
  }
  let g = gcd(gcd(-b, k), 2 * a);
  let top = -b / g, kk = k / g, bottom = (2 * a) / g;
  if (bottom < 0) { top = -top; bottom = -bottom; }
  const s = surdTex(kk, r);
  const num = `${top === 0 ? "" : `${top} `}\\pm ${s}`;
  const tex = bottom === 1 ? num : `\\dfrac{${num}}{${bottom}}`;
  return { rational: false, tex };
}

function decimalRoots(a, b, c) {
  const D = b * b - 4 * a * c;
  const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
  return [x1, x2].sort((p, q) => p - q);
}

// Final answer line from the roots, smaller root first.
function answerFrom(a, b, c) {
  const D = b * b - 4 * a * c;
  if (D < 0) return { answer: "No real solutions" };
  const ints = [a, b, c].every(isWhole);
  if (ints) {
    const ex = exactRoots(a, b, c);
    if (ex.rational) {
      const xs = [ex.x1, ex.x2].sort((p, q) => fVal(p) - fVal(q));
      const plain = (x) => (x.d === 1 ? String(x.n) : `${x.n}/${x.d}`);
      if (D === 0) return { answer: `x = ${plain(xs[0])} (one solution)`, exactTex: null, roots: [fVal(xs[0])] };
      return { answer: `x = ${plain(xs[0])} or x = ${plain(xs[1])}`, roots: xs.map(fVal) };
    }
    const [x1, x2] = decimalRoots(a, b, c);
    return { answer: `x ≈ ${fixed(x1, 2)} or x ≈ ${fixed(x2, 2)}`, exactTex: `x = ${ex.tex}`, roots: [x1, x2] };
  }
  if (Math.abs(D) < 1e-12) {
    const x = -b / (2 * a);
    return { answer: `x = ${isWhole(x) ? fmt(x) : fixed(x, 2)} (one solution)`, roots: [x] };
  }
  const [x1, x2] = decimalRoots(a, b, c);
  return { answer: `x ≈ ${fixed(x1, 2)} or x ≈ ${fixed(x2, 2)}`, roots: [x1, x2] };
}

// Which method suits this equation? Shown under every answer.
function advice(a, b, c) {
  if (![a, b, c].every(isWhole)) return "With decimal coefficients, the quadratic formula is the most reliable method.";
  const D = b * b - 4 * a * c;
  if (D < 0) return `The discriminant is negative ($\\Delta = ${D}$), so no method gives a real solution.`;
  const s = Math.round(Math.sqrt(D));
  if (s * s === D) return `$\\Delta = ${D}$ is a perfect square, so this one factorises: factorising is usually the quickest method.`;
  return `$\\Delta = ${D}$ is not a perfect square, so it won't factorise with whole numbers. Use the quadratic formula or complete the square.`;
}

// ── Method 1: factorise and use the null factor law ───────────────────
function byFactorising(a, b, c) {
  const steps = [];
  if (![a, b, c].every(isWhole)) {
    return { error: "Factorising needs whole-number a, b and c. Try the Quadratic formula tab for decimals." };
  }
  steps.push(`Start with the equation equal to $0$: $${polyTex(a, b, c)} = 0$`);
  // Take out the HCF (and a negative leading coefficient).
  let g = gcd(gcd(a, b), c);
  if (a < 0) g = -g;
  if (g !== 1) {
    a /= g; b /= g; c /= g;
    steps.push(`Take out the common factor $${g}$: $${g}(${polyTex(a, b, c)}) = 0$. Dividing both sides by $${g}$ leaves $${polyTex(a, b, c)} = 0$.`);
  }
  const D = b * b - 4 * a * c;
  const s = D >= 0 ? Math.round(Math.sqrt(D)) : -1;
  if (D < 0 || s * s !== D) {
    steps.push(`Check the discriminant: $\\Delta = b^2 - 4ac = ${br(b)}^2 - 4 \\times ${br(a)} \\times ${br(c)} = ${D}$.`);
    steps.push(D < 0
      ? "$\\Delta$ is negative, so there are no real solutions and the quadratic can’t be factorised."
      : `$${D}$ is not a perfect square, so this quadratic does not factorise with whole numbers. Switch to the quadratic formula or completing the square.`);
    return { ...answerFrom(a, b, c), steps, unfactorisable: true };
  }

  let factored, roots;
  if (c === 0) {
    // x(ax + b) = 0
    roots = [frac(0), frac(-b, a)];
    if (b === 0) {
      factored = "x^2";
      steps.push("The equation is $x^2 = 0$, so $x = 0$. This is a repeated root, so there is only one solution.");
      roots = [frac(0), frac(0)];
    } else {
      factored = `x(${linTex(a, b)})`;
      steps.push(`There’s no constant term, so take out $x$: $${factored} = 0$`);
      steps.push(`Null factor law: $x = 0$ or $${linTex(a, b)} = 0$, which gives $x = 0$ or $x = ${fTex(roots[1])}$.`);
    }
  } else {
    // Find m and n with m × n = ac and m + n = b.
    const target = a * c;
    let m = null, n = null;
    const lim = Math.abs(target);
    for (let i = 1; i * i <= lim && m === null; i++) {
      if (lim % i !== 0) continue;
      for (const p of [i, -i, lim / i, -lim / i]) {
        const q = target / p;
        if (isWhole(q) && p + q === b) { m = p; n = q; break; }
      }
    }
    if (a === 1) {
      steps.push(`Find two numbers that multiply to $c = ${c}$ and add to $b = ${b}$: they are $${m}$ and $${n}$.`);
      factored = m === n ? `(${linTex(1, m)})^2` : `(${linTex(1, m)})(${linTex(1, n)})`;
      steps.push(`So the equation factorises to $${factored} = 0$`);
      roots = [frac(-m), frac(-n)];
    } else {
      steps.push(`Find two numbers that multiply to $ac = ${a} \\times ${br(c)} = ${target}$ and add to $b = ${b}$: they are $${m}$ and $${n}$.`);
      steps.push(`Split the middle term into $${term(m, "x", true)}$ and $${term(n, "x", true)}$: $${term(a, "x^2", true)}${term(m, "x", false)}${term(n, "x", false)}${term(c, "", false)} = 0$`);
      const h1 = gcd(a, m);
      const a1 = a / h1, m1 = m / h1;
      const h2 = (n * h1) / a; // the bracket (a1·x + m1) appears again
      const first = `${h1 === 1 ? "" : h1}x(${linTex(a1, m1)})`;
      const second = `${h2 < 0 ? "-" : "+"} ${Math.abs(h2) === 1 ? "" : Math.abs(h2)}(${linTex(a1, m1)})`;
      steps.push(`Group in pairs and factorise each pair: $${first} ${second} = 0$`);
      const outer = linTex(h1, h2);
      factored = outer === linTex(a1, m1) ? `(${outer})^2` : `(${outer})(${linTex(a1, m1)})`;
      steps.push(`Take out the common bracket: $${factored} = 0$`);
      roots = [frac(-h2, h1), frac(-m1, a1)];
    }
  }
  if (c !== 0) {
    if (fVal(roots[0]) === fVal(roots[1])) {
      steps.push(`Null factor law: the bracket must equal $0$, so $x = ${fTex(roots[0])}$. This is a repeated root, so there is only one solution.`);
    } else {
      const eqs = factored.match(/\(([^)]+)\)/g).map((t) => t.slice(1, -1));
      steps.push(`Null factor law: $${eqs[0]} = 0$ or $${eqs[1]} = 0$, so $x = ${fTex(roots[0])}$ or $x = ${fTex(roots[1])}$.`);
    }
  }
  const out = answerFrom(a, b, c);
  // Check by substituting each root.
  for (const r0 of fVal(roots[0]) === fVal(roots[1]) ? [roots[0]] : roots) {
    const lhs = fAdd(fAdd(fMul(frac(a), fMul(r0, r0)), fMul(frac(b), r0)), frac(c));
    steps.push(`Check: substituting $x = ${fTex(r0)}$ into $${polyTex(a, b, c)}$ gives $${fTex(lhs)}$ ✓`);
  }
  return { ...out, steps };
}

// ── Method 2: complete the square ──────────────────────────────────────
function bySquare(a, b, c) {
  if (![a, b, c].every(isWhole)) {
    return { error: "This tab needs whole-number a, b and c. Try the Quadratic formula tab for decimals." };
  }
  const steps = [`Start with: $${polyTex(a, b, c)} = 0$`];
  const p = frac(b, a), q = frac(c, a);
  if (a !== 1) steps.push(`Divide every term by $a = ${a}$ so the $x^2$ term has a coefficient of $1$: $${polyTex(1, p, q)} = 0$`);
  steps.push(`Move the constant to the right-hand side: $${polyTex(1, p, 0)} = ${fTex(fNeg(q))}$`);
  const half = frac(p.n, p.d * 2);
  const halfSq = fMul(half, half);
  if (p.n === 0) {
    steps.push("There is no $x$ term, so the left-hand side is already a square.");
  } else {
    steps.push(`Halve the coefficient of $x$ and square it: $\\left(${fTex(p)} \\div 2\\right)^2 = ${fTexB(half)}^2 = ${fTex(halfSq)}$. Add $${fTex(halfSq)}$ to both sides.`);
  }
  const R = fAdd(fNeg(q), halfSq);
  const sq = half.n === 0 ? "x^2" : `\\left(x ${half.n < 0 ? "-" : "+"} ${fTex({ n: Math.abs(half.n), d: half.d })}\\right)^2`;
  if (half.n !== 0) steps.push(`The left-hand side is now a perfect square: $${sq} = ${fTex(R)}$`);
  if (R.n < 0) {
    steps.push(`A square can’t be negative, but the right-hand side is $${fTex(R)}$. There are no real solutions.`);
    return { answer: "No real solutions", steps };
  }
  const shift = fNeg(half); // x = shift ± √R
  if (R.n === 0) {
    steps.push(`Square root both sides: $x ${half.n < 0 ? "-" : "+"} ${fTex({ n: Math.abs(half.n), d: half.d })} = 0$, so $x = ${fTex(shift)}$ (one solution).`);
    return { ...answerFrom(a, b, c), steps };
  }
  // √(n/d) = √(n·d)/d, simplified.
  const { k, r } = simplifySurd(R.n * R.d);
  const coef = frac(k, R.d); // √R = coef·√r
  const rootTexNice = r === 1 ? fTex(coef) : coef.d === 1 ? surdTex(coef.n, r) : `\\dfrac{${surdTex(coef.n, r)}}{${coef.d}}`;
  const lhs = half.n === 0 ? "x" : `x ${half.n < 0 ? "-" : "+"} ${fTex({ n: Math.abs(half.n), d: half.d })}`;
  const same = R.d === 1 && rootTexNice === `\\sqrt{${R.n}}`;
  steps.push(`Take the square root of both sides (remember $\\pm$): $${lhs} = \\pm\\sqrt{${fTex(R)}}${same ? "" : ` = \\pm ${rootTexNice}`}$`);
  if (r === 1) {
    const x1 = fAdd(shift, coef), x2 = fAdd(shift, fNeg(coef));
    steps.push(`So $x = ${fTex(shift)} + ${fTexB(coef)} = ${fTex(x1)}$ or $x = ${fTex(shift)} - ${fTexB(coef)} = ${fTex(x2)}$`);
  } else {
    const ex = exactRoots(a, b, c);
    const raw = `${shift.n === 0 ? "" : `${fTex(shift)} `}\\pm ${rootTexNice}`;
    steps.push(`Solve for $x$: $x = ${raw}${raw === ex.tex ? "" : ` = ${ex.tex}`}$`);
    const [x1, x2] = decimalRoots(a, b, c);
    steps.push(`As decimals: $x \\approx ${fixed(x1, 2)}$ or $x \\approx ${fixed(x2, 2)}$ (2 decimal places)`);
  }
  return { ...answerFrom(a, b, c), steps };
}

// ── Method 3: the quadratic formula ────────────────────────────────────
function byFormula(a, b, c) {
  const D = b * b - 4 * a * c;
  const steps = [
    `Read off the coefficients from $${polyTex(a, b, c)} = 0$: $a = ${fmt(a)}$, $b = ${fmt(b)}$, $c = ${fmt(c)}$.`,
    "The quadratic formula: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
    `Discriminant first: $\\Delta = b^2 - 4ac = ${br(b)}^2 - 4 \\times ${br(a)} \\times ${br(c)} = ${fmt(D)}$`,
  ];
  if (D < -1e-12) {
    steps.push("$\\Delta < 0$: you can’t take the square root of a negative number, so there are no real solutions. The parabola never crosses the x-axis.");
    return { answer: "No real solutions", steps };
  }
  if (Math.abs(D) < 1e-12) {
    const x = -b / (2 * a);
    const val = [a, b].every(isWhole) ? fTex(frac(-b, 2 * a)) : fmt(x);
    steps.push(`$\\Delta = 0$, so the $\\pm$ part is $0$ and $x = \\dfrac{-b}{2a} = \\dfrac{${fmt(-b)}}{${fmt(2 * a)}} = ${val}$ (one solution).`);
    return { ...answerFrom(a, b, c), steps };
  }
  steps.push(`Substitute: $x = \\dfrac{${fmt(-b)} \\pm \\sqrt{${fmt(D)}}}{${fmt(2 * a)}}$`);
  if ([a, b, c].every(isWhole)) {
    const ex = exactRoots(a, b, c);
    if (ex.rational) {
      const k = Math.round(Math.sqrt(D));
      steps.push(`$\\sqrt{${D}} = ${k}$, so $x = \\dfrac{${fmt(-b)} + ${k}}{${fmt(2 * a)}} = ${fTex(ex.x1)}$ or $x = \\dfrac{${fmt(-b)} - ${k}}{${fmt(2 * a)}} = ${fTex(ex.x2)}$`);
    } else {
      const { k, r } = simplifySurd(D);
      if (k !== 1) steps.push(`Simplify the surd: $\\sqrt{${D}} = ${surdTex(k, r)}$`);
      steps.push(`Exact answer: $x = ${ex.tex}$`);
      const [x1, x2] = decimalRoots(a, b, c);
      steps.push(`As decimals: $x \\approx ${fixed(x1, 2)}$ or $x \\approx ${fixed(x2, 2)}$ (2 decimal places)`);
    }
  } else {
    const [x1, x2] = decimalRoots(a, b, c);
    steps.push(`$x \\approx ${fixed(x1, 2)}$ or $x \\approx ${fixed(x2, 2)}$ (2 decimal places)`);
  }
  return { ...answerFrom(a, b, c), steps };
}

export function solve(method, aRaw, bRaw, cRaw) {
  const a = parseNum(aRaw), b = parseNum(bRaw), c = parseNum(cRaw);
  if ([a, b, c].some((v) => v === null)) return { error: "Enter a, b and c (use 0 if a term is missing)." };
  if ([a, b, c].some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 2, -3 or 0.5." };
  if (a === 0) return { error: "a can’t be 0, or it isn’t a quadratic. Solve the linear equation bx + c = 0 instead." };
  if ([a, b, c].some((v) => Math.abs(v) > 100000)) return { error: "Keep a, b and c between −100000 and 100000." };
  const fn = method === "factorise" ? byFactorising : method === "square" ? bySquare : byFormula;
  const res = fn(a, b, c);
  if (res.error) return res;
  return { ...res, tip: advice(a, b, c) };
}
