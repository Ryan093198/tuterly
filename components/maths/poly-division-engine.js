// Polynomial long division engine for PolyDivisionCalc.jsx. Divides a
// polynomial in x (integer or fraction coefficients, degree 1 to 6) by a
// linear divisor px + q, one long-division cycle at a time: divide the
// leading terms, multiply back, subtract, bring down. It then checks the
// remainder with the remainder theorem, P(-q/p). Exact fraction arithmetic,
// no AI, and free of imports so it can be tested on its own.

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => F(a.n * b.n, a.d * b.d);
const div = (a, b) => F(a.n * b.d, a.d * b.n);
const isZero = (a) => a.n === 0;

export const START = { dividend: "x^3 + 2x^2 - 5x - 6", divisor: "x - 2" };

// Number part of a term: "", "+", "-", "3", "-3/4", "2.5".
function parseCoef(s) {
  if (s === "" || s === "+") return F(1);
  if (s === "-") return F(-1);
  const m = s.match(/^([+-]?)(\d+(?:\.\d+)?|\.\d+)(?:\/(\d+))?$/);
  if (!m) return null;
  const sign = m[1] === "-" ? -1 : 1;
  let num = m[2];
  let den = 1;
  if (num.includes(".")) {
    const places = num.split(".")[1].length;
    den = 10 ** places;
    num = Math.round(Number(num) * den);
  } else num = Number(num);
  if (m[3]) {
    if (Number(m[3]) === 0) return null;
    den *= Number(m[3]);
  }
  return F(sign * num, den);
}

const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6" };

// "2x^3 - 7x + 4" -> coefficients, highest power first. Returns { coefs } or { error }.
export function parsePoly(raw, maxDeg = 6) {
  let s = String(raw ?? "").toLowerCase().replace(/[⁰¹²³⁴⁵⁶]/g, (c) => "^" + SUP[c]);
  s = s.replace(/[−–]/g, "-").replace(/\*/g, "").replace(/\s+/g, "");
  if (!s) return { error: "Type a polynomial, like x^3 + 2x^2 - 5x - 6." };
  if (/[^0-9x^+\-./]/.test(s)) return { error: "Use x as the variable, ^ for powers and + or - between terms, like 2x^3 - 7x + 4." };
  const terms = s.match(/[+-]?[^+-]+/g);
  if (!terms) return { error: "Type a polynomial, like x^3 + 2x^2 - 5x - 6." };
  const byPow = new Map();
  for (const t of terms) {
    const m = t.match(/^([+-]?[0-9./]*)(x(?:\^(\d+))?)?$/);
    if (!m || (!m[2] && (m[1] === "" || m[1] === "+" || m[1] === "-"))) return { error: `I couldn't read the term "${t}". Write terms like 3x^2, -x or 5.` };
    const c = parseCoef(m[1]);
    if (!c) return { error: `I couldn't read the number in "${t}".` };
    const p = m[2] ? (m[3] ? Number(m[3]) : 1) : 0;
    if (p > maxDeg) return { error: `Keep the highest power to x^${maxDeg} or less.` };
    byPow.set(p, add(byPow.get(p) || F(0), c));
  }
  let deg = -1;
  for (const [p, c] of byPow) if (!isZero(c) && p > deg) deg = p;
  if (deg < 0) return { error: "That polynomial is zero. Type one with at least one non-zero term." };
  const coefs = [];
  for (let p = deg; p >= 0; p--) coefs.push(byPow.get(p) || F(0));
  return { coefs };
}

// ── Formatting as LaTeX ───────────────────────────────────────────────
function fracTex(a) {
  const n = Math.abs(a.n);
  return a.d === 1 ? String(n) : `\\tfrac{${n}}{${a.d}}`;
}
export function numTex(a) {
  return (a.n < 0 ? "-" : "") + fracTex(a);
}
function termTex(c, p, first) {
  const neg = c.n < 0;
  const mag = fracTex(c);
  const one = Math.abs(c.n) === 1 && c.d === 1;
  const body = p === 0 ? mag : `${one ? "" : mag}x${p > 1 ? `^{${p}}` : ""}`;
  if (first) return (neg ? "-" : "") + body;
  return (neg ? " - " : " + ") + body;
}
// coefs highest power first; topPow is the power of coefs[0].
export function polyTex(coefs, topPow = coefs.length - 1) {
  let out = "";
  coefs.forEach((c, i) => {
    if (isZero(c)) return;
    out += termTex(c, topPow - i, out === "");
  });
  return out || "0";
}
const monoTex = (c, p) => termTex(c, p, true);
// Like polyTex but keeps zero terms after the first (a working row such as 2x^3 + 0x^2).
function rowTex(coefs, topPow) {
  return coefs.map((c, i) => termTex(c, topPow - i, i === 0)).join("");
}

