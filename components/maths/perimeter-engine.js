// Perimeter engine for PerimeterCalc.jsx. Five jobs: rectangle, triangle,
// regular polygon, any shape from a list of side lengths, and a missing side
// from the perimeter and the other sides. Lengths are worked as exact
// decimals (scaled to whole numbers) so 0.1 + 0.2 comes out as 0.3.
// Kept free of imports so the logic can be tested on its own.

export const MODES = {
  rectangle: "Rectangle or square",
  triangle: "Triangle",
  regular: "Regular polygon",
  sides: "Any shape (list the sides)",
  rectmiss: "Missing side of a rectangle",
  missing: "Missing side of any shape",
};

export const UNITS = ["mm", "cm", "m", "km"];

export const START = {
  mode: "rectangle",
  unit: "cm",
  l: "14",
  w: "9.5",
  a: "7",
  b: "8",
  c: "10",
  n: "6",
  s: "4.5",
  list: "12, 10, 5, 4, 7, 6",
  p: "56",
  side: "17",
  known: "9, 8, 12",
  p2: "40",
};

const POLY = { 3: "equilateral triangle", 4: "square", 5: "regular pentagon", 6: "regular hexagon", 7: "regular heptagon", 8: "regular octagon", 9: "regular nonagon", 10: "regular decagon", 12: "regular dodecagon" };

// A positive decimal as { v: scaled integer, k: decimal places }. null if empty, NaN if not a number.
function num(raw) {
  const s = String(raw ?? "").trim().replace(/,/g, "");
  if (!s) return null;
  if (!/^\d*\.?\d+$/.test(s) && !/^\d+\.$/.test(s)) return NaN;
  const t = s.endsWith(".") ? s.slice(0, -1) : s;
  const k = (t.split(".")[1] || "").length;
  if (k > 6) return NaN;
  return { v: Math.round(Number(t) * 10 ** k), k };
}
const scaleTo = (x, k) => x.v * 10 ** (k - x.k);
const str = (v, k) => {
  const neg = v < 0;
  let s = String(Math.abs(v)).padStart(k + 1, "0");
  if (k) s = `${s.slice(0, -k)}.${s.slice(-k)}`.replace(/\.?0+$/, "");
  return (neg ? "-" : "") + s;
};
const n2s = (x) => str(x.v, x.k);

function sumTex(xs, unit) {
  const k = Math.max(...xs.map((x) => x.k));
  const total = xs.reduce((s, x) => s + scaleTo(x, k), 0);
  return { k, total, text: `$${xs.map(n2s).join(" + ")} = ${str(total, k)}$ ${unit}` };
}

function readList(raw) {
  const parts = String(raw ?? "").split(/[,;\s]+/).filter(Boolean);
  const out = [];
  for (const p of parts) {
    const x = num(p);
    if (x === null || Number.isNaN(x)) return NaN;
    out.push(x);
  }
  return out;
}

