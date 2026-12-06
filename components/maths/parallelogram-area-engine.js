// Area of a parallelogram engine for ParallelogramAreaCalc.jsx. Four jobs:
// the area from a base and its perpendicular height, the height from the
// area and base, the base from the area and height, and the area when only
// the slanted side and how far the top is shifted along (the overhang) are
// known (Pythagoras finds the height first). Every one is A = bh. Plain
// arithmetic, no AI. Kept free of imports so the logic can be tested on
// its own.

export const MODES = {
  area: { tab: "Area", labels: ["Base (b)", "Perpendicular height (h)"], start: ["9", "4"] },
  height: { tab: "Find the height", labels: ["Area (A)", "Base (b)"], start: ["42", "7"] },
  base: { tab: "Find the base", labels: ["Area (A)", "Perpendicular height (h)"], start: ["37.5", "2.5"] },
  slant: { tab: "Slanted side and overhang", labels: ["Base (b)", "Slanted side (s)", "Overhang (x)"], start: ["14", "10", "6"] },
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

export function solve(mode, raws, unitRaw = "") {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to find." };
  const nums = m.labels.map((_, i) => parseNum(raws[i]));
  if (nums.some((v) => v === null)) return { error: `Fill in all ${nums.length} numbers.` };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 5 or 7.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths and areas have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const uP = unit ? ` ${unit}` : "";
  const u2P = unit ? ` ${unit}²` : "";
  const steps = [];

  if (mode === "area") {
    const [b, h] = nums;
    const A = b * h;
    steps.push("Use $A = bh$, where $h$ is the perpendicular height: the distance straight across from the base to the opposite side, at right angles to the base");
    steps.push(`Multiply the base by the height: $A = ${tnum(b)} \\times ${tnum(h)} ${val(A)}${u2}$`);
    if (!isExact(A, 4)) steps.push("The area is rounded to 2 decimal places.");
    return { answer: `A ${valPlain(A)}${u2P}`, steps, A };
  }

  if (mode === "height" || mode === "base") {
    const [A, known] = nums;
    const missing = A / known;
    const isH = mode === "height";
    const sym = isH ? "h" : "b";
    const other = isH ? "b" : "h";
    steps.push(`Start from $A = bh$ and divide both sides by $${other}$: $${sym} = \\dfrac{A}{${other}}$`);
    steps.push(`Substitute: $${sym} = \\dfrac{${tnum(A)}}{${tnum(known)}} ${val(missing)}${u}$`);
    const mr = isExact(missing, 4) ? missing : Number(fixed(missing, 2));
    const back = mr * known;
    steps.push(`Check: $${tnum(mr)} \\times ${tnum(known)} ${isExact(missing, 4) ? "=" : "\\approx"} ${tnum(back)}$${isExact(missing, 4) ? " ✓" : ", close to the area (the difference is rounding)."}`);
    return { answer: `${sym} ${valPlain(missing)}${uP}`, steps, [sym]: missing };
  }

  // Slanted side and overhang: the height is the third side of a right-angled
  // triangle whose hypotenuse is the slanted side.
  const [b, s, x] = nums;
  if (s <= x + 1e-12) {
    return { error: `The slanted side has to be longer than the overhang (${num(x)}), because it's the hypotenuse of the right-angled triangle at the end.` };
  }
  const h = Math.sqrt(s * s - x * x);
  const A = b * h;
  steps.push("The slanted side, the overhang and the perpendicular height make a right-angled triangle, with the slanted side as the hypotenuse");
  steps.push(`By Pythagoras: $h = \\sqrt{${tnum(s)}^2 - ${tnum(x)}^2} = \\sqrt{${tnum(s * s)} - ${tnum(x * x)}} = \\sqrt{${tnum(s * s - x * x)}} ${val(h)}${u}$`);
  steps.push(`Now $A = bh = ${tnum(b)} \\times ${isExact(h, 4) ? tnum(h) : fixed(h, 4)} ${val(A)}${u2}$`);
  steps.push(`The slanted side (${num(s)}) is not the height. Using it would give ${num(b * s)}, which is too big.`);
  if (!isExact(A, 4)) steps.push("The height and area are rounded to 2 decimal places. Keep the unrounded height in your calculator for the last step.");
  return { answer: `A ${valPlain(A)}${u2P} (height ${valPlain(h).replace(/^= /, "")}${uP})`, steps, A, h };
}