// ── Division ─────────────────────────────────────────────────────────
export function divide(input) {
  const P = parsePoly(input?.dividend);
  if (P.error) return { error: `Dividend: ${P.error}` };
  const D = parsePoly(input?.divisor, 1);
  if (D.error) return { error: D.error.startsWith("Keep") ? "The divisor must be linear, like x - 2, x + 3 or 2x - 1." : `Divisor: ${D.error}` };
  if (D.coefs.length !== 2) return { error: "The divisor must be linear, like x - 2, x + 3 or 2x - 1." };
  const [p, q] = D.coefs;
  const a = P.coefs;
  const n = a.length - 1;
  if (n < 1) return { error: "The dividend needs an x term, so its degree is at least 1." };

  const divTex = polyTex(D.coefs);
  const steps = [];
  const missing = [];
  for (let i = 1; i < a.length; i++) if (isZero(a[i])) missing.push(n - i);
  steps.push(
    `Write the dividend in descending powers${missing.length ? `, with a $0$ term for each missing power (${missing.map((k) => (k === 0 ? "the constant" : `$x${k > 1 ? `^{${k}}` : ""}$`)).join(", ")})` : ""}: $${rowTex(a, n)}$.`
  );

  // Long division: keep a working row (current part of the dividend).
  const quot = [];
  let work = [a[0], a[1]];
  for (let i = 0; i < n; i++) {
    const pow = n - i; // power of work[0]
    const qc = div(work[0], p);
    quot.push(qc);
    const prod = [mul(qc, p), mul(qc, q)];
    const diff = sub(work[1], prod[1]);
    const lead = monoTex(work[0], pow);
    const qt = monoTex(qc, pow - 1);
    const workTex = rowTex(work, pow);
    let line = isZero(work[0])
      ? `The $x${pow > 1 ? `^{${pow}}` : ""}$ term is now $0$, so the next term of the quotient is $0$ and nothing is subtracted.`
      : `Divide $${lead}$ by $${monoTex(p, 1)}$ to get $${qt}$. Multiply: $${qt === "1" ? "" : qt === "-1" ? "-" : qt}(${divTex}) = ${polyTex(prod, pow)}$. Subtract: $(${workTex}) - (${polyTex(prod, pow)}) = ${polyTex([diff], pow - 1)}$.`;
    if (i < n - 1) {
      work = [diff, a[i + 2]];
      line += ` Bring down the next term, $${termTex(a[i + 2], pow - 2, false).trim().replace(/^([+-]) /, "$1")}$, to give $${rowTex(work, pow - 1)}$.`;
    } else {
      work = [diff];
    }
    steps.push(line);
  }
  const rem = work[0];
  const qTex = polyTex(quot, n - 1);
  const root = F(-q.n * p.d, q.d * p.n);
  // P(root) by direct substitution, independent of the division above.
  let val = F(0);
  a.forEach((c) => { val = add(mul(val, root), c); });
  const remTex = numTex(rem);
  steps.push(`Stop: the remainder $${remTex}$ is a number, so its degree is less than the divisor's.`);
  const rootTex = numTex(root);
  steps.push(
    `Check with the remainder theorem: $x = ${rootTex}$ makes $${divTex} = 0$, and $P(${rootTex}) = ${numTex(val)}$${val.n === rem.n && val.d === rem.d ? ", which matches the remainder." : "."}`
  );
  const factor = isZero(rem);
  if (factor) steps.push(`The remainder is $0$, so $${divTex}$ is a factor: $${polyTex(a)} = (${divTex})(${qTex})$.`);
  else steps.push(`Write the result as $${polyTex(a)} = (${divTex})(${qTex}) ${rem.n < 0 ? "-" : "+"} ${fracTex(rem)}$.`);

  return {
    answer: factor ? `Quotient $${qTex}$, remainder $0$` : `Quotient $${qTex}$, remainder $${remTex}$`,
    quotient: quot,
    remainder: rem,
    factor,
    steps,
  };
}