export function solvePerimeter(v) {
  const m = v?.mode;
  if (!MODES[m]) return { error: "Pick a shape." };
  const unit = UNITS.includes(v.unit) ? v.unit : "cm";
  const need = (raw, name) => {
    const x = num(raw);
    if (x === null) return { error: `Enter the ${name}.` };
    if (Number.isNaN(x)) return { error: `The ${name} must be a positive number, like 7 or 4.5.` };
    if (x.v === 0) return { error: `The ${name} has to be more than 0.` };
    if (x.v / 10 ** x.k > 1e9) return { error: `The ${name} is too big for this calculator.` };
    return x;
  };
  const steps = [];

  if (m === "rectangle") {
    const l = need(v.l, "length");
    if (l.error) return l;
    const w = need(v.w, "width");
    if (w.error) return w;
    const k = Math.max(l.k, w.k);
    const half = scaleTo(l, k) + scaleTo(w, k);
    const p = 2 * half;
    if (l.v * 10 ** (k - l.k) === w.v * 10 ** (k - w.k)) {
      steps.push(`All four sides are $${n2s(l)}$ ${unit}, so it’s a square: $P = 4s$.`);
      steps.push(`$P = 4 \\times ${n2s(l)} = ${str(p, k)}$ ${unit}`);
    } else {
      steps.push("A rectangle has two lengths and two widths: $P = 2(l + w)$.");
      steps.push(`Add one length and one width: $${n2s(l)} + ${n2s(w)} = ${str(half, k)}$ ${unit}`);
      steps.push(`Double it: $2 \\times ${str(half, k)} = ${str(p, k)}$ ${unit}`);
    }
    return { answer: `Perimeter = ${str(p, k)} ${unit}`, steps };
  }

  if (m === "triangle") {
    const xs = [];
    for (const [key, name] of [["a", "first side"], ["b", "second side"], ["c", "third side"]]) {
      const x = need(v[key], name);
      if (x.error) return x;
      xs.push(x);
    }
    const k = Math.max(...xs.map((x) => x.k));
    const sc = xs.map((x) => scaleTo(x, k)).sort((a, b) => a - b);
    if (sc[0] + sc[1] <= sc[2]) {
      return { error: `Those sides can’t make a triangle: the two shorter sides add to ${str(sc[0] + sc[1], k)}, which isn’t more than the longest side, ${str(sc[2], k)}.` };
    }
    const s = sumTex(xs, unit);
    steps.push("The perimeter of a triangle is the sum of its three sides: $P = a + b + c$.");
    steps.push(s.text);
    const eq = new Set(sc).size;
    steps.push(eq === 1 ? "All three sides are equal, so it’s equilateral (you could also do 3 × one side)." : eq === 2 ? "Two sides are equal, so it’s isosceles." : "All three sides are different, so it’s scalene.");
    return { answer: `Perimeter = ${str(s.total, s.k)} ${unit}`, steps };
  }

  if (m === "regular") {
    const nRaw = String(v.n ?? "").trim();
    if (!nRaw) return { error: "Enter the number of sides." };
    if (!/^\d+$/.test(nRaw)) return { error: "The number of sides must be a whole number, like 6." };
    const n = Number(nRaw);
    if (n < 3) return { error: "A polygon needs at least 3 sides." };
    if (n > 1000) return { error: "Keep the number of sides to 1000 or fewer." };
    const s = need(v.s, "side length");
    if (s.error) return s;
    const p = n * s.v;
    steps.push(`A ${POLY[n] || `regular ${n}-sided polygon`} has ${n} equal sides, so $P = n \\times s$.`);
    steps.push(`$P = ${n} \\times ${n2s(s)} = ${str(p, s.k)}$ ${unit}`);
    return { answer: `Perimeter = ${str(p, s.k)} ${unit}`, steps };
  }

  if (m === "sides") {
    const xs = readList(v.list);
    if (Number.isNaN(xs)) return { error: "List the side lengths as positive numbers separated by commas, like 12, 10, 5, 4." };
    if (xs.length < 3) return { error: "Enter at least 3 side lengths." };
    if (xs.length > 40) return { error: "Keep it to 40 sides or fewer." };
    if (xs.some((x) => x.v === 0)) return { error: "Every side has to be longer than 0." };
    const k = Math.max(...xs.map((x) => x.k));
    const sc = xs.map((x) => scaleTo(x, k));
    const longest = Math.max(...sc);
    if (2 * longest >= sc.reduce((a, b) => a + b, 0)) {
      return { error: "Those sides can’t close up into a shape: the longest side must be shorter than all the others added together." };
    }
    const s = sumTex(xs, unit);
    steps.push("Perimeter is the total distance around the outside, so add every side once.");
    steps.push(s.text);
    steps.push(`Tip: tick each side on the diagram as you add it, so none is missed or counted twice (${xs.length} sides here).`);
    return { answer: `Perimeter = ${str(s.total, s.k)} ${unit}`, steps };
  }

  if (m === "rectmiss") {
    const p = need(v.p, "perimeter");
    if (p.error) return p;
    const l = need(v.side, "side you know");
    if (l.error) return l;
    const k = Math.max(p.k, l.k);
    const P = scaleTo(p, k), L = scaleTo(l, k);
    const k2 = k + 1; // room for one more decimal place when halving
    const half = (P * 10) / 2, rest = half - L * 10;
    if (rest <= 0) return { error: `Half the perimeter is ${str(half, k2)} ${unit}, which isn’t more than the side you know, so no rectangle fits. Check the numbers.` };
    steps.push("A rectangle’s perimeter is two lengths plus two widths, so half the perimeter is one length plus one width.");
    steps.push(`Half the perimeter: $${n2s(p)} \\div 2 = ${str(half, k2)}$ ${unit}`);
    steps.push(`Take away the side you know: $${str(half, k2)} - ${n2s(l)} = ${str(rest, k2)}$ ${unit}`);
    steps.push(`Check: $2(${n2s(l)} + ${str(rest, k2)}) = ${n2s(p)}$ ✓`);
    return { answer: `Other side = ${str(rest, k2)} ${unit}`, steps };
  }

  // missing side of any shape
  const p = need(v.p2, "perimeter");
  if (p.error) return p;
  const xs = readList(v.known);
  if (Number.isNaN(xs) || !xs.length) return { error: "List the sides you know, separated by commas, like 17, 17, 11." };
  if (xs.length < 2) return { error: "Enter at least 2 known sides (the shape needs at least 3 sides in all)." };
  if (xs.some((x) => x.v === 0)) return { error: "Every known side has to be longer than 0." };
  const k = Math.max(p.k, ...xs.map((x) => x.k));
  const known = xs.reduce((s, x) => s + scaleTo(x, k), 0);
  const miss = scaleTo(p, k) - known;
  if (miss <= 0) return { error: `The known sides already add to ${str(known, k)} ${unit}, which is at least the perimeter, so there’s nothing left for the missing side.` };
  const all = [...xs.map((x) => scaleTo(x, k)), miss];
  if (2 * Math.max(...all) >= scaleTo(p, k)) {
    return { error: `The missing side would be ${str(miss, k)} ${unit}, but then one side is as long as all the others together, so the shape can’t close up. Check the numbers.` };
  }
  const s = sumTex(xs, unit);
  steps.push(`Add the sides you know: ${s.text}`);
  steps.push(`Take that from the perimeter: $${n2s(p)} - ${str(known, k)} = ${str(miss, k)}$ ${unit}`);
  steps.push(`Check: $${xs.map(n2s).join(" + ")} + ${str(miss, k)} = ${n2s(p)}$ ✓`);
  return { answer: `Missing side = ${str(miss, k)} ${unit}`, steps };
}
