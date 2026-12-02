// Standard deviation engine for StdDevTableCalc.jsx. Two jobs: a list of
// values, or a frequency table (value and how many times it occurs). Both
// return the deviation table a student would write by hand, plus the
// population (σ, divide by n) and sample (s, divide by n − 1) values.
// Plain arithmetic, no AI. Kept free of imports so it can be tested alone.

export const MODES = {
  list: { tab: "List of values", start: { list: "6, 8, 10, 11, 15" } },
  freq: { tab: "Frequency table", start: { xs: "0, 1, 2, 3, 4", fs: "2, 4, 8, 4, 2" } },
};

const MAX_ROWS = 60;

export function parseList(raw) {
  const parts = String(raw ?? "").split(/[\s,;]+/).filter(Boolean);
  const nums = parts.map(Number);
  return nums.some((n) => !Number.isFinite(n)) ? null : nums;
}

// Up to dp decimal places, trailing zeros removed.
export function fmt(n, dp = 4) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return String(Object.is(r, -0) ? 0 : r);
}
export function fixed(n, dp) {
  return (Math.round(n * 10 ** dp) / 10 ** dp).toFixed(dp);
}
const isExact = (x, dp = 4) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
// "= 2" when exact to 4 dp, otherwise "≈ 3.03".
const eq = (x) => (isExact(x) ? `= ${fmt(x)}` : `\\approx ${fixed(x, 2)}`);

export function solve(mode, input) {
  let xs, fs;
  if (mode === "freq") {
    xs = parseList(input?.xs);
    fs = parseList(input?.fs);
    if (!xs || !fs) return { error: "Enter numbers only, separated by commas or spaces." };
    if (!xs.length) return { error: "Enter the values in the first box." };
    if (xs.length !== fs.length) return { error: `You have ${xs.length} value${xs.length === 1 ? "" : "s"} but ${fs.length} frequenc${fs.length === 1 ? "y" : "ies"}. Each value needs one frequency.` };
    if (fs.some((f) => f < 0 || !Number.isInteger(f))) return { error: "Frequencies must be whole numbers, 0 or more." };
    if (new Set(xs).size !== xs.length) return { error: "Each value should appear once in the table. Add the frequencies of repeated values together." };
  } else {
    xs = parseList(input?.list);
    if (!xs) return { error: "Enter numbers only, separated by commas or spaces." };
    fs = xs.map(() => 1);
  }
  if (xs.length > MAX_ROWS) return { error: `Enter up to ${MAX_ROWS} ${mode === "freq" ? "rows" : "values"}.` };
  const n = fs.reduce((a, b) => a + b, 0);
  if (n < 2) return { error: "You need at least two data values." };

  const sumFx = xs.reduce((a, x, i) => a + fs[i] * x, 0);
  const mean = sumFx / n;
  const rows = xs.map((x, i) => {
    const d = x - mean;
    return { x, f: fs[i], fx: fs[i] * x, d, d2: d * d, fd2: fs[i] * d * d };
  });
  const ss = rows.reduce((a, r) => a + r.fd2, 0);
  const popVar = ss / n;
  const sampVar = ss / (n - 1);
  const pop = Math.sqrt(popVar);
  const samp = Math.sqrt(sampVar);
  const isFreq = mode === "freq";

  const steps = [
    isFreq
      ? `Count the data values by adding the frequencies: $n = ${fmt(n)}$`
      : `Count the values: $n = ${n}$`,
    isFreq
      ? `Find the mean using the $f \\times x$ column: $\\bar{x} = \\dfrac{\\sum fx}{n} = \\dfrac{${fmt(sumFx)}}{${fmt(n)}} ${eq(mean)}$`
      : `Find the mean: $\\bar{x} = \\dfrac{${fmt(sumFx)}}{${n}} ${eq(mean)}$`,
    isFreq
      ? `For each row, subtract the mean, square it, then multiply by the frequency (see the table).`
      : `Subtract the mean from each value and square the result (see the table).`,
    `Add the last column: $\\sum ${isFreq ? "f" : ""}(x - \\bar{x})^2 ${eq(ss)}$`,
    `Population: divide by $n$, then square root. $\\sigma = \\sqrt{\\dfrac{${fmt(ss)}}{${fmt(n)}}} = \\sqrt{${fmt(popVar)}} ${eq(pop)}$`,
    `Sample: divide by $n - 1$, then square root. $s = \\sqrt{\\dfrac{${fmt(ss)}}{${fmt(n - 1)}}} = \\sqrt{${fmt(sampVar)}} ${eq(samp)}$`,
  ];
  if (!isExact(mean)) steps.splice(2, 0, `The mean isn't a neat number, so the table uses the full value. Round only at the end.`);

  const head = isFreq
    ? ["$x$", "$f$", "$fx$", "$x - \\bar{x}$", "$(x - \\bar{x})^2$", "$f(x - \\bar{x})^2$"]
    : ["$x$", "$x - \\bar{x}$", "$(x - \\bar{x})^2$"];
  const body = rows.map((r) =>
    isFreq
      ? [fmt(r.x), fmt(r.f), fmt(r.fx), fmt(r.d), fmt(r.d2), fmt(r.fd2)]
      : [fmt(r.x), fmt(r.d), fmt(r.d2)],
  );
  const total = isFreq ? ["Total", fmt(n), fmt(sumFx), "", "", fmt(ss)] : ["Total", fmt(0), fmt(ss)];

  return {
    answer: `Mean ${isExact(mean, 2) ? fmt(mean, 2) : `≈ ${fixed(mean, 2)}`} · σ ${isExact(pop) ? "=" : "≈"} ${isExact(pop) ? fmt(pop) : fixed(pop, 2)} (population) · s ${isExact(samp) ? "=" : "≈"} ${isExact(samp) ? fmt(samp) : fixed(samp, 2)} (sample)`,
    mean,
    pop,
    samp,
    ss,
    n,
    table: { head, body, total },
    steps,
  };
}
