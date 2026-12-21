// Surface area of a prism engine for PrismSurfaceCalc.jsx. Five jobs: a
// closed rectangular prism (2lw + 2lh + 2wh), an open-top box with no lid
// (lw + 2lh + 2wh), a right-angled triangular prism from the two shorter
// sides of the triangle (Pythagoras finds the third side), any prism from
// the area and perimeter of its cross-section (S = 2A + Pl), and working
// back to the missing height of a rectangular prism from its surface area.
// Plain arithmetic, no AI. Kept free of imports so the logic can be tested
// on its own.

export const MODES = {
  rect: { tab: "Rectangular prism", labels: ["Length (l)", "Width (w)", "Height (h)"], start: ["8", "5", "3"] },
  open: { tab: "Open box (no lid)", labels: ["Length (l)", "Width (w)", "Height (h)"], start: ["60", "30", "40"] },
  rtri: { tab: "Right-angled triangular prism", labels: ["Triangle side (a)", "Triangle side (b)", "Prism length (l)"], start: ["6", "8", "15"] },
  any: { tab: "Any prism (A and P)", labels: ["Cross-section area (A)", "Cross-section perimeter (P)", "Prism length (l)"], start: ["36", "28", "10"] },
  findH: { tab: "Find the height", labels: ["Surface area (S)", "Length (l)", "Width (w)"], start: ["248", "10", "4"] },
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
// Thousands separated with commas: 12000 -> 12,000 (decimals kept).
function group(s) {
  const [i, d] = s.split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return d ? `${g}.${d}` : g;
}
const num = (x) => group(fmt(x, 4)); // plain text
const t = (x) => group(fmt(x, 4)).replace(/,/g, "{,}"); // inside LaTeX
const eqT = (x) => (isExact(x, 2) ? `= ${t(x)}` : `\\approx ${group(fixed(x, 2)).replace(/,/g, "{,}")}`);
const eqP = (x) => (isExact(x, 2) ? `= ${num(x)}` : `≈ ${group(fixed(x, 2))}`);

export function solve(mode, raws, unitRaw = "") {
  const m = MODES[mode];
  if (!m) return { error: "Pick what you want to work out." };
  const nums = m.labels.map((_, i) => parseNum(raws[i]));
  if (nums.some((v) => v === null)) return { error: `Fill in all ${m.labels.length} numbers.` };
  if (nums.some((v) => Number.isNaN(v))) return { error: "Enter numbers only, like 5 or 7.5 (put the units in the units box)." };
  if (nums.some((v) => v <= 0)) return { error: "Lengths and areas have to be greater than 0." };
  if (nums.some((v) => v > 1e9)) return { error: "That number is too big for this calculator." };
  const unit = String(unitRaw).trim().slice(0, 6);
  const u = unit ? `\\text{ ${unit}}` : "";
  const u2 = unit ? `\\text{ ${unit}}^2` : "";
  const uP = unit ? ` ${unit}` : "";
  const u2P = unit ? ` ${unit}²` : "";
  const steps = [];

  if (mode === "rect") {
    const [l, w, h] = nums;
    const lw = l * w, lh = l * h, wh = w * h;
    const S = 2 * (lw + lh + wh);
    steps.push("A rectangular prism has 6 faces in 3 matching pairs: top and bottom, front and back, and the two ends. $S = 2lw + 2lh + 2wh$");
    steps.push(`Top and bottom: $l \\times w = ${t(l)} \\times ${t(w)} = ${t(lw)}$, so $2 \\times ${t(lw)} = ${t(2 * lw)}$`);
    steps.push(`Front and back: $l \\times h = ${t(l)} \\times ${t(h)} = ${t(lh)}$, so $2 \\times ${t(lh)} = ${t(2 * lh)}$`);
    steps.push(`The two ends: $w \\times h = ${t(w)} \\times ${t(h)} = ${t(wh)}$, so $2 \\times ${t(wh)} = ${t(2 * wh)}$`);
    steps.push(`Add the six faces: $S = ${t(2 * lw)} + ${t(2 * lh)} + ${t(2 * wh)} ${eqT(S)}${u2}$`);
    return { answer: `S ${eqP(S)}${u2P}`, steps, S };
  }

  if (mode === "open") {
    const [l, w, h] = nums;
    const lw = l * w, lh = l * h, wh = w * h;
    const S = lw + 2 * lh + 2 * wh;
    steps.push("An open box has no lid, so it has 5 faces: the base, the front and back, and the two ends. $S = lw + 2lh + 2wh$");
    steps.push(`Base only (no lid): $l \\times w = ${t(l)} \\times ${t(w)} = ${t(lw)}$`);
    steps.push(`Front and back: $2 \\times ${t(l)} \\times ${t(h)} = ${t(2 * lh)}$`);
    steps.push(`The two ends: $2 \\times ${t(w)} \\times ${t(h)} = ${t(2 * wh)}$`);
    steps.push(`Add the five faces: $S = ${t(lw)} + ${t(2 * lh)} + ${t(2 * wh)} ${eqT(S)}${u2}$`);
    steps.push(`With a lid as well, add another $${t(lw)}$ to get $${t(S + lw)}$.`);
    return { answer: `S ${eqP(S)}${u2P}`, steps, S };
  }

  if (mode === "rtri") {
    const [a, b, l] = nums;
    const c2 = a * a + b * b;
    const c = Math.sqrt(c2);
    const cTidy = isExact(c, 4);
    const cT = cTidy ? t(c) : fixed(c, 4);
    const A = (a * b) / 2;
    const P = a + b + c;
    const S = 2 * A + P * l;
    steps.push("Faces: 2 right-angled triangles (the ends) and 3 rectangles, one for each side of the triangle. Enter the two sides that make the right angle.");
    steps.push(`Third side (the hypotenuse) by Pythagoras: $c = \\sqrt{${t(a)}^2 + ${t(b)}^2} = \\sqrt{${t(c2)}} ${cTidy ? "=" : "\\approx"} ${cT}${u}$`);
    steps.push(`Two triangles: $2 \\times \\tfrac{1}{2} \\times ${t(a)} \\times ${t(b)} = ${t(2 * A)}$`);
    steps.push(`Three rectangles: $${t(a)} \\times ${t(l)} + ${t(b)} \\times ${t(l)} + ${cT} \\times ${t(l)} ${cTidy ? "=" : "\\approx"} ${cTidy ? t(P * l) : fixed(P * l, 4)}$`);
    steps.push(`Add them: $S ${eqT(S)}${u2}$${cTidy ? "" : " (using the full value of $c$)"}`);
    steps.push(`Shortcut check: $S = 2A + Pl = 2 \\times ${t(A)} + ${cTidy ? t(P) : fixed(P, 4)} \\times ${t(l)} ${eqT(S)}$ ✓`);
    return { answer: `S ${eqP(S)}${u2P}`, steps, S, c };
  }

  if (mode === "any") {
    const [A, P, l] = nums;
    const S = 2 * A + P * l;
    steps.push("Every prism has two matching ends (the cross-sections) plus a band of rectangles around the sides. Unrolled, that band is a rectangle $P$ long and $l$ wide. $S = 2A + Pl$");
    steps.push(`The two ends: $2A = 2 \\times ${t(A)} = ${t(2 * A)}$`);
    steps.push(`The sides: $Pl = ${t(P)} \\times ${t(l)} = ${t(P * l)}$`);
    steps.push(`Add them: $S = ${t(2 * A)} + ${t(P * l)} ${eqT(S)}${u2}$`);
    return { answer: `S ${eqP(S)}${u2P}`, steps, S };
  }

  // findH: rectangular prism, missing height from S, l and w.
  const [S, l, w] = nums;
  const top = 2 * l * w;
  if (S <= top + 1e-9) {
    return { error: `A surface area of ${num(S)} is too small: the top and bottom alone (2 × ${num(l)} × ${num(w)}) already make ${num(top)}. Check the numbers.` };
  }
  const h = (S - top) / (2 * (l + w));
  steps.push("Start from $S = 2lw + 2lh + 2wh$ and factorise the faces that contain $h$: $S = 2lw + 2h(l + w)$");
  steps.push(`Top and bottom: $2 \\times ${t(l)} \\times ${t(w)} = ${t(top)}$`);
  steps.push(`Take them away: $${t(S)} - ${t(top)} = ${t(S - top)}$. This is the four side faces, $2h(l + w)$.`);
  steps.push(`Divide by $2(l + w) = 2 \\times ${t(l + w)} = ${t(2 * (l + w))}$: $h = \\dfrac{${t(S - top)}}{${t(2 * (l + w))}} ${eqT(h)}${u}$`);
  const hr = Number(fixed(h, 2));
  const back = 2 * (l * w + l * hr + w * hr);
  steps.push(`Check: $2(${t(l)} \\times ${t(w)} + ${t(l)} \\times ${fmt(hr, 2)} + ${t(w)} \\times ${fmt(hr, 2)}) ${eqT(back)}$${isExact(h, 2) ? " ✓" : `, close to $${t(S)}$ (the difference is rounding)`}`);
  return { answer: `h ${eqP(h)}${uP}`, steps, h };
}
