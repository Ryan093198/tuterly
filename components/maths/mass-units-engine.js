// Mass unit converter engine for MassUnitsCalc.jsx. Converts between
// mg, g, kg and t one step at a time along the ladder
// mg -(x1000)- g -(x1000)- kg -(x1000)- t. Every step is a factor of 1000,
// so the arithmetic is done by moving the decimal point 3 places on the digit
// string: exact, with no floating-point rounding (0.3 kg stays 300 g). It
// also splits a decimal answer into two units (2.35 kg = 2 kg 350 g).
// Plain arithmetic, no AI, and free of imports so it can be tested alone.

export const UNITS = ["mg", "g", "kg", "t"];
export const UNIT_NAMES = { mg: "milligrams", g: "grams", kg: "kilograms", t: "tonnes" };

// Size of each unit as a power of 10 milligrams.
const EXP = { mg: 0, g: 3, kg: 6, t: 9 };

export const START = { value: "2350", from: "g", to: "kg" };

// Accepts "2.35", "0.045", ".5", "1250", "12 500", "12,500". Returns a clean
// digit string or { error }.
export function parseMass(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,]/g, "");
  if (!s) return { error: "Type a mass to convert." };
  if (s.startsWith("-")) return { error: "A mass can't be negative. Type a positive number." };
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return { error: "Type a number like 2.35, 1250 or 0.4." };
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

const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Split a decimal answer into the unit and the next smaller one:
// "2.35" kg -> "2 kg 350 g". Returns null when there is nothing to split.
export function split(str, unit) {
  const i = UNITS.indexOf(unit);
  if (i <= 0 || !String(str).includes(".")) return null;
  const [whole, frac] = String(str).split(".");
  const smaller = UNITS[i - 1];
  const rest = shift("0." + frac, 3);
  if (whole === "0") return null;
  return `${fmt(whole)} ${unit} ${fmt(rest)} ${smaller}`;
}

export function convert(v) {
  const value = parseMass(v.value);
  if (value.error) return value;
  const { from, to } = v;
  if (!(from in EXP) || !(to in EXP)) return { error: "Choose the units to convert between." };
  const clean = shift(value, 0);
  if (from === to) {
    return {
      answer: `${fmt(clean)} ${from} = ${fmt(clean)} ${to}`,
      result: clean,
      steps: ["Both units are the same, so the mass stays the same."],
      extra: [],
    };
  }

  const i = UNITS.indexOf(from);
  const j = UNITS.indexOf(to);
  const down = j < i; // to a smaller unit: more of them, so multiply
  const steps = [
    down
      ? `${cap(UNIT_NAMES[to])} are lighter than ${UNIT_NAMES[from]}, so it takes more of them: multiply.`
      : `${cap(UNIT_NAMES[to])} are heavier than ${UNIT_NAMES[from]}, so it takes fewer of them: divide.`,
  ];
  let cur = clean;
  const dir = down ? -1 : 1;
  for (let k = i; k !== j; k += dir) {
    const a = UNITS[k];
    const b = UNITS[k + dir];
    const next = shift(cur, down ? 3 : -3);
    steps.push(`${a} to ${b}: ${fmt(cur)} ${down ? "×" : "÷"} 1000 = ${fmt(next)} ${b}`);
    cur = next;
  }
  const hops = Math.abs(j - i);
  const places = Math.abs(EXP[from] - EXP[to]);
  const total = fmt("1" + "0".repeat(places));
  const extra = [];
  extra.push(
    hops > 1
      ? `That is ${hops} steps of 1000, so ${down ? "×" : "÷"} ${total} altogether: the decimal point moves ${places} places to the ${down ? "right" : "left"}.`
      : `${down ? "Multiplying" : "Dividing"} by 1000 moves the decimal point 3 places to the ${down ? "right" : "left"}.`
  );
  const parts = split(cur, to);
  if (parts) extra.push(`In two units, that is ${parts}.`);
  return { answer: `${fmt(clean)} ${from} = ${fmt(cur)} ${to}`, result: cur, steps, extra };
}
