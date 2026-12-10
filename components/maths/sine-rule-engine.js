// Sine rule engine for SineRuleCalc.jsx. Two jobs: a missing side from a
// known side-angle pair plus one more angle (AAS or ASA), and a missing angle
// from a known pair plus one more side (SSA), which checks the ambiguous case
// and returns every triangle that fits. Sides are rounded to 2 decimal places
// and angles to 1 decimal place, using full accuracy in between. Plain
// arithmetic, no AI. Kept free of imports so the logic can be tested on its own.

export const MODES = {
  side: {
    tab: "Find a side",
    labels: ["Side a", "Angle A, opposite a (°)", "Angle B (°)"],
    start: ["9", "42", "75"],
  },
  angle: {
    tab: "Find an angle",
    labels: ["Side a", "Angle A, opposite a (°)", "Side b"],
    start: ["8", "40", "11"],
  },
};

const RAD = Math.PI / 180;
const EPS = 1e-9;

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/,/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

// Rounds halves away from zero, like a calculator.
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
const eqPlain = (x, dp) => (isExact(x, dp) ? `= ${fmt(x, dp)}` : `≈ ${fixed(x, dp)}`);
const sinShow = (x) => (isExact(x, 5) ? fmt(x, 5) : fixed(x, 4));
const sinEq = (x) => (isExact(x, 5) ? `= ${fmt(x, 5)}` : `\\approx ${fixed(x, 4)}`);
const sin = (deg) => Math.sin(deg * RAD);

function readNums(raw) {
  const vals = [];
  for (let i = 0; i < 3; i++) {
    const v = parseNum(raw?.[i]);
    if (v === null) return { error: "Fill in all three boxes." };
    if (Number.isNaN(v)) return { error: "Enter numbers only, like 9 or 42.5 (put the units in the units box)." };
    if (v <= 0) return { error: "Sides and angles have to be greater than 0." };
    if (v > 1e9) return { error: "That number is too big for this calculator." };
    vals.push(v);
  }
  return { vals };
}

