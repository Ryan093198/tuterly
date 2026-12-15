// Straight line graph engine for LineGraphCalc.jsx. Takes a line in one of
// four forms (y = mx + c, ax + by = c, a gradient and a point, or two points)
// and returns the equation, both intercepts, two points to plot and the
// working. Exact fractions throughout, so 2/3 stays 2/3. Plain arithmetic, no
// AI. Kept free of imports so the logic can be tested on its own.

export const MODES = {
  mc: {
    tab: "y = mx + c",
    fields: ["Gradient (m)", "y-intercept (c)"],
    start: ["-2/3", "4"],
  },
  abc: {
    tab: "ax + by = c",
    fields: ["a", "b", "c"],
    start: ["3", "4", "12"],
  },
  pt: {
    tab: "Gradient and a point",
    fields: ["Gradient (m)", "x of the point", "y of the point"],
    start: ["3", "2", "1"],
  },
  two: {
    tab: "Two points",
    fields: ["x₁", "y₁", "x₂", "y₂"],
    start: ["-3", "-1", "6", "5"],
  },
};

// ── Exact fractions ───────────────────────────────────────────────────
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
function fr(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g || 0, d: d / g };
}
const add = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const neg = (a) => fr(-a.n, a.d);
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => fr(a.n * b.n, a.d * b.d);
const div = (a, b) => fr(a.n * b.d, a.d * b.n);
export const val = (a) => a.n / a.d;
const zero = (a) => a.n === 0;

// "3", "-1.5", "2/3", "-2/3" -> a fraction; null if blank, undefined if not a number.
export function parse(raw) {
  const s = String(raw ?? "").trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/^\+/, "");
  if (!s) return null;
  const m = /^(-?\d*\.?\d+|-?\d+\.)(?:\/(-?\d*\.?\d+))?$/.exec(s);
  if (!m) return undefined;
  const dec = (t) => {
    const places = (t.split(".")[1] || "").length;
    return places > 4 ? undefined : fr(Math.round(Number(t) * 10 ** places), 10 ** places);
  };
  const top = dec(m[1]);
  const bot = m[2] === undefined ? fr(1) : dec(m[2]);
  if (!top || !bot || zero(bot)) return undefined;
  return div(top, bot);
}

// ── Display ───────────────────────────────────────────────────────────
const tex = (a) => (a.d === 1 ? `${a.n}` : `${a.n < 0 ? "-" : ""}\\frac{${Math.abs(a.n)}}{${a.d}}`);
const texB = (a) => (a.n < 0 ? `\\left(${tex(a)}\\right)` : tex(a));
const txt = (a) => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`).replace("-", "−");
// A coefficient in front of a letter: x, -x, 3x, \frac{2}{3}x.
const coefT = (a, l) => (a.n === a.d ? l : a.n === -a.d ? `-${l}` : `${tex(a)}${l}`);
const coefP = (a, l) => (a.n === a.d ? l : a.n === -a.d ? `−${l}` : a.d === 1 ? `${txt(a)}${l}` : `${a.n < 0 ? "−" : ""}(${Math.abs(a.n)}/${a.d})${l}`);
const abs = (a) => fr(Math.abs(a.n), a.d);

function eqTex(m, c) {
  if (zero(m)) return `y = ${tex(c)}`;
  return `y = ${coefT(m, "x")}${zero(c) ? "" : ` ${c.n < 0 ? "-" : "+"} ${tex(abs(c))}`}`;
}
function eqTxt(m, c) {
  if (zero(m)) return `y = ${txt(c)}`;
  return `y = ${coefP(m, "x")}${zero(c) ? "" : ` ${c.n < 0 ? "−" : "+"} ${txt(abs(c))}`}`;
}
const pT = (x, y) => `(${tex(x)}, ${tex(y)})`;
const P = (x, y) => ({ x: val(x), y: val(y), label: `(${txt(x)}, ${txt(y)})` });

// Steps and points shared by every non-vertical line once m and c are known.
function finish(steps, m, c, given = [], skipRead = false) {
  const O = fr(0);
  const eq = eqTxt(m, c);
  const out = { m, c, vertical: false, equation: eq, yInt: c, xInt: null };
  if (zero(m)) {
    steps.push(`The gradient is $0$, so this is a horizontal line. Every point on it has a $y$-value of $${tex(c)}$.`);
    if (zero(c)) steps.push("$y = 0$ is the $x$-axis itself.");
    else steps.push(`It crosses the $y$-axis at $${pT(O, c)}$ and never meets the $x$-axis.`);
    return { ...out, steps, answer: `${eq} (a horizontal line)`, points: given.length ? given : [P(O, c)], second: null };
  }
  if (!skipRead) steps.push(`Read off the gradient and $y$-intercept: $m = ${tex(m)}$ and $c = ${tex(c)}$.`);
  steps.push(`Plot the $y$-intercept $${pT(O, c)}$.`);
  const run = fr(m.d), rise = fr(m.n);
  const x2 = run, y2 = add(c, rise);
  const dir = m.n > 0 ? "up" : "down";
  steps.push(`The gradient is $${m.d === 1 ? `${tex(m)} = \\frac{${m.n}}{1}` : tex(m)}$, so from there go $${m.d}$ right and $${Math.abs(m.n)}$ ${dir} to reach $${pT(x2, y2)}$. Rule the line through both points.`);
  const xi = div(neg(c), m);
  out.xInt = xi;
  if (zero(c)) {
    steps.push("The line goes through the origin, so $(0, 0)$ is both the $x$-intercept and the $y$-intercept.");
  } else {
    steps.push(`For the $x$-intercept, let $y = 0$: $0 = ${eqTex(m, c).slice(4)}$, so $x = ${tex(xi)}$. The line crosses the $x$-axis at $${pT(xi, O)}$.`);
  }
  const pts = [...given, P(O, c), P(x2, y2)];
  return {
    ...out,
    steps,
    answer: `${eq} · y-intercept (0,\u00a0${txt(c)}) · x-intercept (${txt(xi)},\u00a00)`,
    points: pts,
    second: { x: x2, y: y2 },
  };
}

function vertical(steps, k, given = []) {
  const O = fr(0);
  steps.push(`The line is vertical: every point on it has an $x$-value of $${tex(k)}$. Its gradient is undefined, so it can't be written as $y = mx + c$.`);
  return {
    vertical: true,
    k,
    m: null,
    c: null,
    xInt: k,
    yInt: null,
    second: null,
    equation: `x = ${txt(k)}`,
    answer: `x = ${txt(k)} (a vertical line, gradient undefined)`,
    steps,
    points: given.length ? given : [P(k, O)],
  };
}

