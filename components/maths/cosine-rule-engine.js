// Cosine rule engine for CosineRuleCalc.jsx. Three jobs: the third side from
// two sides and the angle between them (SAS), one angle from all three sides
// (SSS), and all three angles from all three sides. Sides are rounded to 2
// decimal places and angles to 1 decimal place, using full accuracy in
// between. Plain arithmetic, no AI. Kept free of imports so the logic can be
// tested on its own.

export const MODES = {
  side: {
    tab: "Find a side",
    labels: ["Side a", "Side b", "Angle C between them (°)"],
    start: ["7", "10", "60"],
  },
  angle: {
    tab: "Find an angle",
    labels: ["Side a", "Side b", "Side c (opposite the angle)"],
    start: ["6", "8", "11"],
  },
  all: {
    tab: "All three angles",
    labels: ["Side a", "Side b", "Side c"],
    start: ["5", "7", "9"],
  },
};

const RAD = Math.PI / 180;

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/,/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

// Up to dp decimal places, trailing zeros removed.
// Rounds halves away from zero, so -0.21875 becomes -0.2188 like a calculator.
const roundTo = (n, dp) => (Math.sign(n) * Math.round(Math.abs(n) * 10 ** dp)) / 10 ** dp;

export function fmt(n, dp = 4) {
  const r = roundTo(n, dp);
  return String(Object.is(r, -0) ? 0 : r);
}
export function fixed(n, dp) {
  const r = roundTo(n, dp);
  return (Object.is(r, -0) ? 0 : r).toFixed(dp);
}
const isExact = (x, dp) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
const eq = (x, dp) => (isExact(x, dp) ? `= ${fmt(x, dp)}` : `\\approx ${fixed(x, dp)}`);
// A cosine: exact if it ends within 5 decimal places, otherwise 4 places.
const cosShow = (x) => (isExact(x, 5) ? fmt(x, 5) : fixed(x, 4));
const cosEq = (x) => (isExact(x, 5) ? `= ${fmt(x, 5)}` : `\\approx ${fixed(x, 4)}`);
const eqPlain = (x, dp) => (isExact(x, dp) ? `= ${fmt(x, dp)}` : `≈ ${fixed(x, dp)}`);

// Angle opposite side z, from the other two sides x and y.
function angleFrom(x, y, z) {
  let c = (x * x + y * y - z * z) / (2 * x * y);
  c = Math.min(1, Math.max(-1, c));
  return { cos: c, deg: Math.acos(c) / RAD };
}

function readNums(raw, n) {
  const vals = [];
  for (let i = 0; i < n; i++) {
    const v = parseNum(raw?.[i]);
    if (v === null) return { error: "Fill in all three boxes." };
    if (Number.isNaN(v)) return { error: "Enter numbers only, like 7 or 8.5 (put the units in the units box)." };
    if (v <= 0) return { error: "Sides and angles have to be greater than 0." };
    if (v > 1e9) return { error: "That number is too big for this calculator." };
    vals.push(v);
  }
  return { vals };
}

