// Surface area of a sphere engine for SphereSurfaceCalc.jsx. Five jobs: the
// surface area of a sphere from the radius or the diameter, the curved
// surface of a hemisphere (an open bowl or dome), the total surface of a
// solid hemisphere (curved surface plus the flat circle), and working back to
// the radius from a sphere's surface area. Exact answers in terms of π where
// they're tidy, decimals rounded to 2 decimal places using the calculator
// value of π. Plain arithmetic, no AI. Kept free of imports so the logic can
// be tested on its own.

const PI = Math.PI;

export const MODES = {
  radius: { tab: "Sphere: radius", label: "Radius (r)", start: "5" },
  diameter: { tab: "Sphere: diameter", label: "Diameter (d)", start: "30" },
  hemiOpen: { tab: "Hemisphere: curved only", label: "Radius (r)", start: "8" },
  hemiClosed: { tab: "Solid hemisphere", label: "Radius (r)", start: "4" },
  findR: { tab: "Find the radius", label: "Surface area of the sphere (A)", start: "500" },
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

// k × π, shown as kπ when k has at most 4 decimal places.
function piTex(k) {
  if (!isExact(k, 4)) return null;
  return fmt(k, 4) === "1" ? "\\pi" : `${fmt(k, 4)}\\pi`;
}
function piPlain(k) {
  if (!isExact(k, 4)) return null;
  return fmt(k, 4) === "1" ? "π" : `${fmt(k, 4)}π`;
}

export function solve(mode, raw, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to work out." };
  const n = parseNum(raw);
  if (n === null) return { error: "Type a number first." };
  if (Number.isNaN(n)) return { error: "Enter a number only, like 5 or 7.5 (put the units in the units box)." };
  if (n <= 0) return { error: "Lengths and areas have to be greater than 0." };
  if (n > 1e9) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const uP = unit ? ` ${unit}` : "";
  const u2P = unit ? ` ${unit}²` : "";
  const steps = [];

  if (mode === "findR") {
    const A = n;
    const r2 = A / (4 * PI);
    const r = Math.sqrt(r2);
    steps.push("Start from $A = 4\\pi r^2$ and rearrange: $r^2 = \\dfrac{A}{4\\pi}$");
    steps.push(`Substitute: $r^2 = \\dfrac{${fmt(A, 4)}}{4\\pi} ${dec(r2)}$`);
    const rShow = isExact(r, 4) ? `= ${fmt(r, 4)}` : `\\approx ${fixed(r, 2)}`;
    steps.push(`Take the square root: $r = \\sqrt{${isExact(r2, 4) ? fmt(r2, 4) : fixed(r2, 4)}} ${rShow}${u}$`);
    const rr = isExact(r, 4) ? r : Number(fixed(r, 2));
    const back = 4 * PI * rr ** 2;
    steps.push(`Check: $4 \\times \\pi \\times ${fmt(rr, 4)}^2 \\approx ${fixed(back, 2)}$, close to $${fmt(A, 4)}$ (any small difference is rounding).`);
    steps.push(`The diameter is twice the radius: about $${fixed(2 * r, 2)}${u}$.`);
    return { answer: `r ${isExact(r, 4) ? `= ${fmt(r, 4)}` : `≈ ${fixed(r, 2)}`}${uP}`, steps, r };
  }

  let r = n;
  if (mode === "diameter") {
    r = n / 2;
    steps.push(`Halve the diameter to get the radius: $r = \\dfrac{${fmt(n, 4)}}{2} = ${fmt(r, 4)}${u}$`);
  }
  const sq = r ** 2;
  let mult;
  if (mode === "hemiOpen") {
    mult = 2;
    steps.push("The curved surface of a hemisphere is half a sphere's surface: $A = \\dfrac{1}{2} \\times 4\\pi r^2 = 2\\pi r^2$");
  } else if (mode === "hemiClosed") {
    mult = 3;
    steps.push("A solid hemisphere has a curved surface ($2\\pi r^2$) and a flat circle on top ($\\pi r^2$): $A = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$");
  } else {
    mult = 4;
    steps.push("Surface area of a sphere: $A = 4\\pi r^2$");
  }
  steps.push(`Square the radius: $r^2 = ${fmt(r, 4)}^2 = ${fmt(r, 4)} \\times ${fmt(r, 4)} = ${fmt(sq, 4)}$`);
  const k = mult * sq;
  const A = k * PI;
  const exactTex = piTex(k);
  steps.push(`Multiply by $${mult}$ and $\\pi$: $A = ${mult} \\times \\pi \\times ${fmt(sq, 4)} ${exactTex ? `= ${exactTex} ` : ""}${dec(A)}${u2}$`);
  if (mode === "hemiClosed") {
    steps.push(`Check by parts: curved $${fmt(2 * sq, 4)}\\pi$ plus flat circle $${fmt(sq, 4)}\\pi$ gives $${fmt(k, 4)}\\pi$.`);
  }
  steps.push("Decimals are rounded to 2 decimal places using the π button. If your teacher says to use 3.14, your answer may be slightly different.");
  const exact = piPlain(k);
  return { answer: `A ${exact ? `= ${exact} ` : ""}${decPlain(A)}${u2P}`, steps, r, A };
}