export function solve(mode, raw) {
  const M = MODES[mode];
  if (!M) return { error: "Pick what you know about the line." };
  const v = M.fields.map((_, i) => parse(raw?.[i]));
  if (v.some((x) => x === null)) return { error: "Fill in every box first. Type 0 if a number is missing." };
  if (v.some((x) => x === undefined)) return { error: "Enter numbers only, like 3, -1.5 or 2/3." };
  if (v.some((x) => Math.abs(val(x)) > 1000 || x.d > 1000)) return { error: "Use numbers between -1000 and 1000." };
  const steps = [];

  if (mode === "mc") return finish(steps, v[0], v[1]);

  if (mode === "abc") {
    const [a, b, c] = v;
    if (zero(a) && zero(b)) return { error: "a and b can't both be 0: there would be no x or y in the equation." };
    if (zero(b)) {
      steps.push(a.n === a.d ? "There is no $y$ term." : `There is no $y$ term. Divide both sides of $${coefT(a, "x")} = ${tex(c)}$ by $${tex(a)}$: $x = ${tex(div(c, a))}$.`);
      return vertical(steps, div(c, a));
    }
    const left = `${zero(a) ? "" : coefT(a, "x")}${zero(a) ? coefT(b, "y") : ` ${b.n < 0 ? "-" : "+"} ${coefT(abs(b), "y")}`}`;
    const m = div(neg(a), b), k = div(c, b);
    if (!zero(a)) {
      const rhs = `${zero(a) ? "" : coefT(neg(a), "x")}${zero(c) ? "" : ` ${c.n < 0 ? "-" : "+"} ${tex(abs(c))}`}`;
      steps.push(`Start with $${left} = ${tex(c)}$. Move the $x$ term to the other side: $${coefT(b, "y")} = ${rhs}$.`);
    }
    if (b.n !== b.d) steps.push(`Divide every term by $${tex(b)}$: $${eqTex(m, k)}$.`);
    return finish(steps, m, k);
  }

  if (mode === "pt") {
    const [m, x, y] = v;
    steps.push(`Start with $y = mx + c$ and put in $m = ${tex(m)}$, $x = ${tex(x)}$ and $y = ${tex(y)}$: $${tex(y)} = ${tex(m)} \\times ${texB(x)} + c$.`);
    const mx = mul(m, x), c = sub(y, mx);
    steps.push(`$${tex(y)} = ${tex(mx)} + c$, so $c = ${tex(c)}$.`);
    steps.push(`The equation is $${eqTex(m, c)}$.`);
    return finish(steps, m, c, [P(x, y)], true);
  }

  const [x1, y1, x2, y2] = v;
  const run = sub(x2, x1), rise = sub(y2, y1);
  if (zero(run) && zero(rise)) return { error: "The two points are the same. Enter two different points." };
  const given = [P(x1, y1), P(x2, y2)];
  if (zero(run)) {
    steps.push(`Both points have the same $x$-value, so the run is $0$.`);
    return vertical(steps, x1, given);
  }
  const m = div(rise, run);
  const plain = `\\frac{${tex(y2)} - ${texB(y1)}}{${tex(x2)} - ${texB(x1)}} = \\frac{${tex(rise)}}{${tex(run)}}`;
  const same = rise.d === 1 && run.d === 1 && m.d !== 1 && m.n === rise.n && m.d === run.n;
  steps.push(`Find the gradient: $m = ${plain}${same ? "" : ` = ${tex(m)}`}$.`);
  const c = sub(y1, mul(m, x1));
  if (!zero(m)) {
    steps.push(`Put $${pT(x1, y1)}$ into $y = mx + c$: $${tex(y1)} = ${tex(m)} \\times ${texB(x1)} + c$, so $${tex(y1)} = ${tex(mul(m, x1))} + c$ and $c = ${tex(c)}$.`);
    steps.push(`Check with $${pT(x2, y2)}$: $${tex(m)} \\times ${texB(x2)} ${c.n < 0 ? "-" : "+"} ${tex(abs(c))} = ${tex(add(mul(m, x2), c))}$, which matches.`);
  }
  return finish(steps, m, c, given, true);
}

// Half-width of a square window that fits every marked point and the
// intercepts, as a whole number of grid steps.
export function windowFor(points) {
  const far = Math.max(4, ...points.flatMap((p) => [Math.abs(p.x), Math.abs(p.y)]));
  const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((s) => far * 1.15 <= s * 8) || Math.ceil(far / 7);
  return { step, half: step * Math.ceil((far * 1.1) / step) };
}
