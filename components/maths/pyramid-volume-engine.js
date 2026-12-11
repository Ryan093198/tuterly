// Volume of a pyramid engine for PyramidVolumeCalc.jsx. Five jobs: the volume
// of a square-based, rectangular-based or triangular-based pyramid, the volume
// of a square-based pyramid from the slant height of a face (Pythagoras finds
// the perpendicular height first), and the perpendicular height from the
// volume and the base area. Every one is V = ⅓Ah. Volumes that aren't whole
// are shown as a fraction over 3 and as a decimal to 2 places, with capacity
// in mL or L for mm, cm and m. Plain arithmetic, no AI. Kept free of imports
// so the logic can be tested on its own.

export const MODES = {
  square: { tab: "Square base", labels: ["Base side (s)", "Height (h)"], start: ["9", "14"] },
  rect: { tab: "Rectangular base", labels: ["Base length (l)", "Base width (w)", "Height (h)"], start: ["8", "5", "6"] },
  tri: { tab: "Triangular base", labels: ["Triangle base (b)", "Triangle height", "Pyramid height (h)"], start: ["6", "4", "10"] },
  slant: { tab: "Square base, slant height", labels: ["Base side (s)", "Slant height of a face"], start: ["10", "13"] },
  height: { tab: "Find the height", labels: ["Volume (V)", "Base area (A)"], start: ["120", "24"] },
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

// Capacity line for cubic mm, cm or m.
function capacity(V, unit) {
  const u = unit.toLowerCase();
  if (u === "cm") {
    return V >= 1000
      ? `Capacity: $1000 \\text{ cm}^3 = 1 \\text{ L}$, so this is about $${fixed(V / 1000, 2)}$ L.`
      : `Capacity: $1 \\text{ cm}^3 = 1 \\text{ mL}$, so this is about $${fmt(V, 1)}$ mL.`;
  }
  if (u === "m") return `Capacity: $1 \\text{ m}^3 = 1000 \\text{ L}$, so this is about $${group(fixed(V * 1000, 0)).replace(/,/g, "{,}")}$ L.`;
  if (u === "mm") return `Capacity: $1000 \\text{ mm}^3 = 1 \\text{ mL}$, so this is about $${fixed(V / 1000, 2)}$ mL.`;
  return null;
}

// ⅓ × A × h, shown as a whole/decimal when tidy, otherwise as a fraction over 3.
function thirdOf(p) {
  const V = p / 3;
  if (isExact(V, 4)) return { tex: `= ${tnum(V)}`, plain: `= ${num(V)}` };
  if (isExact(p, 4)) return { tex: `= \\dfrac{${tnum(p)}}{3} \\approx ${fixed(V, 2)}`, plain: `= ${num(p)}/3 ≈ ${fixed(V, 2)}` };
  return { tex: `\\approx ${fixed(V, 2)}`, plain: `≈ ${fixed(V, 2)}` };
}

export function solve(mode, raws, unitRaw = "") {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to work out." };
  const nums = m.labels.map((_, i) => parseNum(raws[i]));
  if (nums.some((v) => v === null)) return { error: `Fill in all ${nums.length} numbers.` };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 6 or 4.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths, areas and volumes have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const u3 = unit ? `\\text{ ${unit}}^3` : "";
  const uP = unit ? ` ${unit}` : "";
  const u3P = unit ? ` ${unit}³` : "";
  const steps = [];

  if (mode === "height") {
    const [V, A] = nums;
    const h = (3 * V) / A;
    steps.push("Start from $V = \\dfrac{1}{3}Ah$. Multiply both sides by 3, then divide by the base area: $h = \\dfrac{3V}{A}$");
    steps.push(`Multiply the volume by 3: $3 \\times ${tnum(V)} = ${tnum(3 * V)}$`);
    steps.push(`Divide by the base area: $h = \\dfrac{${tnum(3 * V)}}{${tnum(A)}} ${val(h)}${u}$`);
    const hr = isExact(h, 4) ? h : Number(fixed(h, 2));
    const back = (A * hr) / 3;
    steps.push(`Check: $\\dfrac{1}{3} \\times ${tnum(A)} \\times ${tnum(hr)} ${isExact(h, 4) ? "=" : "\\approx"} ${fmt(back, 2)}$${isExact(h, 4) ? " ✓" : ", close to the volume (the difference is rounding)."}`);
    return { answer: `h ${valPlain(h)}${uP}`, steps, h };
  }

  let A;
  let h;
  if (mode === "square") {
    const [s, hh] = nums;
    h = hh;
    A = s * s;
    steps.push(`Area of the square base: $A = ${tnum(s)}^2 = ${tnum(A)}${u2}$`);
  } else if (mode === "rect") {
    const [l, w, hh] = nums;
    h = hh;
    A = l * w;
    steps.push(`Area of the rectangular base: $A = ${tnum(l)} \\times ${tnum(w)} = ${tnum(A)}${u2}$`);
  } else if (mode === "tri") {
    const [b, th, hh] = nums;
    h = hh;
    A = (b * th) / 2;
    steps.push(`Area of the triangular base: $A = \\dfrac{1}{2} \\times ${tnum(b)} \\times ${tnum(th)} = ${tnum(A)}${u2}$`);
    steps.push("Careful: the triangle's height is part of the base area. The pyramid's height goes from the base up to the apex.");
  } else {
    const [s, l] = nums;
    const half = s / 2;
    if (l <= half + 1e-12) {
      return { error: `The slant height of a face has to be longer than half the base side (${num(half)}), because it's the hypotenuse of the right-angled triangle inside the pyramid.` };
    }
    A = s * s;
    const h2 = l * l - half * half;
    h = Math.sqrt(h2);
    steps.push("The slant height runs up the middle of a triangular face. It is not the height of the pyramid.");
    steps.push(`Inside the pyramid, the height, half the base side and the slant height make a right-angled triangle, with the slant height as the hypotenuse. Half the base side is $${tnum(half)}$`);
    steps.push(`Pythagoras: $h = \\sqrt{${tnum(l)}^2 - ${tnum(half)}^2} = \\sqrt{${tnum(l * l)} - ${tnum(half * half)}} = \\sqrt{${tnum(h2)}} ${val(h)}${u}$`);
    steps.push(`Area of the square base: $A = ${tnum(s)}^2 = ${tnum(A)}${u2}$`);
  }
  const p = A * h;
  const V = p / 3;
  const t = thirdOf(p);
  steps.push("Volume of a pyramid: $V = \\dfrac{1}{3}Ah$ (one third of a prism with the same base and height)");
  steps.push(`Multiply the base area by the height: $${tnum(A)} \\times ${short(h)} ${isExact(p, 4) ? "=" : "\\approx"} ${isExact(p, 4) ? tnum(p) : fixed(p, 4)}$`);
  steps.push(`Divide by 3: $V ${t.tex}${u3}$`);
  const cap = unit ? capacity(V, unit) : null;
  if (cap) steps.push(cap);
  if (!isExact(V, 4)) steps.push("The volume is rounded to 2 decimal places.");
  return { answer: `V ${t.plain}${u3P}`, steps, A, h, V };
}
