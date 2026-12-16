// Equation of a circle engine for CircleEquationCalc.jsx. Four ways in: the
// centre and radius, the expanded form x² + y² + Dx + Ey + F = 0, the centre
// and a point on the circle, or a point to test against a circle. Returns the
// equation, centre, radius, what to plot and the working. Exact fractions and
// surds throughout. Plain arithmetic, no AI. Kept free of imports so the
// logic can be tested on its own.

export const MODES = {
  cr: {
    tab: "Centre and radius",
    fields: ["x of the centre", "y of the centre", "Radius"],
    start: ["-2", "1", "3"],
    hint: "Type 0 and 0 for a circle centred at the origin.",
  },
  gen: {
    tab: "Expanded equation",
    fields: ["Number with x", "Number with y", "Number on its own"],
    start: ["-10", "4", "13"],
    hint: "For x² + y² − 10x + 4y + 13 = 0, type −10, 4 and 13. Everything must be on one side, with nothing in front of x² or y².",
  },
  pt: {
    tab: "Centre and a point",
    fields: ["x of the centre", "y of the centre", "x of the point", "y of the point"],
    start: ["0", "-2", "3", "2"],
    hint: "The point is any point the circle passes through.",
  },
  test: {
    tab: "Is a point on it?",
    fields: ["x of the centre", "y of the centre", "Number on the right (r²)", "x of the point", "y of the point"],
    start: ["1", "-3", "50", "8", "-2"],
    hint: "For (x − 1)² + (y + 3)² = 50, the number on the right is 50.",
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
const abs = (a) => fr(Math.abs(a.n), a.d);
const val = (a) => a.n / a.d;
const zero = (a) => a.n === 0;

// "3", "-1.5", "2/3" -> a fraction; null if blank, undefined if not a number.
export function parse(raw) {
  const s = String(raw ?? "").trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/^\+/, "");
  if (!s) return null;
  const m = /^(-?\d*\.?\d+|-?\d+\.)(?:\/(\d*\.?\d+))?$/.exec(s);
  if (!m) return undefined;
  const dec = (t) => {
    const places = (t.split(".")[1] || "").length;
    return places > 2 ? undefined : fr(Math.round(Number(t) * 10 ** places), 10 ** places);
  };
  const top = dec(m[1]);
  const bot = m[2] === undefined ? fr(1) : dec(m[2]);
  if (!top || !bot || zero(bot)) return undefined;
  return div(top, bot);
}

// √(n/d) as (k√s)/d with s square-free.
export function root(a) {
  let k = 1, s = a.n * a.d;
  for (let f = 2; f * f <= s; f++) while (s % (f * f) === 0) { s /= f * f; k *= f; }
  if (a.n === 0) return { k: fr(0), s: 1 };
  return { k: fr(k, a.d), s };
}

// ── Display ───────────────────────────────────────────────────────────
const tex = (a) => (a.d === 1 ? `${a.n}` : `${a.n < 0 ? "-" : ""}\\frac{${Math.abs(a.n)}}{${a.d}}`);
const txt = (a) => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`).replace("-", "−");
const texB = (a) => (a.n < 0 ? `(${tex(a)})` : tex(a));
const round2 = (x) => `${+x.toFixed(2)}`.replace("-", "−");
const sqT = (a) => (a.d === 1 && a.n >= 0 ? `${a.n}^2` : `\\left(${tex(a)}\\right)^2`);
const rootTex = ({ k, s }) => (s === 1 ? tex(k) : k.d === 1 ? `${k.n === 1 ? "" : k.n}\\sqrt{${s}}` : `\\frac{${k.n === 1 ? "" : k.n}\\sqrt{${s}}}{${k.d}}`);
const rootTxt = ({ k, s }) => (s === 1 ? txt(k) : `${k.n === 1 ? "" : k.n}√${s}${k.d === 1 ? "" : `/${k.d}`}`);
const pT = (x, y) => `(${tex(x)}, ${tex(y)})`;
const pX = (x, y) => `(${txt(x)}, ${txt(y)})`;
const P = (x, y) => ({ x: val(x), y: val(y), label: pX(x, y) });

// (x - 3)^2, (x + 2)^2 or x^2
const brT = (l, a) => (zero(a) ? `${l}^2` : `(${l} ${a.n < 0 ? "+" : "-"} ${tex(abs(a))})^2`);
const brX = (l, a) => (zero(a) ? `${l}²` : `(${l} ${a.n < 0 ? "+" : "−"} ${txt(abs(a))})²`);
const eqT = (h, k, q) => `${brT("x", h)} + ${brT("y", k)} = ${tex(q)}`;
const eqX = (h, k, q) => `${brX("x", h)} + ${brX("y", k)} = ${txt(q)}`;

// + 8x, - 2y, + 8 (nothing for 0), with a 1 in front of a letter left out.
const term = (a, l = "", t = tex) => {
  if (zero(a)) return "";
  const size = abs(a);
  const n = l && size.n === 1 && size.d === 1 ? "" : t(size);
  return ` ${a.n < 0 ? (t === tex ? "-" : "−") : "+"} ${n}${l}`;
};
const genT = (D, E, F) => `x^2 + y^2${term(D, "x")}${term(E, "y")}${term(F)} = 0`;
const coefX = (a, l, t) => (a.d === 1 ? term(a, l, t) : ` ${a.n < 0 ? "−" : "+"} (${txt(abs(a))})${l}`);
const genX = (D, E, F) => `x² + y²${coefX(D, "x", txt)}${coefX(E, "y", txt)}${term(F, "", txt)} = 0`;

const approx = (r) => (r.s === 1 ? "" : ` \\approx ${round2(val(r.k) * Math.sqrt(r.s))}`);
const radiusX = (r) => `radius ${rootTxt(r)}${r.s === 1 ? "" : ` ≈ ${round2(val(r.k) * Math.sqrt(r.s))}`}`;

// The sketching step: four points directly right, left, above and below.
function sketch(steps, h, k, q) {
  const r = root(q);
  if (r.s === 1) {
    steps.push(`To sketch it, plot the centre and go $${tex(r.k)}$ right, left, up and down: $${pT(add(h, r.k), k)}$, $${pT(sub(h, r.k), k)}$, $${pT(h, add(k, r.k))}$ and $${pT(h, sub(k, r.k))}$. Join them with a smooth curve.`);
  } else {
    steps.push(`To sketch it, plot the centre and go about $${round2(val(r.k) * Math.sqrt(r.s))}$ units right, left, up and down, then join the four points with a smooth curve.`);
  }
}

function result(steps, h, k, q, extra = {}) {
  const r = root(q);
  return {
    h: val(h), k: val(k), r2: val(q), r: Math.sqrt(val(q)),
    equation: eqX(h, k, q),
    centre: pX(h, k),
    radius: rootTxt(r),
    answer: `${eqX(h, k, q)} · centre ${pX(h, k).replace(" ", " ")} · ${radiusX(r)}`,
    points: [P(h, k)],
    steps,
    ...extra,
  };
}

export function solve(mode, raw) {
  const M = MODES[mode];
  if (!M) return { error: "Pick what you know about the circle." };
  const v = M.fields.map((_, i) => parse(raw?.[i]));
  if (v.some((x) => x === null)) return { error: "Fill in every box first. Type 0 if a number is missing." };
  if (v.some((x) => x === undefined)) return { error: "Enter numbers only, like 3, -1.5 or 2/3 (up to 2 decimal places)." };
  const big = mode === "test" ? (x, i) => (i === 2 ? 10000 : 100) : () => (mode === "gen" ? 10000 : 100);
  if (v.some((x, i) => Math.abs(val(x)) > big(x, i) || x.d > 100)) return { error: `Those numbers are too big for this checker. Use numbers between -100 and 100${mode === "cr" || mode === "pt" ? "" : " (the number on its own can go up to 10 000)"}.` };
  const steps = [];

  if (mode === "cr") {
    const [h, k, r] = v;
    if (r.n <= 0) return { error: "The radius must be more than 0." };
    const q = mul(r, r);
    steps.push(`Start with $(x - h)^2 + (y - k)^2 = r^2$. The centre is $(h, k) = ${pT(h, k)}$ and $r = ${tex(r)}$.`);
    steps.push(`Square the radius: $r^2 = ${sqT(r)} = ${tex(q)}$.`);
    if (zero(h) && zero(k)) steps.push(`The centre is the origin, so there is nothing to subtract: $${eqT(h, k, q)}$.`);
    else steps.push(`Put them in, flipping the sign of each coordinate inside its bracket: $${eqT(h, k, q)}$.`);
    const D = neg(add(h, h)), E = neg(add(k, k)), F = sub(add(mul(h, h), mul(k, k)), q);
    if (!zero(h) || !zero(k)) steps.push(`Expanded, that is $${genT(D, E, F)}$.`);
    sketch(steps, h, k, q);
    return result(steps, h, k, q, { expanded: genX(D, E, F) });
  }

  if (mode === "gen") {
    const [D, E, F] = v;
    if (Math.abs(val(D)) > 200 || Math.abs(val(E)) > 200) return { error: "Use numbers between -200 and 200 with x and y." };
    const two = fr(2), hD = div(D, two), hE = div(E, two);
    const h = neg(hD), k = neg(hE), sD = mul(hD, hD), sE = mul(hE, hE);
    const q = sub(add(sD, sE), F);
    if (zero(D) && zero(E)) {
      steps.push(`There is no $x$ term or $y$ term, so the centre is the origin. Move the number across: $x^2 + y^2 = ${tex(q)}$.`);
    } else {
      const grp = (l, c) => (zero(c) ? `${l}^2` : `(${l}^2${term(c, l)})`);
      steps.push(`Group the $x$ terms and the $y$ terms, and move the number across: $${grp("x", D)} + ${grp("y", E)} = ${tex(neg(F))}$.`);
      const bits = [];
      if (!zero(D)) bits.push(`half of $${tex(D)}$ is $${tex(hD)}$, and $${sqT(hD)} = ${tex(sD)}$`);
      if (!zero(E)) bits.push(`half of $${tex(E)}$ is $${tex(hE)}$, and $${sqT(hE)} = ${tex(sE)}$`);
      const s = bits.join("; ");
      steps.push(`Complete the square: ${s}. Add ${bits.length > 1 ? "both numbers" : "that number"} to both sides.`);
      const adds = [sD, sE].filter((x) => !zero(x)).map((x) => ` + ${tex(x)}`).join("");
      steps.push(`$${brT("x", h)} + ${brT("y", k)} = ${zero(F) ? adds.slice(3) : tex(neg(F)) + adds}${zero(F) && bits.length === 1 ? "" : ` = ${tex(q)}`}$.`);
    }
    if (q.n < 0) {
      steps.push(`The right side is negative, but two squares can never add to a negative number. No point $(x, y)$ works, so there is no circle.`);
      return { none: true, steps, answer: `No circle: r² would be ${txt(q)}`, r2: val(q) };
    }
    if (q.n === 0) {
      steps.push(`The right side is $0$, so the only solution is the single point $${pT(h, k)}$. That is not a circle.`);
      return { none: true, steps, answer: `Just the point ${pX(h, k)}, not a circle`, r2: 0 };
    }
    const r = root(q);
    steps.push(`Read off the centre $${pT(h, k)}$ and the radius $r = \\sqrt{${tex(q)}}${r.s === 1 || rootTex(r) !== `\\sqrt{${tex(q)}}` ? ` = ${rootTex(r)}` : ""}${approx(r)}$.`);
    sketch(steps, h, k, q);
    return result(steps, h, k, q);
  }

  if (mode === "pt") {
    const [h, k, x, y] = v;
    const dx = sub(x, h), dy = sub(y, k), q = add(mul(dx, dx), mul(dy, dy));
    if (zero(q)) return { error: "The centre and the point are the same. Enter a point on the circle itself." };
    const r = root(q);
    steps.push(`The radius is the distance from the centre $${pT(h, k)}$ to $${pT(x, y)}$, so put both into $r^2 = (x - h)^2 + (y - k)^2$.`);
    steps.push(`$r^2 = (${tex(x)} - ${texB(h)})^2 + (${tex(y)} - ${texB(k)})^2 = ${sqT(dx)} + ${sqT(dy)} = ${tex(mul(dx, dx))} + ${tex(mul(dy, dy))} = ${tex(q)}$.`);
    steps.push(`The equation needs $r^2$, so you can use $${tex(q)}$ straight away: $${eqT(h, k, q)}$.`);
    steps.push(`If the question also wants the radius, $r = \\sqrt{${tex(q)}}${r.s === 1 || rootTex(r) !== `\\sqrt{${tex(q)}}` ? ` = ${rootTex(r)}` : ""}${approx(r)}$.`);
    return result(steps, h, k, q, { points: [P(h, k), P(x, y)], radiusTo: P(x, y) });
  }

  const [h, k, q, x, y] = v;
  if (q.n <= 0) return { error: "The number on the right is r², so it must be more than 0." };
  const dx = sub(x, h), dy = sub(y, k), d2 = add(mul(dx, dx), mul(dy, dy));
  const diff = val(sub(d2, q));
  const where = diff === 0 ? "on" : diff < 0 ? "inside" : "outside";
  steps.push(`The circle is $${eqT(h, k, q)}$.`);
  steps.push(`Put $x = ${tex(x)}$ and $y = ${tex(y)}$ into the left side: $${sqT(dx)} + ${sqT(dy)} = ${tex(mul(dx, dx))} + ${tex(mul(dy, dy))} = ${tex(d2)}$.`);
  steps.push(`Compare with $r^2 = ${tex(q)}$: $${tex(d2)} ${diff === 0 ? "=" : diff < 0 ? "<" : ">"} ${tex(q)}$, so the point is ${where === "on" ? "exactly on" : where} the circle.`);
  return result(steps, h, k, q, {
    where,
    answer: `${pX(x, y).replace(" ", " ")} is ${where} the circle ${eqX(h, k, q)}`,
    points: [P(h, k), P(x, y)],
    radiusTo: P(x, y),
  });
}

// A square window, in whole grid steps, that holds the circle, the marked
// points and the origin.
export function windowFor(h, k, r, points = []) {
  const xs = [0, h - r, h + r, ...points.map((p) => p.x)], ys = [0, k - r, k + r, ...points.map((p) => p.y)];
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const step = [1, 2, 5, 10, 20, 50, 100].find((s) => span <= s * 10) || 200;
  const lim = (a) => [Math.floor(Math.min(...a) / step - 0.35), Math.ceil(Math.max(...a) / step + 0.35)];
  let [x0, x1] = lim(xs), [y0, y1] = lim(ys);
  while (x1 - x0 < y1 - y0) { if ((y1 - y0 - x1 + x0) % 2) x1++; else x0--; }
  while (y1 - y0 < x1 - x0) { if ((x1 - x0 - y1 + y0) % 2) y1++; else y0--; }
  return { step, x0: x0 * step, x1: x1 * step, y0: y0 * step, y1: y1 * step };
}
