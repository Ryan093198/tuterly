// Area of a rhombus or kite engine for RhombusKiteCalc.jsx. Three jobs: the
// area from the two diagonals (A = ½ × d1 × d2), a missing diagonal from the
// area and the other diagonal, and a rhombus worked out fully from its
// diagonals (area, side length by Pythagoras on the half-diagonals,
// perimeter and perpendicular height). Plain arithmetic, no AI. Kept free of
// imports so the logic can be tested on its own.

export const MODES = {
  area: { tab: "Area from diagonals", labels: ["Diagonal 1 (d₁)", "Diagonal 2 (d₂)"], start: ["14", "9"] },
  diagonal: { tab: "Find a diagonal", labels: ["Area (A)", "Known diagonal (d₁)"], start: ["60", "8"] },
  rhombus: { tab: "Rhombus: side and height", labels: ["Diagonal 1 (d₁)", "Diagonal 2 (d₂)"], start: ["12", "16"] },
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
function group(s) {
  const [i, d] = s.split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return d ? `${g}.${d}` : g;
}
const num = (x) => group(fmt(x, 4));
const tnum = (x) => group(fmt(x, 4)).replace(/,/g, "{,}");
const val = (x) => (isExact(x, 4) ? `= ${tnum(x)}` : `\\approx ${group(fixed(x, 2)).replace(/,/g, "{,}")}`);
const valPlain = (x) => (isExact(x, 4) ? `= ${num(x)}` : `≈ ${group(fixed(x, 2))}`);
const short = (x) => (isExact(x, 4) ? tnum(x) : fixed(x, 4));

export function solve(mode, raws, unitRaw = "") {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to find." };
  const nums = m.labels.map((_, i) => parseNum(raws[i]));
  if (nums.some((v) => v === null)) return { error: `Fill in both numbers.` };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 8 or 12.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths and areas have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const uP = unit ? ` ${unit}` : "";
  const u2P = unit ? ` ${unit}²` : "";
  const steps = [];

  if (mode === "area") {
    const [p, q] = nums;
    const A = (p * q) / 2;
    steps.push("Use $A = \\dfrac{1}{2} d_1 d_2$. It works for any rhombus, kite or square, because the diagonals cross at right angles");
    steps.push(`Multiply the diagonals: $${tnum(p)} \\times ${tnum(q)} = ${tnum(p * q)}$`);
    steps.push(`Halve it: $A = \\dfrac{${tnum(p * q)}}{2} ${val(A)}${u2}$`);
    steps.push(`Check: the rectangle around the shape would be $${tnum(p * q)}$, and the shape fills exactly half of it.`);
    if (!isExact(A, 4)) steps.push("The area is rounded to 2 decimal places.");
    return { answer: `A ${valPlain(A)}${u2P}`, steps, A };
  }

  if (mode === "diagonal") {
    const [A, p] = nums;
    const q = (2 * A) / p;
    steps.push("Start from $A = \\dfrac{1}{2} d_1 d_2$. Double both sides, then divide by the diagonal you know: $d_2 = \\dfrac{2A}{d_1}$");
    steps.push(`Double the area: $2 \\times ${tnum(A)} = ${tnum(2 * A)}$`);
    steps.push(`Divide by the known diagonal: $d_2 = \\dfrac{${tnum(2 * A)}}{${tnum(p)}} ${val(q)}${u}$`);
    const qr = isExact(q, 4) ? q : Number(fixed(q, 2));
    const back = (p * qr) / 2;
    steps.push(`Check: $\\dfrac{1}{2} \\times ${tnum(p)} \\times ${tnum(qr)} ${isExact(q, 4) ? "=" : "\\approx"} ${tnum(back)}$${isExact(q, 4) ? " ✓" : ", close to the area (the difference is rounding)."}`);
    return { answer: `d₂ ${valPlain(q)}${uP}`, steps, d2: q };
  }

  // Rhombus from its diagonals: the diagonals bisect each other at right
  // angles, so each side is the hypotenuse of a triangle with legs d1/2, d2/2.
  const [p, q] = nums;
  const A = (p * q) / 2;
  const a = p / 2;
  const b = q / 2;
  const s = Math.sqrt(a * a + b * b);
  const P = 4 * s;
  const h = A / s;
  steps.push(`Area: $A = \\dfrac{1}{2} \\times ${tnum(p)} \\times ${tnum(q)} ${val(A)}${u2}$`);
  steps.push(`The diagonals of a rhombus cut each other in half at right angles, so the halves are $${tnum(a)}$ and $${tnum(b)}$`);
  steps.push(`Each side is the hypotenuse of a right-angled triangle with those legs: $s = \\sqrt{${tnum(a)}^2 + ${tnum(b)}^2} = \\sqrt{${tnum(a * a)} + ${tnum(b * b)}} = \\sqrt{${tnum(a * a + b * b)}} ${val(s)}${u}$`);
  steps.push(`Perimeter: $P = 4 \\times ${short(s)} ${val(P)}${u}$`);
  steps.push(`A rhombus is also a parallelogram, so $A = sh$. The perpendicular height is $h = \\dfrac{A}{s} = \\dfrac{${tnum(A)}}{${short(s)}} ${val(h)}${u}$`);
  if (!isExact(s, 4) || !isExact(h, 4)) steps.push("Some values are rounded to 2 decimal places. Keep the unrounded side length in your calculator for the later steps.");
  return {
    answer: `A ${valPlain(A)}${u2P}, side ${valPlain(s).replace(/^= /, "")}${uP}, height ${valPlain(h).replace(/^= /, "")}${uP}`,
    steps,
    A,
    s,
    P,
    h,
  };
}
