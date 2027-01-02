// Angles in a triangle engine for TriangleAnglesCalc.jsx. Five jobs: the
// third angle from two angles, the base angles of an isosceles triangle from
// its apex angle, the apex angle from a base angle, an exterior angle from
// the two opposite interior angles, and an opposite interior angle from the
// exterior angle and the other one. Each answer also gives all three
// interior angles so the sketch can draw the triangle and name its type.
// Plain arithmetic, no AI. Kept free of imports so it can be tested alone.

export const MODES = {
  third: { tab: "Third angle", labels: ["First angle (degrees)", "Second angle (degrees)"], start: ["48", "67"] },
  isoApex: { tab: "Isosceles: from the apex", labels: ["Apex angle, between the equal sides (degrees)"], start: ["40"] },
  isoBase: { tab: "Isosceles: from a base angle", labels: ["One base angle (degrees)"], start: ["72"] },
  exterior: { tab: "Exterior angle", labels: ["Opposite interior angle 1 (degrees)", "Opposite interior angle 2 (degrees)"], start: ["55", "70"] },
  exteriorBack: { tab: "Interior from exterior", labels: ["Exterior angle (degrees)", "Known opposite interior angle (degrees)"], start: ["128", "51"] },
};

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/°/g, "").replace(/,/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

// Up to dp decimal places, trailing zeros removed.
export function fmt(n, dp = 2) {
  const r = Math.round(n * 10 ** dp) / 10 ** dp;
  return String(Object.is(r, -0) ? 0 : r);
}
const deg = (x) => `${fmt(x)}^\\circ`;
const degP = (x) => `${fmt(x)}°`;
const near = (a, b) => Math.abs(a - b) < 1e-9;

function readAngle(raw, what) {
  const a = parseNum(raw);
  if (a === null) return { error: `Enter the ${what}.` };
  if (Number.isNaN(a)) return { error: `Enter the ${what} as a number of degrees, like 65.` };
  if (a <= 0) return { error: `The ${what} must be more than 0°.` };
  if (a >= 180) return { error: `The ${what} must be less than 180°, because the three angles of a triangle add to 180°.` };
  return { a };
}

// Type of triangle from its three angles: by angle, and by side where the
// angles show it (equal angles sit opposite equal sides).
export function classify(angles) {
  const [A, B, C] = angles;
  const max = Math.max(A, B, C);
  const byAngle = near(max, 90) ? "right-angled" : max > 90 ? "obtuse-angled" : "acute-angled";
  const eq = [near(A, B), near(B, C), near(A, C)].filter(Boolean).length;
  const bySide = eq === 3 ? "equilateral" : eq === 1 ? "isosceles" : "scalene";
  const art = byAngle === "right-angled" ? "a" : "an";
  return { byAngle, bySide, text: `${art} ${byAngle} ${bySide} triangle` };
}

function finish(steps, angles, answer, extra = {}) {
  // angles are in sketch order: bottom left, bottom right, top.
  const sum = angles.reduce((p, q) => p + q, 0);
  steps.push(`Check: $${angles.map(fmt).join(" + ")} = ${deg(sum)}$ ✓`);
  const c = classify(angles);
  steps.push(`The angles are $${angles.map(deg).join("$, $")}$, so this is ${c.text}.`);
  return { answer, steps, angles, type: c, ...extra };
}

export function solve(mode, raws) {
  if (!MODES[mode]) return { error: "Pick what you want to work out." };
  const steps = [];

  if (mode === "third") {
    const p = readAngle(raws[0], "first angle");
    if (p.error) return p;
    const q = readAngle(raws[1], "second angle");
    if (q.error) return q;
    const known = p.a + q.a;
    if (known >= 180 - 1e-9) {
      return { error: `Those two angles add to ${degP(known)}. Two angles of a triangle must add to less than 180°, or there is no room for the third.` };
    }
    const x = 180 - known;
    steps.push(`The angles in a triangle add to $180^\\circ$.`);
    steps.push(`Add the two known angles: $${deg(p.a)} + ${deg(q.a)} = ${deg(known)}$`);
    steps.push(`Third angle $= 180^\\circ - ${deg(known)} = ${deg(x)}$`);
    return finish(steps, [p.a, q.a, x], `Third angle = ${degP(x)}`, { x, hi: [2] });
  }

  if (mode === "isoApex") {
    const p = readAngle(raws[0], "apex angle");
    if (p.error) return p;
    const rest = 180 - p.a;
    const b = rest / 2;
    steps.push(`In an isosceles triangle the two base angles, opposite the equal sides, are equal. Call each one $b$.`);
    steps.push(`Angle sum: $${deg(p.a)} + b + b = 180^\\circ$, so $2b = 180^\\circ - ${deg(p.a)} = ${deg(rest)}$`);
    steps.push(`Each base angle $b = ${deg(rest)} \\div 2 = ${deg(b)}$`);
    return finish(steps, [b, b, p.a], `Each base angle = ${degP(b)}`, { x: b, hi: [0, 1] });
  }

  if (mode === "isoBase") {
    const p = readAngle(raws[0], "base angle");
    if (p.error) return p;
    if (p.a >= 90 - 1e-9) {
      return { error: `Two base angles of ${degP(p.a)} would add to ${degP(2 * p.a)}, leaving nothing for the apex. A base angle of an isosceles triangle must be less than 90°.` };
    }
    const two = 2 * p.a;
    const x = 180 - two;
    steps.push(`The two base angles of an isosceles triangle are equal, so both are $${deg(p.a)}$.`);
    steps.push(`Together they make $2 \\times ${deg(p.a)} = ${deg(two)}$`);
    steps.push(`Apex angle $= 180^\\circ - ${deg(two)} = ${deg(x)}$`);
    return finish(steps, [p.a, p.a, x], `Apex angle = ${degP(x)}`, { x, hi: [2] });
  }

  if (mode === "exterior") {
    const p = readAngle(raws[0], "first opposite interior angle");
    if (p.error) return p;
    const q = readAngle(raws[1], "second opposite interior angle");
    if (q.error) return q;
    const ext = p.a + q.a;
    if (ext >= 180 - 1e-9) {
      return { error: `Those two angles add to ${degP(ext)}. Two angles of a triangle must add to less than 180°.` };
    }
    const adj = 180 - ext;
    steps.push(`Exterior angle theorem: an exterior angle of a triangle equals the sum of the two interior angles opposite it.`);
    steps.push(`Exterior angle $= ${deg(p.a)} + ${deg(q.a)} = ${deg(ext)}$`);
    steps.push(`The interior angle next to it is on the same straight line: $180^\\circ - ${deg(ext)} = ${deg(adj)}$`);
    return finish(steps, [p.a, adj, q.a], `Exterior angle = ${degP(ext)}`, { x: ext, ext, hi: ["ext"] });
  }

  // exteriorBack
  const e = readAngle(raws[0], "exterior angle");
  if (e.error) return e;
  const q = readAngle(raws[1], "known opposite interior angle");
  if (q.error) return q;
  if (q.a >= e.a - 1e-9) {
    return { error: `Each opposite interior angle is smaller than the exterior angle, because the exterior angle is the two of them added together. ${degP(q.a)} is not less than ${degP(e.a)}.` };
  }
  const x = e.a - q.a;
  const adj = 180 - e.a;
  steps.push(`Exterior angle theorem: exterior angle $=$ sum of the two opposite interior angles.`);
  steps.push(`$${deg(e.a)} = ${deg(q.a)} + x$, so $x = ${deg(e.a)} - ${deg(q.a)} = ${deg(x)}$`);
  steps.push(`The interior angle next to the exterior angle is $180^\\circ - ${deg(e.a)} = ${deg(adj)}$`);
  return finish(steps, [q.a, adj, x], `Missing interior angle = ${degP(x)}`, { x, ext: e.a, hi: [2] });
}
