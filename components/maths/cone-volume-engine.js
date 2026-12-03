// Volume of a cone engine for ConeVolumeCalc.jsx. Five jobs: the volume from
// the radius or the diameter and the perpendicular height, the volume from
// the radius and the slant height (Pythagoras first), and working back to
// the height or the radius from the volume. Exact answers in terms of π where
// they're tidy, decimals rounded to 2 decimal places using the calculator
// value of π, and capacity in mL or L for mm, cm and m. Plain arithmetic, no
// AI. Kept free of imports so the logic can be tested on its own.

const PI = Math.PI;

export const MODES = {
  radius: { tab: "Radius and height", labels: ["Radius (r)", "Height (h)"], start: ["6", "10"] },
  diameter: { tab: "Diameter and height", labels: ["Diameter (d)", "Height (h)"], start: ["30", "45"] },
  slant: { tab: "Radius and slant height", labels: ["Radius (r)", "Slant height (l)"], start: ["5", "13"] },
  height: { tab: "Find the height", labels: ["Volume (V)", "Radius (r)"], start: ["200", "4"] },
  findR: { tab: "Find the radius", labels: ["Volume (V)", "Height (h)"], start: ["500", "15"] },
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

// (1/3) × p × π, where p = r²h. Shown as kπ when p/3 is tidy, otherwise as
// a fraction over 3. Returns null for the plain-text answer when it isn't tidy.
function thirdPiTex(p) {
  const k = p / 3;
  if (isExact(k, 4)) return fmt(k, 4) === "1" ? "\\pi" : `${fmt(k, 4)}\\pi`;
  return `\\dfrac{${fmt(p, 4)}\\pi}{3}`;
}
function thirdPiPlain(p) {
  const k = p / 3;
  if (isExact(k, 4)) return fmt(k, 4) === "1" ? "π" : `${fmt(k, 4)}π`;
  if (isExact(p, 4)) return `${fmt(p, 4)}π/3`;
  return null;
}

// Capacity line for cubic mm, cm or m.
function capacity(V, unit) {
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

export function solve(mode, raws, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to work out." };
  const nums = raws.map(parseNum);
  if (nums.some((v) => v === null)) return { error: "Fill in both numbers." };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 5 or 7.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths and volumes have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u3 = unit ? `\\text{ ${unit}}^3` : "";
  const uP = unit ? ` ${unit}` : "";
  const u3P = unit ? ` ${unit}³` : "";
  const steps = [];

  if (mode === "height") {
    const [V, r] = nums;
    const h = (3 * V) / (PI * r * r);
    steps.push("Start from $V = \\dfrac{1}{3}\\pi r^2 h$ and rearrange: $h = \\dfrac{3V}{\\pi r^2}$");
    steps.push(`Multiply the volume by 3: $3V = 3 \\times ${fmt(V, 4)} = ${fmt(3 * V, 4)}$`);
    steps.push(`Area of the circular base: $\\pi r^2 = \\pi \\times ${fmt(r, 4)}^2 = ${fmt(r * r, 4)}\\pi ${dec(PI * r * r)}$`);
    steps.push(`Divide: $h = \\dfrac{${fmt(3 * V, 4)}}{${fmt(r * r, 4)}\\pi} ${dec(h)}${u}$`);
    const back = (PI * r * r * Number(fixed(h, 2))) / 3;
    steps.push(`Check: $\\dfrac{1}{3} \\times \\pi \\times ${fmt(r, 4)}^2 \\times ${fixed(h, 2)} \\approx ${fixed(back, 2)}$, close to $${fmt(V, 4)}$ (any small difference is rounding).`);
    return { answer: `h ${decPlain(h)}${uP}`, steps, h };
  }

  if (mode === "findR") {
    const [V, h] = nums;
    const r2 = (3 * V) / (PI * h);
    const r = Math.sqrt(r2);
    steps.push("Start from $V = \\dfrac{1}{3}\\pi r^2 h$ and rearrange: $r^2 = \\dfrac{3V}{\\pi h}$");
    steps.push(`Substitute: $r^2 = \\dfrac{3 \\times ${fmt(V, 4)}}{\\pi \\times ${fmt(h, 4)}} = \\dfrac{${fmt(3 * V, 4)}}{${fmt(h, 4)}\\pi} ${dec(r2)}$`);
    steps.push(`Take the square root: $r = \\sqrt{${fixed(r2, 4)}} ${dec(r)}${u}$`);
    const back = (PI * Number(fixed(r, 2)) ** 2 * h) / 3;
    steps.push(`Check: $\\dfrac{1}{3} \\times \\pi \\times ${fixed(r, 2)}^2 \\times ${fmt(h, 4)} \\approx ${fixed(back, 2)}$, close to $${fmt(V, 4)}$ (any small difference is rounding).`);
    return { answer: `r ${decPlain(r)}${uP}`, steps, r };
  }

  let r;
  let h;
  if (mode === "diameter") {
    const d = nums[0];
    h = nums[1];
    r = d / 2;
    steps.push(`Halve the diameter to get the radius: $r = \\dfrac{${fmt(d, 4)}}{2} = ${fmt(r, 4)}${u}$`);
  } else if (mode === "slant") {
    const l = nums[1];
    r = nums[0];
    if (l <= r) {
      return { error: `The slant height has to be longer than the radius (it's the hypotenuse). Check that ${fmt(l, 4)} is the slant height and ${fmt(r, 4)} is the radius.` };
    }
    const h2 = l * l - r * r;
    h = Math.sqrt(h2);
    steps.push("The slant height is the sloping edge, not the height. The radius, the height and the slant height make a right-angled triangle, with the slant height as the hypotenuse.");
    const hShow = isExact(h, 4) ? `= ${fmt(h, 4)}` : `\\approx ${fixed(h, 4)}`;
    steps.push(`Pythagoras: $h^2 = l^2 - r^2 = ${fmt(l, 4)}^2 - ${fmt(r, 4)}^2 = ${fmt(h2, 4)}$, so $h = \\sqrt{${fmt(h2, 4)}} ${hShow}${u}$`);
  } else {
    [r, h] = nums;
  }
  const p = r * r * h;
  const V = (PI * p) / 3;
  steps.push("Volume of a cone: $V = \\dfrac{1}{3}\\pi r^2 h$ (one third of a cylinder with the same base and height)");
  steps.push(`Area of the base: $\\pi r^2 = \\pi \\times ${fmt(r, 4)}^2 = ${fmt(r * r, 4)}\\pi$`);
  if (mode === "slant" && !isExact(h, 4)) {
    steps.push(`Multiply by the height and divide by 3: $V = \\dfrac{1}{3} \\times ${fmt(r * r, 4)}\\pi \\times ${fixed(h, 4)} ${dec(V)}${u3}$ (using the full value of $h$)`);
  } else {
    steps.push(`Multiply by the height and divide by 3: $V = \\dfrac{1}{3} \\times ${fmt(r * r, 4)}\\pi \\times ${fmt(h, 4)} = ${thirdPiTex(p)} ${dec(V)}${u3}$`);
  }
  const cap = unit ? capacity(V, unit) : null;
  if (cap) steps.push(cap);
  steps.push("Decimals are rounded to 2 decimal places using the π button. If your teacher says to use 3.14, your answer may be slightly different.");
  const exact = mode === "slant" && !isExact(h, 4) ? null : thirdPiPlain(p);
  return { answer: `V ${exact ? `= ${exact} ` : ""}${decPlain(V)}${u3P}`, steps, r, h, V };
}
