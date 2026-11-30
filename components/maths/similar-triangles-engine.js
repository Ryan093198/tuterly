// Similar triangles engine for SimilarTrianglesCalc.jsx. Four jobs: a missing
// side from one matching pair, a height from shadows, the base of a triangle
// cut by a parallel line, and an SSS similarity check. Every one comes down
// to one scale factor k = (side on the second triangle) ÷ (matching side on
// the first). Plain arithmetic, no AI. Kept free of imports so the logic can
// be tested on its own.

export const MODES = {
  side: {
    tab: "Missing side",
    labels: ["Side on triangle 1", "Matching side on triangle 2", "Other side on triangle 1"],
    start: ["4", "10", "6"],
  },
  shadow: {
    tab: "Height from shadows",
    labels: ["Person or stick height", "Its shadow", "Object’s shadow"],
    start: ["1.6", "2.4", "15"],
  },
  parallel: {
    tab: "Parallel line inside",
    labels: ["Top part of the side (AD)", "Rest of the side (DB)", "Parallel side inside (DE)"],
    start: ["6", "4", "9"],
  },
  check: {
    tab: "Are they similar?",
    labels: ["Triangle 1 sides (e.g. 6, 8, 10)", "Triangle 2 sides (e.g. 9, 12, 15)"],
    start: ["6, 8, 10", "9, 12, 15"],
  },
};

export function parseNum(v) {
  const s = String(v ?? "").trim().replace(/,/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

function parseList(v) {
  const parts = String(v ?? "")
    .split(/[,;\s]+/)
    .map((x) => x.trim())
    .filter(Boolean);
  return parts.map((p) => {
    const n = Number(p);
    return Number.isFinite(n) ? n : NaN;
  });
}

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
const tnum = (x) => group(fmt(x, 4)).replace(/,/g, "{,}");
const num = (x) => group(fmt(x, 4));
const val = (x) => (isExact(x, 4) ? `= ${tnum(x)}` : `\\approx ${group(fixed(x, 2)).replace(/,/g, "{,}")}`);
const valPlain = (x) => (isExact(x, 4) ? `= ${num(x)}` : `≈ ${group(fixed(x, 2))}`);
// Scale factor shown exactly when it's a short decimal, otherwise as a fraction.
const kTex = (top, bottom, k) => (isExact(k, 4) ? tnum(k) : `\\dfrac{${tnum(top)}}{${tnum(bottom)}}`);

export function solve(mode, raws, unitRaw = "") {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to find." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const uP = unit ? ` ${unit}` : "";
  const steps = [];

  if (mode === "check") {
    const t1 = parseList(raws[0]);
    const t2 = parseList(raws[1]);
    if (t1.length !== 3 || t2.length !== 3) return { error: "Enter exactly three side lengths for each triangle, separated by commas." };
    if ([...t1, ...t2].some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 6, 8, 10." };
    if ([...t1, ...t2].some((v) => v <= 0)) return { error: "Side lengths have to be greater than 0." };
    const a = [...t1].sort((x, y) => x - y);
    const b = [...t2].sort((x, y) => x - y);
    for (const t of [a, b]) {
      if (t[0] + t[1] <= t[2] + 1e-12) return { error: `${num(t[0])}, ${num(t[1])} and ${num(t[2])} can't make a triangle: the two shorter sides have to add to more than the longest.` };
    }
    const r = b.map((x, i) => x / a[i]);
    steps.push(`Sort each triangle’s sides from shortest to longest, so matching sides line up: $${a.map(tnum).join(", ")}$ and $${b.map(tnum).join(", ")}$`);
    steps.push(`Divide each side of triangle 2 by the matching side of triangle 1: $${b.map((x, i) => `\\dfrac{${tnum(x)}}{${tnum(a[i])}} ${val(r[i])}`).join(",\\; ")}$`);
    const same = Math.abs(r[0] - r[1]) < 1e-9 * Math.max(1, r[0]) && Math.abs(r[0] - r[2]) < 1e-9 * Math.max(1, r[0]);
    if (same) {
      steps.push(`All three ratios are equal, so the triangles are similar (SSS) with scale factor $k ${val(r[0])}$`);
      return { answer: `Similar, scale factor ${valPlain(r[0]).replace(/^= /, "")}`, steps, similar: true, k: r[0] };
    }
    steps.push("The ratios are not all equal, so the triangles are not similar. One pair of sides is out of proportion.");
    return { answer: "Not similar", steps, similar: false };
  }

  const nums = m.labels.map((_, i) => parseNum(raws[i]));
  if (nums.some((v) => v === null)) return { error: `Fill in all ${nums.length} numbers.` };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 6 or 2.4 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };

  if (mode === "side") {
    const [p1, p2, x1] = nums;
    const k = p2 / p1;
    const x2 = x1 * k;
    steps.push(`Scale factor from triangle 1 to triangle 2: $k = \\dfrac{${tnum(p2)}}{${tnum(p1)}} ${val(k)}$${k < 1 ? " (less than 1, so triangle 2 is smaller)" : k > 1 ? " (more than 1, so triangle 2 is bigger)" : " (the triangles are the same size, so they are congruent)"}`);
    steps.push(`Multiply the other side by the scale factor: $${tnum(x1)} \\times ${kTex(p2, p1, k)} ${val(x2)}${u}$`);
    steps.push(`Check the ratios match: $\\dfrac{${tnum(p2)}}{${tnum(p1)}} = \\dfrac{${isExact(x2, 4) ? tnum(x2) : fixed(x2, 2)}}{${tnum(x1)}}$${isExact(x2, 4) ? " ✓" : " (approximately, because of rounding)"}`);
    return { answer: `Missing side ${valPlain(x2)}${uP}`, steps, x: x2, k };
  }

  if (mode === "shadow") {
    const [h1, s1, s2] = nums;
    const k = s2 / s1;
    const h2 = h1 * k;
    steps.push("The sun’s rays hit both objects at the same angle and both stand at right angles to flat ground, so the two triangles (height, shadow, ray) are similar (AAA)");
    steps.push(`Scale factor from the shadows: $k = \\dfrac{${tnum(s2)}}{${tnum(s1)}} ${val(k)}$`);
    steps.push(`Height of the object: $${tnum(h1)} \\times ${kTex(s2, s1, k)} ${val(h2)}${u}$`);
    return { answer: `Height ${valPlain(h2)}${uP}`, steps, x: h2, k };
  }

  // Parallel line: triangle ADE sits inside ABC with DE ∥ BC.
  const [ad, db, de] = nums;
  const ab = ad + db;
  const k = ab / ad;
  const bc = de * k;
  steps.push("Because $DE \\parallel BC$, the corresponding angles match, so $\\triangle ADE \\sim \\triangle ABC$ (AAA)");
  steps.push(`The whole side of the big triangle is $AB = AD + DB = ${tnum(ad)} + ${tnum(db)} = ${tnum(ab)}${u}$ (not just $DB$)`);
  steps.push(`Scale factor from small to big: $k = \\dfrac{AB}{AD} = \\dfrac{${tnum(ab)}}{${tnum(ad)}} ${val(k)}$`);
  steps.push(`$BC = DE \\times k = ${tnum(de)} \\times ${kTex(ab, ad, k)} ${val(bc)}${u}$`);
  return { answer: `BC ${valPlain(bc)}${uP}`, steps, x: bc, k };
}
