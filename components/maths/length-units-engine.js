// Length unit converter engine for LengthUnitsCalc.jsx. Converts between
// mm, cm, m and km one step at a time along the ladder
// mm -(x10)- cm -(x100)- m -(x1000)- km, so students see each hop and the
// total factor. Every factor is a power of 10, so the arithmetic is done by
// moving the decimal point on the digit string: exact, no floating-point
// rounding (0.1 m stays 10 cm, not 10.000000000000002). Plain arithmetic,
// no AI, and free of imports so the logic can be tested on its own.

export const UNITS = ["mm", "cm", "m", "km"];
export const UNIT_NAMES = { mm: "millimetres", cm: "centimetres", m: "metres", km: "kilometres" };

// Size of each unit as a power of 10 millimetres.
const EXP = { mm: 0, cm: 1, m: 3, km: 6 };

export const START = { value: "3.5", from: "km", to: "cm" };

// Accepts "3.5", "0.045", ".5", "2750", "12 500", "12,500". Returns a clean
// digit string or { error }.
export function parseLength(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,]/g, "");
  if (!s) return { error: "Type a length to convert." };
  if (s.startsWith("-")) return { error: "A length can't be negative. Type a positive number." };
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return { error: "Type a number like 3.5, 2750 or 0.08." };
  if (s.replace(".", "").length > 15) return { error: "That number is too long. Try one with at most 15 digits." };
  return s;
}

// Move the decimal point of a non-negative decimal string n places to the
// right (n > 0) or left (n < 0). Returns a normalised string: no leading
// zeros except a single 0 before the point, no trailing zeros after it.
export function shift(str, n) {
  let [int, frac = ""] = String(str).split(".");
  if (int === "") int = "0";
  let digits = int + frac;
  let point = int.length + n;
  if (point < 0) {
    digits = "0".repeat(-point) + digits;
    point = 0;
  }
  if (point > digits.length) digits = digits + "0".repeat(point - digits.length);
  let a = digits.slice(0, point).replace(/^0+/, "") || "0";
  let b = digits.slice(point).replace(/0+$/, "");
  return b ? `${a}.${b}` : a;
}

// Australian style: a space between groups of three digits when the whole
// number part has 5 or more digits (12 500, but 2750). Decimals stay as is.
export function fmt(str) {
  const [a, b] = String(str).split(".");
  const int = a.length >= 5 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : a;
  return b ? `${int}.${b}` : int;
}

const FACTOR = { "mm-cm": 10, "cm-m": 100, "m-km": 1000 };
const placeWord = (n) => `${n} place${n === 1 ? "" : "s"}`;

export function convert(v) {
  const value = parseLength(v.value);
  if (value.error) return value;
  const { from, to } = v;
  if (!(from in EXP) || !(to in EXP)) return { error: "Choose the units to convert between." };
  const clean = shift(value, 0);
  if (from === to) {
    return {
      answer: `${fmt(clean)} ${from} = ${fmt(clean)} ${to}`,
      result: clean,
      steps: [`The units are the same, so the length doesn't change.`],
      extra: [],
    };
  }

  const i = UNITS.indexOf(from);
  const j = UNITS.indexOf(to);
  const down = j < i; // to a smaller unit: more of them, so multiply
  const steps = [
    down
      ? `${UNIT_NAMES[to][0].toUpperCase() + UNIT_NAMES[to].slice(1)} are smaller than ${UNIT_NAMES[from]}, so you need more of them: multiply.`
      : `${UNIT_NAMES[to][0].toUpperCase() + UNIT_NAMES[to].slice(1)} are bigger than ${UNIT_NAMES[from]}, so you need fewer of them: divide.`,
  ];
  let cur = clean;
  let total = 1;
  const stepDir = down ? -1 : 1;
  for (let k = i; k !== j; k += stepDir) {
    const a = UNITS[k];
    const b = UNITS[k + stepDir];
    const key = down ? `${b}-${a}` : `${a}-${b}`;
    const f = FACTOR[key];
    const places = Math.log10(f);
    const next = shift(cur, down ? places : -places);
    steps.push(`${a} to ${b}: ${fmt(cur)} ${down ? "×" : "÷"} ${fmt(String(f))} = ${fmt(next)} ${b}`);
    cur = next;
    total *= f;
  }
  const places = Math.abs(EXP[from] - EXP[to]);
  const extra = [];
  if (Math.abs(j - i) > 1) {
    extra.push(`Altogether that is ${down ? "×" : "÷"} ${fmt(String(total))}, so the decimal point moves ${placeWord(places)} to the ${down ? "right" : "left"}.`);
  } else {
    extra.push(`${down ? "Multiplying" : "Dividing"} by ${fmt(String(total))} moves the decimal point ${placeWord(places)} to the ${down ? "right" : "left"}.`);
  }
  if (clean !== "0") extra.push(down ? `Check: the number got bigger because ${to} is the smaller unit.` : `Check: the number got smaller because ${to} is the bigger unit.`);
  return {
    answer: `${fmt(clean)} ${from} = ${fmt(cur)} ${to}`,
    result: cur,
    steps,
    extra,
  };
}