export function solve(mode, raw, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to find." };
  const read = readNums(raw, 3);
  if (read.error) return read;
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const uP = unit ? ` ${unit}` : "";
  const steps = [];

  if (mode === "side") {
    const [a, b, C] = read.vals;
    if (C >= 180) return { error: "The angle in a triangle has to be less than 180°." };
    const cosC = Math.cos(C * RAD);
    const sq = a * a + b * b;
    const twoAB = 2 * a * b;
    const c2 = sq - twoAB * cosC;
    const c = Math.sqrt(c2);
    steps.push("Two sides and the angle between them (SAS), so use $c^2 = a^2 + b^2 - 2ab\\cos C$");
    steps.push(`Substitute: $c^2 = ${fmt(a)}^2 + ${fmt(b)}^2 - 2 \\times ${fmt(a)} \\times ${fmt(b)} \\times \\cos ${fmt(C)}^\\circ$`);
    steps.push(`Work out each part: $${fmt(a)}^2 + ${fmt(b)}^2 = ${fmt(sq)}$, $2 \\times ${fmt(a)} \\times ${fmt(b)} = ${fmt(twoAB)}$ and $\\cos ${fmt(C)}^\\circ ${cosEq(cosC)}$`);
    if (cosC < -1e-12) {
      steps.push(`The angle is obtuse, so its cosine is negative and subtracting it adds to $${fmt(sq)}$: $c^2 = ${fmt(sq)} - ${fmt(twoAB)} \\times (${cosShow(cosC)}) ${eq(c2, 4)}$`);
    } else {
      steps.push(`$c^2 = ${fmt(sq)} - ${fmt(twoAB)} \\times ${cosShow(cosC)} ${eq(c2, 4)}$ (using the full value of the cosine)`);
    }
    steps.push(`Take the square root: $c = \\sqrt{${isExact(c2, 4) ? fmt(c2, 4) : fixed(c2, 4)}} ${eq(c, 2)}${u}$`);
    if (Math.abs(C - 90) < 1e-9) steps.push("With a $90^\\circ$ angle, $\\cos 90^\\circ = 0$ and the cosine rule becomes Pythagoras’ theorem.");
    return { answer: `c ${eqPlain(c, 2)}${uP}`, steps, c };
  }

  const [a, b, c] = read.vals;
  const sides = [a, b, c].sort((x, y) => x - y);
  if (sides[0] + sides[1] <= sides[2] + 1e-12) {
    return { error: `These sides can’t make a triangle: the two shorter sides (${fmt(sides[0])} and ${fmt(sides[1])}) must add to more than the longest side (${fmt(sides[2])}).` };
  }

  if (mode === "angle") {
    const { cos, deg } = angleFrom(a, b, c);
    const top = a * a + b * b - c * c;
    steps.push("Three sides (SSS), so rearrange the cosine rule: $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$, where $c$ is the side opposite angle $C$");
    steps.push(`Substitute: $\\cos C = \\dfrac{${fmt(a)}^2 + ${fmt(b)}^2 - ${fmt(c)}^2}{2 \\times ${fmt(a)} \\times ${fmt(b)}} = \\dfrac{${fmt(top)}}{${fmt(2 * a * b)}} ${cosEq(cos)}$`);
    if (cos < -1e-12) steps.push("The cosine is negative, so angle $C$ is obtuse (between $90^\\circ$ and $180^\\circ$).");
    else if (Math.abs(cos) <= 1e-12) steps.push("The cosine is $0$, so angle $C$ is a right angle.");
    steps.push(`Use inverse cosine (shift cos on the calculator, in degree mode): $C = \\cos^{-1}(${cosShow(cos)}) ${eq(deg, 1)}^\\circ$`);
    return { answer: `C ${eqPlain(deg, 1)}°`, steps, C: deg };
  }

  // all three angles
  const A = angleFrom(b, c, a);
  const B = angleFrom(a, c, b);
  const C = angleFrom(a, b, c);
  steps.push("Use $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$ and the matching versions for $B$ and $C$. Each angle sits opposite the side with the same letter.");
  steps.push(`$\\cos A = \\dfrac{${fmt(b)}^2 + ${fmt(c)}^2 - ${fmt(a)}^2}{2 \\times ${fmt(b)} \\times ${fmt(c)}} ${cosEq(A.cos)}$, so $A ${eq(A.deg, 1)}^\\circ$`);
  steps.push(`$\\cos B = \\dfrac{${fmt(a)}^2 + ${fmt(c)}^2 - ${fmt(b)}^2}{2 \\times ${fmt(a)} \\times ${fmt(c)}} ${cosEq(B.cos)}$, so $B ${eq(B.deg, 1)}^\\circ$`);
  steps.push(`$\\cos C = \\dfrac{${fmt(a)}^2 + ${fmt(b)}^2 - ${fmt(c)}^2}{2 \\times ${fmt(a)} \\times ${fmt(b)}} ${cosEq(C.cos)}$, so $C ${eq(C.deg, 1)}^\\circ$`);
  const sum = Number(fixed(A.deg, 1)) + Number(fixed(B.deg, 1)) + Number(fixed(C.deg, 1));
  steps.push(`Check: $${fixed(A.deg, 1)} + ${fixed(B.deg, 1)} + ${fixed(C.deg, 1)} = ${fmt(sum, 1)}^\\circ$${Math.abs(sum - 180) < 1e-9 ? "" : " (the small difference from $180^\\circ$ is rounding)"}. The largest angle is always opposite the longest side.`);
  return { answer: `A ${eqPlain(A.deg, 1)}°, B ${eqPlain(B.deg, 1)}°, C ${eqPlain(C.deg, 1)}°`, steps, A: A.deg, B: B.deg, C: C.deg };
}