export function solve(mode, raw, unitRaw = "") {
  if (!MODES[mode]) return { error: "Pick what you want to find." };
  const read = readNums(raw);
  if (read.error) return read;
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const uP = unit ? ` ${unit}` : "";
  const steps = [];

  if (mode === "side") {
    const [a, A, B] = read.vals;
    if (A + B >= 180) return { error: `Angles A and B add to ${fmt(A + B)}°, but two angles in a triangle must add to less than 180°.` };
    const C = 180 - A - B;
    const b = (a * sin(B)) / sin(A);
    const c = (a * sin(C)) / sin(A);
    steps.push("You know side $a$ and the angle opposite it, $A$, so use the sine rule $\\dfrac{b}{\\sin B} = \\dfrac{a}{\\sin A}$");
    steps.push(`Substitute: $\\dfrac{b}{\\sin ${fmt(B)}^\\circ} = \\dfrac{${fmt(a)}}{\\sin ${fmt(A)}^\\circ}$`);
    steps.push(`Multiply both sides by $\\sin ${fmt(B)}^\\circ$: $b = \\dfrac{${fmt(a)} \\times \\sin ${fmt(B)}^\\circ}{\\sin ${fmt(A)}^\\circ}$`);
    steps.push(`$\\sin ${fmt(B)}^\\circ ${sinEq(sin(B))}$ and $\\sin ${fmt(A)}^\\circ ${sinEq(sin(A))}$, so $b ${eq(b, 2)}${u}$ (using full values of the sines)`);
    steps.push(`The third angle is $C = 180^\\circ - ${fmt(A)}^\\circ - ${fmt(B)}^\\circ = ${fmt(C)}^\\circ$, so the third side is $c = \\dfrac{${fmt(a)} \\times \\sin ${fmt(C)}^\\circ}{\\sin ${fmt(A)}^\\circ} ${eq(c, 2)}${u}$`);
    return { answer: `b ${eqPlain(b, 2)}${uP}, and c ${eqPlain(c, 2)}${uP}`, steps, b, c, C };
  }

  // mode === "angle": SSA, the ambiguous case
  const [a, A, b] = read.vals;
  if (A >= 180) return { error: "Angle A has to be less than 180°." };
  let s = (b * sin(A)) / a;
  steps.push("You know side $a$, the angle opposite it, and side $b$, so use $\\dfrac{\\sin B}{b} = \\dfrac{\\sin A}{a}$");
  steps.push(`Rearrange and substitute: $\\sin B = \\dfrac{${fmt(b)} \\times \\sin ${fmt(A)}^\\circ}{${fmt(a)}} ${sinEq(s)}$`);
  if (A >= 90 && b >= a) {
    steps.push(`Angle $A$ is ${A === 90 ? "a right angle" : "obtuse"}, so it must be the largest angle and $a$ must be the longest side. Here $b = ${fmt(b)}$ is not shorter than $a = ${fmt(a)}$, so no triangle can be made with these measurements.`);
    return { error: null, answer: "No triangle is possible", steps, triangles: [] };
  }
  if (s > 1 + EPS) {
    steps.push(`No angle has a sine bigger than $1$, so side $${fmt(a)}$ is too short to reach the third side. No triangle can be made with these measurements.`);
    return { error: null, answer: "No triangle is possible", steps, triangles: [] };
  }
  if (Math.abs(s - 1) <= EPS) {
    s = 1;
    const C = 90 - A;
    const c = (a * sin(C)) / sin(A);
    steps.push("$\\sin B = 1$, so $B = 90^\\circ$. Side $a$ just reaches, and there is exactly one triangle, a right-angled one.");
    steps.push(`$C = 180^\\circ - ${fmt(A)}^\\circ - 90^\\circ = ${fmt(C)}^\\circ$ and $c = \\dfrac{${fmt(a)} \\times \\sin ${fmt(C)}^\\circ}{\\sin ${fmt(A)}^\\circ} ${eq(c, 2)}${u}$`);
    return { answer: `B = 90° (one right-angled triangle)`, steps, triangles: [{ B: 90, C, c }] };
  }
  const B1 = Math.asin(s) / RAD;
  const B2 = 180 - B1;
  steps.push(`Inverse sine (shift sin, in degree mode) gives $B ${eq(B1, 1)}^\\circ$. But $\\sin(180^\\circ - B)$ is the same, so $B$ could also be $180^\\circ - ${fixed(B1, 1)}^\\circ ${eq(B2, 1)}^\\circ$`);
  const tris = [{ B: B1 }];
  if (A + B2 < 180 - EPS) {
    steps.push(`Check the obtuse option: $${fmt(A)}^\\circ + ${fixed(B2, 1)}^\\circ = ${fixed(A + B2, 1)}^\\circ$, which is less than $180^\\circ$, so it fits too. This is the ambiguous case: two different triangles match the information.`);
    tris.push({ B: B2 });
  } else {
    steps.push(`Check the obtuse option: $${fmt(A)}^\\circ + ${fixed(B2, 1)}^\\circ = ${fixed(A + B2, 1)}^\\circ$, which leaves no room for angle $C$, so only $B ${eq(B1, 1)}^\\circ$ works.`);
  }
  for (const t of tris) {
    t.C = 180 - A - t.B;
    t.c = (a * sin(t.C)) / sin(A);
    steps.push(`With $B ${eq(t.B, 1)}^\\circ$: $C = 180^\\circ - ${fmt(A)}^\\circ - ${fixed(t.B, 1)}^\\circ ${eq(t.C, 1)}^\\circ$ and $c = \\dfrac{${fmt(a)} \\times \\sin C}{\\sin ${fmt(A)}^\\circ} ${eq(t.c, 2)}${u}$`);
  }
  const answer =
    tris.length === 2
      ? `Two triangles: B ${eqPlain(tris[0].B, 1)}° or B ${eqPlain(tris[1].B, 1)}°`
      : `B ${eqPlain(tris[0].B, 1)}°`;
  return { answer, steps, triangles: tris, sinB: sinShow(s) };
}
