// Percentage error engine for PercentageErrorCalc.jsx. Three jobs: the error
// between a measured value and the actual (accepted) value; the absolute
// error, limits of accuracy and percentage error of a measurement read from
// an instrument with a given smallest unit (absolute error = half the
// smallest unit); and the relative and percentage error of a measurement
// given as "value ± absolute error". Relative error = absolute error ÷ the
// actual value (or the measurement, when the actual value isn't known).
// Plain arithmetic, no AI. Kept free of imports so the logic can be tested
// on its own.

export const MODES = {
  ma: { tab: "Measured and actual", labels: ["Measured value", "Actual value"], start: ["118", "120"] },
  unit: { tab: "Smallest unit on the scale", labels: ["Measurement", "Smallest unit on the scale"], start: ["14.3", "0.1"] },
  pm: { tab: "Measurement ± error", labels: ["Measurement", "Absolute error (±)"], start: ["250", "5"] },
};

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/,/g, "");
  if (!s) return null;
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
const isExact = (x, dp) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
const eq = (x, dp = 2) => (isExact(x, dp) ? `= ${fmt(x, dp)}` : `\\approx ${fixed(x, dp)}`);
const eqPlain = (x, dp = 2) => (isExact(x, dp) ? `= ${fmt(x, dp)}` : `≈ ${fixed(x, dp)}`);

export function solve(mode, raws, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you know." };
  const nums = raws.map(parseNum);
  if (nums.length < 2 || nums.some((v) => v === null)) return { error: "Fill in both numbers." };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 14.3 or 250 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "This calculator needs numbers greater than 0." };
  if (nums.some((v) => v > 1e12)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const uP = unit ? ` ${unit}` : "";
  const steps = [];

  if (mode === "ma") {
    const [m, a] = nums;
    const diff = m - a;
    const err = Math.abs(diff);
    const rel = err / a;
    const pct = rel * 100;
    if (err === 0) {
      return { answer: "Percentage error = 0%", steps: ["The measured value equals the actual value, so there is no error."], err: 0, rel: 0, pct: 0 };
    }
    steps.push(`Absolute error = |measured − actual|: $|${fmt(m, 6)} - ${fmt(a, 6)}| = ${fmt(err, 6)}${u}$`);
    steps.push(`Relative error = absolute error ÷ actual value: $\\dfrac{${fmt(err, 6)}}{${fmt(a, 6)}} ${eq(rel, 4)}$`);
    steps.push(`Percentage error = relative error × 100%: $\\dfrac{${fmt(err, 6)}}{${fmt(a, 6)}} \\times 100\\% ${eq(pct, 2)}\\%$`);
    steps.push(diff > 0 ? "The measurement is too big, so it is an overestimate." : "The measurement is too small, so it is an underestimate.");
    if (pct >= 100) steps.push("Heads up: an error of 100% or more means the measurement is at least double (or nowhere near) the actual value. Check you haven't swapped the two numbers or mixed units.");
    return { answer: `Percentage error ${eqPlain(pct, 2)}%`, steps, err, rel, pct, over: diff > 0 };
  }

  let x;
  let e;
  if (mode === "unit") {
    let s;
    [x, s] = nums;
    if (s > x) return { error: `The smallest unit (${fmt(s, 6)}) can't be bigger than the measurement (${fmt(x, 6)}). Check the numbers.` };
    e = s / 2;
    steps.push(`Absolute error = half the smallest unit on the scale: $\\dfrac{${fmt(s, 6)}}{2} = ${fmt(e, 6)}${u}$`);
  } else {
    [x, e] = nums;
    if (e >= x) return { error: `An absolute error of ${fmt(e, 6)} is as big as the measurement itself. Check the numbers.` };
  }
  const lo = x - e;
  const hi = x + e;
  const rel = e / x;
  const pct = rel * 100;
  steps.push(`Limits of accuracy: from $${fmt(x, 6)} - ${fmt(e, 6)} = ${fmt(lo, 6)}$ up to $${fmt(x, 6)} + ${fmt(e, 6)} = ${fmt(hi, 6)}${u}$`);
  steps.push(`Relative error = absolute error ÷ measurement: $\\dfrac{${fmt(e, 6)}}{${fmt(x, 6)}} ${eq(rel, 4)}$`);
  steps.push(`Percentage error = relative error × 100%: $\\dfrac{${fmt(e, 6)}}{${fmt(x, 6)}} \\times 100\\% ${eq(pct, 2)}\\%$`);
  return {
    answer: `${fmt(x, 6)} ± ${fmt(e, 6)}${uP}: percentage error ${eqPlain(pct, 2)}%`,
    steps,
    err: e,
    lo,
    hi,
    rel,
    pct,
  };
}
