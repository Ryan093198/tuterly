// Line of best fit engine for BestFitCalc.jsx and ScatterPlot.jsx. Two ways
// in: a list of data (least squares line through the mean point), or two
// points read off a line drawn by eye. Returns the equation, a prediction
// and the working. Plain arithmetic, no AI. Kept free of imports so the logic
// can be tested on its own.

export const MODES = {
  data: {
    tab: "From data",
    hint: "The x-values and y-values must be in matching order. Separate them with commas or spaces.",
  },
  two: {
    tab: "From two points on my line",
    hint: "Use this when you drew the line by eye. Choose two points on the line that are far apart.",
  },
};

export const START = {
  xs: "8, 10, 12, 13, 15, 16, 18, 20",
  ys: "46, 43, 36, 37, 30, 27, 22, 15",
  x1: "10", y1: "42", x2: "18", y2: "22",
  at: "11",
};

const clean = (s) => String(s ?? "").trim().replace(/[−–]/g, "-");
const num = (s) => {
  const t = clean(s);
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN;
};
const list = (s) => clean(s).split(/[\s,;]+/).filter(Boolean).map(num);

// 2 decimal places, or 3 significant figures for numbers smaller than 1.
export function tidy(n) {
  if (Math.abs(n) < 1e-12) return "0";
  const t = Math.abs(n) >= 1 ? n.toFixed(2) : Number(n.toPrecision(3)).toFixed(12);
  return t.replace(/\.?0+$/, "");
}
const same = (n, t) => Math.abs(n - Number(t)) < 1e-9 * Math.max(1, Math.abs(n));
const eq = (n) => (same(n, tidy(n)) ? "=" : "\\approx");
const br = (n) => (n < 0 ? `(${tidy(n)})` : tidy(n));
const minus = (s) => s.replace(/-/g, "−");

// y = -2.5x + 67, with 1x written as x and + 0 left off.
export function equation(m, c) {
  const ms = tidy(m), cs = tidy(c);
  if (ms === "0") return `y = ${cs}`;
  const mx = ms === "1" ? "x" : ms === "-1" ? "-x" : `${ms}x`;
  if (cs === "0") return `y = ${mx}`;
  return `y = ${mx} ${c < 0 ? "-" : "+"} ${cs.replace("-", "")}`;
}

function predict(steps, m, c, raw, lo, hi) {
  if (!clean(raw)) return {};
  const x = num(raw);
  if (Number.isNaN(x)) return { error: "The x-value to predict from must be a number, or leave that box empty." };
  if (Math.abs(x) > 1e6) return { error: "Use numbers between -1 000 000 and 1 000 000." };
  const y = m * x + c;
  steps.push(`Predict for $x = ${tidy(x)}$ (using the unrounded gradient and intercept): $y ${eq(y)} ${tidy(y)}$.`);
  let kind = null;
  if (lo !== undefined) {
    kind = x < lo || x > hi ? "extrapolation" : "interpolation";
    steps.push(kind === "interpolation"
      ? `$x = ${tidy(x)}$ is inside the data, which runs from ${minus(tidy(lo))} to ${minus(tidy(hi))}. This is interpolation, so the prediction is reasonable if the points sit close to the line.`
      : `$x = ${tidy(x)}$ is outside the data, which runs from ${minus(tidy(lo))} to ${minus(tidy(hi))}. This is extrapolation, so treat the prediction with care.`);
  }
  return { x, y, kind };
}

