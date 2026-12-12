// Surface area of a cone engine for ConeSurfaceCalc.jsx. Five jobs: the total
// surface area from the radius and the slant height, from the diameter and
// the slant height, from the radius and the perpendicular height (Pythagoras
// finds the slant height first), the curved surface only for an open cone
// (no base), and working back to the slant height from the total surface
// area. Total = πr² + πrl, curved = πrl. Exact answers in terms of π where
// they're tidy, decimals rounded to 2 decimal places using the calculator
// value of π. Plain arithmetic, no AI. Kept free of imports so the logic can
// be tested on its own.

const PI = Math.PI;

export const MODES = {
  rl: { tab: "Radius and slant height", labels: ["Radius (r)", "Slant height (l)"], start: ["5", "12"] },
  dl: { tab: "Diameter and slant height", labels: ["Diameter (d)", "Slant height (l)"], start: ["14", "20"] },
  rh: { tab: "Radius and height", labels: ["Radius (r)", "Height (h)"], start: ["6", "8"] },
  open: { tab: "Open cone (no base)", labels: ["Radius (r)", "Slant height (l)"], start: ["4", "11"] },
  findL: { tab: "Find the slant height", labels: ["Total surface area", "Radius (r)"], start: ["300", "5"] },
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
const kPi = (k) => (fmt(k, 4) === "1" ? "\\pi" : `${fmt(k, 4)}\\pi`);
const kPiPlain = (k) => (fmt(k, 4) === "1" ? "π" : `${fmt(k, 4)}π`);

export function solve(mode, raws, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to work out." };
  const nums = raws.map(parseNum);
  if (nums.length < 2 || nums.some((v) => v === null)) return { error: "Fill in both numbers." };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 5 or 7.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths and areas have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const uP = unit ? ` ${unit}` : "";
  const u2P = unit ? ` ${unit}²` : "";
  const steps = [];

  if (mode === "findL") {
    const [S, r] = nums;
    const base = PI * r * r;
    if (S <= base + 1e-9) {
      return { error: `A total surface area of ${fmt(S, 4)} is too small for a radius of ${fmt(r, 4)}: the circular base alone is about ${fixed(base, 2)}. Check the numbers.` };
    }
    const curved = S - base;
    const l = curved / (PI * r);
    steps.push("Start from $S = \\pi r^2 + \\pi r l$. Take away the base, then divide by $\\pi r$: $l = \\dfrac{S - \\pi r^2}{\\pi r}$");
    steps.push(`Area of the circular base: $\\pi r^2 = \\pi \\times ${fmt(r, 4)}^2 = ${kPi(r * r)} ${dec(base)}$`);
    steps.push(`Curved surface: $${fmt(S, 4)} - ${fixed(base, 4)} \\approx ${fixed(curved, 4)}$`);
    steps.push(`Divide by $\\pi r = ${kPi(r)}$: $l = \\dfrac{${fixed(curved, 4)}}{${kPi(r)}} ${dec(l)}${u}$`);
    if (l < r) steps.push(`Heads up: a slant height shorter than the radius can't happen in a real cone (the slant height is the hypotenuse), so check the numbers.`);
    const lr = Number(fixed(l, 2));
    const back = PI * r * r + PI * r * lr;
    steps.push(`Check: $\\pi \\times ${fmt(r, 4)}^2 + \\pi \\times ${fmt(r, 4)} \\times ${fixed(l, 2)} \\approx ${fixed(back, 2)}$, close to $${fmt(S, 4)}$ (any small difference is rounding).`);
    return { answer: `l ${decPlain(l)}${uP}`, steps, l };
  }

  let r;
  let l;
  if (mode === "dl") {
    const d = nums[0];
    l = nums[1];
    r = d / 2;
    steps.push(`Halve the diameter to get the radius: $r = \\dfrac{${fmt(d, 4)}}{2} = ${fmt(r, 4)}${u}$`);
  } else if (mode === "rh") {
    const h = nums[1];
    r = nums[0];
    const l2 = r * r + h * h;
    l = Math.sqrt(l2);
    steps.push("The formula needs the slant height $l$ (the sloping side), not the height. The radius, the height and the slant height make a right-angled triangle, with the slant height as the hypotenuse.");
    const lShow = isExact(l, 4) ? `= ${fmt(l, 4)}` : `\\approx ${fixed(l, 4)}`;
    steps.push(`Pythagoras: $l^2 = r^2 + h^2 = ${fmt(r, 4)}^2 + ${fmt(h, 4)}^2 = ${fmt(l2, 4)}$, so $l = \\sqrt{${fmt(l2, 4)}} ${lShow}${u}$`);
  } else {
    [r, l] = nums;
  }
  if ((mode === "rl" || mode === "dl" || mode === "open") && l <= r) {
    return { error: `The slant height has to be longer than the radius (it's the hypotenuse of the right-angled triangle inside the cone). Check that ${fmt(l, 4)} is the slant height and ${fmt(r, 4)} is the radius.` };
  }

  const lTidy = isExact(l, 4);
  const lTex = lTidy ? fmt(l, 4) : fixed(l, 4);
  const kCurved = r * l;
  const curved = PI * kCurved;
  const curvedExact = lTidy && isExact(kCurved, 4);

  if (mode === "open") {
    steps.push("An open cone (like an ice-cream cone or a party hat) has no base, so you only need the curved surface: $A = \\pi r l$");
    steps.push(`Substitute: $A = \\pi \\times ${fmt(r, 4)} \\times ${lTex} = ${curvedExact ? `${kPi(kCurved)} ` : ""}${dec(curved)}${u2}$`);
    steps.push("Decimals are rounded to 2 decimal places using the π button. If your teacher says to use 3.14, your answer may be slightly different.");
    return { answer: `A ${curvedExact ? `= ${kPiPlain(kCurved)} ` : ""}${decPlain(curved)}${u2P}`, steps, r, l, A: curved };
  }

  const kBase = r * r;
  const base = PI * kBase;
  const total = base + curved;
  const kTotal = kBase + kCurved;
  steps.push("Total surface area of a cone: $S = \\pi r^2 + \\pi r l$ (the circular base plus the curved surface)");
  steps.push(`Circular base: $\\pi r^2 = \\pi \\times ${fmt(r, 4)}^2 = ${kPi(kBase)} ${dec(base)}$`);
  steps.push(`Curved surface: $\\pi r l = \\pi \\times ${fmt(r, 4)} \\times ${lTex} ${curvedExact ? `= ${kPi(kCurved)} ` : ""}${dec(curved)}$${mode === "rh" && !lTidy ? " (using the full value of $l$)" : ""}`);
  if (curvedExact) {
    steps.push(`Add them: $S = ${kPi(kBase)} + ${kPi(kCurved)} = ${kPi(kTotal)} ${dec(total)}${u2}$`);
  } else {
    steps.push(`Add them: $S ${dec(total)}${u2}$`);
  }
  steps.push("Decimals are rounded to 2 decimal places using the π button. If your teacher says to use 3.14, your answer may be slightly different.");
  return { answer: `S ${curvedExact ? `= ${kPiPlain(kTotal)} ` : ""}${decPlain(total)}${u2P}`, steps, r, l, A: total, curved, base };
}
