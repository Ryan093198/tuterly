// Volume of a sphere engine for SphereVolumeCalc.jsx. Four jobs: the volume
// of a sphere from the radius or the diameter, the volume of a hemisphere
// from its radius, and working back to the radius from a sphere's volume.
// Exact answers in terms of π where they're tidy, decimals rounded to 2
// decimal places using the calculator value of π, and capacity in mL or L for
// mm, cm and m. Plain arithmetic, no AI. Kept free of imports so the logic can
// be tested on its own.

const PI = Math.PI;

export const MODES = {
  radius: { tab: "Sphere: radius", label: "Radius (r)", start: "6" },
  diameter: { tab: "Sphere: diameter", label: "Diameter (d)", start: "24" },
  hemi: { tab: "Hemisphere", label: "Radius (r)", start: "9" },
  findR: { tab: "Find the radius", label: "Volume of the sphere (V)", start: "1000" },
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
const dec = (x) => (isExact(x, 2) ? `= ${fmt(x, 2)}` : `\\approx ${fixed(x, 2)}`);
const decPlain = (x) => (isExact(x, 2) ? `= ${fmt(x, 2)}` : `≈ ${fixed(x, 2)}`);

// (num/3) × c × π, where c = r³. Shown as kπ when tidy, otherwise as a
// fraction over 3; plain text is null when neither is tidy.
function piTex(num, c) {
  const k = (num * c) / 3;
  if (isExact(k, 4)) return fmt(k, 4) === "1" ? "\\pi" : `${fmt(k, 4)}\\pi`;
  return `\\dfrac{${fmt(num * c, 4)}\\pi}{3}`;
}
function piPlain(num, c) {
  const k = (num * c) / 3;
  if (isExact(k, 4)) return fmt(k, 4) === "1" ? "π" : `${fmt(k, 4)}π`;
  if (isExact(num * c, 4)) return `${fmt(num * c, 4)}π/3`;
  return null;
}

// Capacity line for cubic mm, cm or m.
export function capacity(V, unit) {
  const u = unit.toLowerCase();
  if (u === "cm") {
    return V >= 1000
      ? `Capacity: $1000 \\text{ cm}^3 = 1 \\text{ L}$, so this is about $${fixed(V / 1000, 2)}$ L ($${fixed(V, 0)}$ mL).`
      : `Capacity: $1 \\text{ cm}^3 = 1 \\text{ mL}$, so this is about $${fixed(V, 0)}$ mL.`;
  }
  if (u === "m") return `Capacity: $1 \\text{ m}^3 = 1000 \\text{ L}$, so this is about $${fixed(V * 1000, 0)}$ L.`;
  if (u === "mm") return `Capacity: $1000 \\text{ mm}^3 = 1 \\text{ cm}^3 = 1 \\text{ mL}$, so this is about $${fixed(V / 1000, 2)}$ mL.`;
  return null;
}

export function solve(mode, raw, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to work out." };
  const n = parseNum(raw);
  if (n === null) return { error: "Type a number first." };
  if (Number.isNaN(n)) return { error: "Enter a number only, like 5 or 7.5 (put the units in the units box)." };
  if (n <= 0) return { error: "Lengths and volumes have to be greater than 0." };
  if (n > 1e9) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u3 = unit ? `\\text{ ${unit}}^3` : "";
  const uP = unit ? ` ${unit}` : "";
  const u3P = unit ? ` ${unit}³` : "";
  const steps = [];

  if (mode === "findR") {
    const V = n;
    const r3 = (3 * V) / (4 * PI);
    const r = Math.cbrt(r3);
    steps.push("Start from $V = \\dfrac{4}{3}\\pi r^3$ and rearrange: $r^3 = \\dfrac{3V}{4\\pi}$");
    steps.push(`Substitute: $r^3 = \\dfrac{3 \\times ${fmt(V, 4)}}{4\\pi} = \\dfrac{${fmt(3 * V, 4)}}{4\\pi} ${dec(r3)}$`);
    const rShow = isExact(r, 4) ? `= ${fmt(r, 4)}` : `\\approx ${fixed(r, 2)}`;
    steps.push(`Take the cube root (not the square root): $r = \\sqrt[3]{${isExact(r3, 4) ? fmt(r3, 4) : fixed(r3, 4)}} ${rShow}${u}$`);
    const rr = isExact(r, 4) ? r : Number(fixed(r, 2));
    const back = (4 / 3) * PI * rr ** 3;
    steps.push(`Check: $\\dfrac{4}{3} \\times \\pi \\times ${fmt(rr, 4)}^3 \\approx ${fixed(back, 2)}$, close to $${fmt(V, 4)}$ (any small difference is rounding).`);
    steps.push(`The diameter is twice the radius: about $${fixed(2 * r, 2)}${u}$.`);
    return { answer: `r ${isExact(r, 4) ? `= ${fmt(r, 4)}` : `≈ ${fixed(r, 2)}`}${uP}`, steps, r };
  }

  let r = n;
  if (mode === "diameter") {
    r = n / 2;
    steps.push(`Halve the diameter to get the radius: $r = \\dfrac{${fmt(n, 4)}}{2} = ${fmt(r, 4)}${u}$`);
  }
  const c = r ** 3;
  const hemi = mode === "hemi";
  const num = hemi ? 2 : 4;
  const V = (num * PI * c) / 3;
  if (hemi) {
    steps.push("A hemisphere is half a sphere: $V = \\dfrac{1}{2} \\times \\dfrac{4}{3}\\pi r^3 = \\dfrac{2}{3}\\pi r^3$");
  } else {
    steps.push("Volume of a sphere: $V = \\dfrac{4}{3}\\pi r^3$");
  }
  steps.push(`Cube the radius: $r^3 = ${fmt(r, 4)}^3 = ${fmt(r, 4)} \\times ${fmt(r, 4)} \\times ${fmt(r, 4)} = ${fmt(c, 4)}$`);
  steps.push(`Multiply by $\\dfrac{${num}}{3}$ and $\\pi$: $V = \\dfrac{${num}}{3} \\times \\pi \\times ${fmt(c, 4)} = ${piTex(num, c)} ${dec(V)}${u3}$`);
  const cap = unit ? capacity(V, unit) : null;
  if (cap) steps.push(cap);
  steps.push("Decimals are rounded to 2 decimal places using the π button. If your teacher says to use 3.14, your answer may be slightly different.");
  const exact = piPlain(num, c);
  return { answer: `V ${exact ? `= ${exact} ` : ""}${decPlain(V)}${u3P}`, steps, r, V };
}
