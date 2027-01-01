// Time unit converter engine for TimeUnitsCalc.jsx. Converts between
// seconds, minutes, hours, days and weeks one step at a time along the ladder
// s -(x60)- min -(x60)- h -(x24)- day -(x7)- week. Unlike metric units the
// steps are not powers of 10, so answers such as 50 min = 0.8333... h don't
// terminate. The arithmetic is done with exact fractions (BigInt), and a
// decimal is shown exactly when it terminates and rounded to 4 decimal
// places (marked ≈) when it doesn't. It also writes the answer in mixed
// units (2.75 h = 2 h 45 min). Plain arithmetic, no AI, no imports.

export const UNITS = ["s", "min", "h", "day", "week"];
export const UNIT_NAMES = { s: "seconds", min: "minutes", h: "hours", day: "days", week: "weeks" };
const SINGULAR = { s: "second", min: "minute", h: "hour", day: "day", week: "week" };

// Length of each unit in seconds, and the factor up to the next unit.
const SEC = { s: 1n, min: 60n, h: 3600n, day: 86400n, week: 604800n };
const STEP = [60n, 60n, 24n, 7n]; // s->min, min->h, h->day, day->week

export const START = { value: "165", from: "min", to: "h" };

const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};
const frac = (n, d = 1n) => {
  const g = gcd(n, d) || 1n;
  return { n: n / g, d: d / g };
};

// Accepts "165", "2.75", ".5", "10 000", "10,000". Returns an exact fraction
// or { error }.
export function parseTime(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,]/g, "");
  if (!s) return { error: "Type an amount of time to convert." };
  if (s.startsWith("-")) return { error: "An amount of time can't be negative here. Type a positive number." };
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return { error: "Type a number like 165, 2.75 or 0.5. For 1 h 45 min, type 105 minutes or 1.75 hours." };
  if (s.replace(".", "").length > 15) return { error: "That number is too long. Try one with at most 15 digits." };
  const [int, dec = ""] = s.split(".");
  return frac(BigInt((int || "0") + dec), 10n ** BigInt(dec.length));
}

// Australian style: spaces between groups of three digits when the whole
// number part has 5 or more digits (10 080, but 3600).
export function group(str) {
  const [a, b] = String(str).split(".");
  const int = a.length >= 5 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : a;
  return b ? `${int}.${b}` : int;
}

// True when the fraction has a terminating decimal (denominator 2^a 5^b).
function terminates(f) {
  let d = f.d;
  while (d % 2n === 0n) d /= 2n;
  while (d % 5n === 0n) d /= 5n;
  return d === 1n;
}

// Decimal string of a fraction: exact if it terminates, else rounded to
// `dp` places. Returns { text, approx }.
export function decimal(f, dp = 4) {
  if (terminates(f)) {
    let k = 0;
    let p = 1n;
    while ((f.n * p) % f.d !== 0n) {
      p *= 10n;
      k++;
    }
    return { text: group(placeDot((f.n * p) / f.d, k)), approx: false };
  }
  const scale = 10n ** BigInt(dp);
  const q = (f.n * scale * 2n + f.d) / (2n * f.d); // round half up
  return { text: group(trimZeros(placeDot(q, dp))), approx: true };
}

function placeDot(big, k) {
  let s = big.toString();
  if (k === 0) return s;
  s = s.padStart(k + 1, "0");
  return trimZeros(`${s.slice(0, -k)}.${s.slice(-k)}`);
}
function trimZeros(s) {
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
}

// A value used inside a calculation: "166.6667…" when it was rounded.
const operand = (f) => {
  const d = decimal(f);
  return d.text + (d.approx ? "…" : "");
};
// "= 2.75" or "≈ 3.9167", for the right-hand side of a step.
const equals = (f) => {
  const d = decimal(f);
  return `${d.approx ? "≈" : "="} ${d.text}`;
};
const label = (u, count) => (u === "day" || u === "week" ? (count === 1n ? SINGULAR[u] : UNIT_NAMES[u]) : u);
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Write a number of seconds (a fraction) in mixed units, starting at `top`:
// 9900 s from "h" -> "2 h 45 min". Leftover part-seconds are rounded to 2 dp.
export function mixed(totalSec, top) {
  const i = UNITS.indexOf(top);
  const parts = [];
  let rest = totalSec; // fraction of seconds
  for (let k = i; k >= 1; k--) {
    const size = SEC[UNITS[k]];
    const whole = rest.n / (rest.d * size);
    if (whole > 0n) parts.push(`${group(whole.toString())} ${label(UNITS[k], whole)}`);
    rest = frac(rest.n - whole * size * rest.d, rest.d);
  }
  if (rest.n > 0n) {
    const d = decimal(rest, 2);
    parts.push(`${d.approx ? "about " : ""}${d.text} s`);
  }
  return parts.join(" ");
}

export function convert(v) {
  const value = parseTime(v.value);
  if (value.error) return value;
  const { from, to } = v;
  if (!(from in SEC) || !(to in SEC)) return { error: "Choose the units to convert between." };
  const start = decimal(value).text;
  const unitText = (u, f) => (u === "day" || u === "week" ? (f.n === f.d ? SINGULAR[u] : UNIT_NAMES[u]) : u);

  if (from === to) {
    return {
      answer: `${start} ${unitText(from, value)} = ${start} ${unitText(to, value)}`,
      result: value,
      steps: ["Both units are the same, so the amount of time stays the same."],
      extra: [],
    };
  }

  const i = UNITS.indexOf(from);
  const j = UNITS.indexOf(to);
  const down = j < i; // to a shorter unit: more of them, so multiply
  const steps = [
    down
      ? `${cap(UNIT_NAMES[to])} are shorter than ${UNIT_NAMES[from]}, so it takes more of them: multiply.`
      : `${cap(UNIT_NAMES[to])} are longer than ${UNIT_NAMES[from]}, so it takes fewer of them: divide.`,
  ];
  let cur = value;
  const dir = down ? -1 : 1;
  const factors = [];
  for (let k = i; k !== j; k += dir) {
    const a = UNITS[k];
    const b = UNITS[k + dir];
    const F = STEP[Math.min(k, k + dir)];
    factors.push(F);
    const next = down ? frac(cur.n * F, cur.d) : frac(cur.n, cur.d * F);
    steps.push(`${a} to ${b}: ${operand(cur)} ${down ? "×" : "÷"} ${F} ${equals(next)} ${unitText(b, next)}`);
    cur = next;
  }

  const extra = [];
  if (factors.length > 1) {
    const total = factors.reduce((p, q) => p * q, 1n);
    extra.push(
      `That is ${factors.map((f) => `${down ? "×" : "÷"} ${f}`).join(" then ")}, which is ${down ? "×" : "÷"} ${group(total.toString())} in one go.`
    );
  }
  const res = decimal(cur);
  if (res.approx) extra.push("This decimal goes on forever, so it is rounded to 4 decimal places. The mixed units below are exact.");
  if (cur.n % cur.d !== 0n && to !== "s") {
    const totalSec = frac(value.n * SEC[from], value.d);
    extra.push(`In mixed units, that is ${mixed(totalSec, to)}.`);
  }
  return {
    answer: `${start} ${unitText(from, value)} ${equals(cur)} ${unitText(to, cur)}`,
    result: cur,
    steps,
    extra,
  };
}
