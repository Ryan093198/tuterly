// Volume and capacity unit converter engine for VolumeUnitsCalc.jsx.
// Converts between mm³, cm³, m³ (volume) and mL, L, kL (capacity) along
// the shortest chain of these links:
//   mm³ -(x1000)- cm³ -(x1 000 000)- m³
//   mL  -(x1000)- L   -(x1000)-      kL
//   cm³ = mL and m³ = kL (the bridges between volume and capacity)
// Every factor is a power of 10, so the arithmetic is done by moving the
// decimal point on the digit string: exact, with no floating-point rounding.
// Plain arithmetic, no AI, and free of imports so it can be tested alone.

export const UNITS = ["mm³", "cm³", "m³", "mL", "L", "kL"];
export const UNIT_NAMES = {
  "mm³": "cubic millimetres",
  "cm³": "cubic centimetres",
  "m³": "cubic metres",
  mL: "millilitres",
  L: "litres",
  kL: "kilolitres",
};

// Size of each unit as a power of 10 cubic millimetres.
export const EXP = { "mm³": 0, "cm³": 3, mL: 3, L: 6, "m³": 9, kL: 9 };

// Pairs of units that are one step apart (the factor comes from EXP).
const LINKS = [
  ["mm³", "cm³"],
  ["cm³", "m³"],
  ["mL", "L"],
  ["L", "kL"],
  ["cm³", "mL"],
  ["m³", "kL"],
];

export const START = { value: "2.5", from: "m³", to: "L" };

// Accepts "2.35", "0.045", ".5", "1250", "12 500", "12,500". Returns a
// clean digit string or { error }.
export function parseVolume(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,]/g, "");
  if (!s) return { error: "Type a volume or capacity to convert." };
  if (s.startsWith("-")) return { error: "A volume can't be negative. Type a positive number." };
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return { error: "Type a number like 2.5, 750 or 0.04." };
  if (s.replace(".", "").length > 15) return { error: "That number is too long. Try one with at most 15 digits." };
  return s;
}

// Move the decimal point of a non-negative decimal string n places right
// (n > 0) or left (n < 0). Returns a normalised string.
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
  const a = digits.slice(0, point).replace(/^0+/, "") || "0";
  const b = digits.slice(point).replace(/0+$/, "");
  return b ? `${a}.${b}` : a;
}

// Australian style: spaces between groups of three digits when the whole
// number part has 5 or more digits (12 500, but 2750).
export function fmt(str) {
  const [a, b] = String(str).split(".");
  const int = a.length >= 5 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : a;
  return b ? `${int}.${b}` : int;
}

const pow10 = (n) => fmt("1" + "0".repeat(n));
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Shortest chain of units from `from` to `to` (breadth-first search).
export function path(from, to) {
  const prev = { [from]: null };
  const queue = [from];
  while (queue.length) {
    const u = queue.shift();
    if (u === to) break;
    for (const [a, b] of LINKS) {
      const v = a === u ? b : b === u ? a : null;
      if (v && !(v in prev)) {
        prev[v] = u;
        queue.push(v);
      }
    }
  }
  const out = [];
  for (let u = to; u != null; u = prev[u]) out.unshift(u);
  return out;
}

export function convert(v) {
  const value = parseVolume(v.value);
  if (value.error) return value;
  const { from, to } = v;
  if (!(from in EXP) || !(to in EXP)) return { error: "Choose the units to convert between." };
  const clean = shift(value, 0);
  if (from === to) {
    return {
      answer: `${fmt(clean)} ${from} = ${fmt(clean)} ${to}`,
      result: clean,
      steps: ["Both units are the same, so the amount stays the same."],
      extra: [],
    };
  }

  const chain = path(from, to);
  const diff = EXP[from] - EXP[to];
  const steps = [];
  if (diff > 0) steps.push(`${cap(UNIT_NAMES[to])} are smaller than ${UNIT_NAMES[from]}, so it takes more of them: multiply.`);
  else if (diff < 0) steps.push(`${cap(UNIT_NAMES[to])} are bigger than ${UNIT_NAMES[from]}, so it takes fewer of them: divide.`);
  else steps.push(`${cap(UNIT_NAMES[from])} and ${UNIT_NAMES[to]} are the same size, so the number doesn't change.`);

  let cur = clean;
  for (let k = 0; k < chain.length - 1; k++) {
    const a = chain[k];
    const b = chain[k + 1];
    const d = EXP[a] - EXP[b];
    if (d === 0) {
      const why = a === "cm³" || a === "mL" ? "1 cm³ holds exactly 1 mL" : "1 m³ holds exactly 1 kL (1000 L)";
      steps.push(`${a} to ${b}: ${why}, so ${fmt(cur)} ${a} = ${fmt(cur)} ${b}`);
      continue;
    }
    const next = shift(cur, d);
    steps.push(`${a} to ${b}: ${fmt(cur)} ${d > 0 ? "×" : "÷"} ${pow10(Math.abs(d))} = ${fmt(next)} ${b}`);
    cur = next;
  }

  const extra = [];
  const places = Math.abs(diff);
  if (places > 0) {
    extra.push(
      `Altogether that is ${diff > 0 ? "×" : "÷"} ${pow10(places)}: the decimal point moves ${places} place${places === 1 ? "" : "s"} to the ${diff > 0 ? "right" : "left"}.`
    );
  }
  if ((from === "cm³" && to === "m³") || (from === "m³" && to === "cm³")) {
    extra.push("The factor is 1 000 000, not 100, because 1 m³ is 100 cm by 100 cm by 100 cm.");
  }
  return { answer: `${fmt(clean)} ${from} = ${fmt(cur)} ${to}`, result: cur, steps, extra };
}