export function solve(mode, v) {
  const steps = [];
  if (mode === "two") {
    const raw = [v.x1, v.y1, v.x2, v.y2];
    if (raw.some((s) => !clean(s))) return { error: "Fill in both points first." };
    const p = raw.map(num);
    if (p.some(Number.isNaN)) return { error: "Enter numbers only, like 3, -1.5 or 42." };
    if (p.some((n) => Math.abs(n) > 1e6)) return { error: "Use numbers between -1 000 000 and 1 000 000." };
    const [x1, y1, x2, y2] = p;
    if (x1 === x2) return { error: x1 === x2 && y1 === y2 ? "Those are the same point. Choose two different points on the line." : "Both points have the same x-value, so the line is vertical and has no gradient." };
    const m = (y2 - y1) / (x2 - x1);
    const c = y1 - m * x1;
    steps.push(`Gradient: $m = \\dfrac{${tidy(y2)} - ${br(y1)}}{${tidy(x2)} - ${br(x1)}} = \\dfrac{${tidy(y2 - y1)}}{${tidy(x2 - x1)}}${same(m, tidy(m)) && x2 - x1 === 1 ? "" : ` ${eq(m)} ${tidy(m)}`}$`);
    steps.push(`Put $(${tidy(x1)}, ${tidy(y1)})$ into $y = mx + c$: $c = ${tidy(y1)} - ${br(m)} \\times ${br(x1)} ${same(m, tidy(m)) ? eq(c) : "\\approx"} ${tidy(c)}$`);
    steps.push(`Equation: $${equation(m, c)}$`);
    const pr = predict(steps, m, c, v.at);
    if (pr.error) return pr;
    return {
      m, c, steps, equation: minus(equation(m, c)), pred: pr.y === undefined ? null : pr,
      points: [], marks: [{ x: x1, y: y1 }, { x: x2, y: y2 }],
    };
  }

  const xs = list(v.xs), ys = list(v.ys);
  if (!xs.length || !ys.length) return { error: "Type your x-values and y-values first." };
  if ([...xs, ...ys].some(Number.isNaN)) return { error: "Enter numbers only, separated by commas or spaces." };
  if (xs.length !== ys.length) return { error: `You have ${xs.length} x-value${xs.length === 1 ? "" : "s"} but ${ys.length} y-value${ys.length === 1 ? "" : "s"}. Every point needs one of each.` };
  const n = xs.length;
  if (n < 3) return { error: "Enter at least 3 points. Two points always make a perfect line, so there is nothing to fit." };
  if (n > 50) return { error: "Enter up to 50 points." };
  if ([...xs, ...ys].some((a) => Math.abs(a) > 1e6)) return { error: "Use numbers between -1 000 000 and 1 000 000." };
  if (xs.every((x) => x === xs[0])) return { error: "Every x-value is the same, so the points sit on a vertical line and no line of best fit can be found." };

  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const mx = sum(xs) / n, my = sum(ys) / n;
  const sxy = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const sxx = sum(xs.map((x) => (x - mx) ** 2));
  const flat = ys.every((y) => y === ys[0]);
  const m = flat ? 0 : sxy / sxx;
  const c = my - m * mx;
  steps.push(`Mean of the x-values: $\\bar{x} = \\dfrac{${tidy(sum(xs))}}{${n}} ${eq(mx)} ${tidy(mx)}$`);
  steps.push(`Mean of the y-values: $\\bar{y} = \\dfrac{${tidy(sum(ys))}}{${n}} ${eq(my)} ${tidy(my)}$`);
  steps.push(`The line goes through the mean point $(${tidy(mx)}, ${tidy(my)})$.`);
  steps.push(`For each point, multiply its distance from $\\bar{x}$ by its distance from $\\bar{y}$, then add them up: ${minus(tidy(sxy))}. Square each distance from $\\bar{x}$ and add those up: ${tidy(sxx)}.`);
  steps.push(`Gradient: $m = \\dfrac{${tidy(sxy)}}{${tidy(sxx)}} ${eq(m)} ${tidy(m)}$`);
  steps.push(`y-intercept: $c = \\bar{y} - m\\bar{x} ${eq(c)} ${tidy(c)}$`);
  steps.push(`Equation: $${equation(m, c)}$`);
  const pr = predict(steps, m, c, v.at, Math.min(...xs), Math.max(...xs));
  if (pr.error) return pr;
  return {
    m, c, mx, my, steps, equation: minus(equation(m, c)), pred: pr.y === undefined ? null : pr,
    points: xs.map((x, i) => ({ x, y: ys[i] })), marks: [],
  };
}

// Graph window: a tidy step and round ends that cover every value.
export function axis(values) {
  let lo = Math.min(...values), hi = Math.max(...values);
  if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  // Start at 0 when the data is not far from it.
  if (lo > 0 && lo < 0.6 * hi) lo = 0;
  if (hi < 0 && hi > 0.6 * lo) hi = 0;
  const raw = (hi - lo) / 6;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((k) => k * p).find((s) => s >= raw * 0.999);
  const a = Math.floor(lo / step + 1e-9) * step, b = Math.ceil(hi / step - 1e-9) * step;
  const ticks = [];
  for (let i = 0; i <= Math.round((b - a) / step); i++) ticks.push(Number((a + i * step).toPrecision(10)));
  return { lo: ticks[0], hi: ticks[ticks.length - 1], ticks };
}
