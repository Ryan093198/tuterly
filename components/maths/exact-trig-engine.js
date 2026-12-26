// Exact trig values engine for ExactTrigCalc.jsx.
// Looks up sin, cos or tan of 0°, 30°, 45°, 60° or 90° with the working from
// the special triangles, and (optionally) checks a typed answer such as
// "sqrt3/2", "1/√2" or "0.866". Answers are compared as numbers, so any
// equivalent exact form is accepted; decimals are flagged as approximations.

export const RATIOS = ["sin", "cos", "tan"];
export const ANGLES = [0, 30, 45, 60, 90];

const R2 = Math.SQRT2;
const R3 = Math.sqrt(3);

// tex: the usual exact form. alt: the other common form, if there is one.
// irrational: whether the value needs a surd (so a decimal is only approximate).
const TABLE = {
  sin: {
    0: { tex: "0", value: 0 },
    30: { tex: "\\dfrac{1}{2}", value: 0.5 },
    45: { tex: "\\dfrac{\\sqrt{2}}{2}", alt: "\\dfrac{1}{\\sqrt{2}}", value: R2 / 2, irrational: true },
    60: { tex: "\\dfrac{\\sqrt{3}}{2}", value: R3 / 2, irrational: true },
    90: { tex: "1", value: 1 },
  },
  cos: {
    0: { tex: "1", value: 1 },
    30: { tex: "\\dfrac{\\sqrt{3}}{2}", value: R3 / 2, irrational: true },
    45: { tex: "\\dfrac{\\sqrt{2}}{2}", alt: "\\dfrac{1}{\\sqrt{2}}", value: R2 / 2, irrational: true },
    60: { tex: "\\dfrac{1}{2}", value: 0.5 },
    90: { tex: "0", value: 0 },
  },
  tan: {
    0: { tex: "0", value: 0 },
    30: { tex: "\\dfrac{\\sqrt{3}}{3}", alt: "\\dfrac{1}{\\sqrt{3}}", value: R3 / 3, irrational: true },
    45: { tex: "1", value: 1 },
    60: { tex: "\\sqrt{3}", value: R3, irrational: true },
    90: { tex: "\\text{undefined}", value: null },
  },
};

export function exact(ratio, angle) {
  return TABLE[ratio]?.[angle] ?? null;
}

const NAMES = { sin: "opposite", cos: "adjacent", tan: "opposite" };
const BOTTOM = { sin: "hypotenuse", cos: "hypotenuse", tan: "adjacent" };

// The two special triangles, labelled from the angle asked about.
function sides(angle) {
  if (angle === 45) return { opp: "1", adj: "1", hyp: "\\sqrt{2}" };
  if (angle === 30) return { opp: "1", adj: "\\sqrt{3}", hyp: "2" };
  return { opp: "\\sqrt{3}", adj: "1", hyp: "2" }; // 60
}

function working(ratio, angle) {
  const e = TABLE[ratio][angle];
  const steps = [];
  if (angle === 0 || angle === 90) {
    const [x, y] = angle === 0 ? [1, 0] : [0, 1];
    steps.push(`A right-angled triangle can't have a second angle of $${angle}°$, so use the unit circle instead. The point at $${angle}°$ is $(${x}, ${y})$, and that point is $(\\cos ${angle}°, \\sin ${angle}°)$.`);
    if (ratio === "sin") steps.push(`$\\sin ${angle}° = ${y}$, the $y$-coordinate.`);
    if (ratio === "cos") steps.push(`$\\cos ${angle}° = ${x}$, the $x$-coordinate.`);
    if (ratio === "tan") {
      steps.push(`$\\tan ${angle}° = \\dfrac{\\sin ${angle}°}{\\cos ${angle}°} = \\dfrac{${y}}{${x}}$`);
      steps.push(angle === 0 ? "$\\dfrac{0}{1} = 0$" : "You can't divide by $0$, so $\\tan 90°$ is undefined. On a calculator it gives an error.");
    }
    return steps;
  }
  const s = sides(angle);
  if (angle === 45) {
    steps.push("Use the $45°$ triangle: a right-angled isosceles triangle with both shorter sides $1$. By Pythagoras the hypotenuse is $\\sqrt{1^2 + 1^2} = \\sqrt{2}$.");
  } else {
    steps.push("Use the triangle with angles $30°$, $60°$ and $90°$: cut an equilateral triangle of side $2$ in half. The halves have sides $1$ and $2$, and by Pythagoras the third side is $\\sqrt{2^2 - 1^2} = \\sqrt{3}$.");
    steps.push(`The shortest side ($1$) is opposite the smallest angle ($30°$), and $\\sqrt{3}$ is opposite $60°$.`);
  }
  steps.push(`From the $${angle}°$ angle: opposite $= ${s.opp}$, adjacent $= ${s.adj}$, hypotenuse $= ${s.hyp}$.`);
  const top = ratio === "cos" ? s.adj : s.opp;
  const bottom = ratio === "tan" ? s.adj : s.hyp;
  const raw = bottom === "1" ? top : `\\dfrac{${top}}{${bottom}}`;
  steps.push(`$\\${ratio} ${angle}° = \\dfrac{\\text{${NAMES[ratio]}}}{\\text{${BOTTOM[ratio]}}} = ${raw}$`);
  if (e.alt) {
    const root = angle === 45 ? "2" : "3";
    steps.push(`Rationalise the denominator by multiplying top and bottom by $\\sqrt{${root}}$: $${e.alt} = \\dfrac{\\sqrt{${root}}}{${root}}$. Both forms are exact and both are accepted.`);
  }
  return steps;
}

// ---- A small, safe parser for typed answers (no eval) ----
// Supports numbers, + - * / × ÷, brackets, √ or sqrt or r for square root,
// and implicit multiplication such as 2√3.
function tokenise(src) {
  const s = src
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/\u2212/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/sqrt|root|√|r/g, "√");
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const t = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(t)) return null;
      out.push({ k: "n", v: Number(t), dec: t.includes(".") });
      i = j;
    } else if ("+-*/()√".includes(c)) {
      out.push({ k: c });
      i++;
    } else return null;
  }
  return out;
}

function parse(tokens) {
  let p = 0;
  let decimal = false;
  const peek = () => tokens[p];
  const eat = (k) => (tokens[p]?.k === k ? tokens[p++] : null);

  function expr() {
    let v = term();
    while (peek() && (peek().k === "+" || peek().k === "-")) {
      const op = tokens[p++].k;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function term() {
    let v = unary();
    for (;;) {
      const t = peek();
      if (!t) break;
      if (t.k === "*" || t.k === "/") {
        p++;
        const r = unary();
        v = t.k === "*" ? v * r : v / r;
      } else if (t.k === "n" || t.k === "√" || t.k === "(") {
        v *= unary(); // implicit multiplication, as in 2√3
      } else break;
    }
    return v;
  }
  function unary() {
    if (eat("-")) return -unary();
    if (eat("+")) return unary();
    return primary();
  }
  function primary() {
    const t = peek();
    if (!t) throw new Error("end");
    if (t.k === "n") {
      p++;
      if (t.dec) decimal = true;
      return t.v;
    }
    if (eat("(")) {
      const v = expr();
      if (!eat(")")) throw new Error("bracket");
      return v;
    }
    if (eat("√")) {
      const v = primary();
      if (v < 0) throw new Error("neg root");
      return Math.sqrt(v);
    }
    throw new Error("token");
  }

  const v = expr();
  if (p !== tokens.length) throw new Error("trailing");
  return { value: v, decimal };
}

export function readAnswer(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  if (/^(undefined|undef|und|not defined|none|error|infinity|∞)$/i.test(s)) return { undefined: true };
  const tokens = tokenise(s);
  if (!tokens || !tokens.length) return { error: true };
  try {
    const r = parse(tokens);
    if (!Number.isFinite(r.value)) return { undefined: true };
    return r;
  } catch {
    return { error: true };
  }
}

const close = (a, b, tol = 1e-9) => Math.abs(a - b) < tol;

// Which table entries a value matches, e.g. ["\\sin 30°", "\\cos 60°"].
function matches(value) {
  const out = [];
  for (const r of RATIOS) {
    for (const a of ANGLES) {
      const e = TABLE[r][a];
      if (e.value !== null && close(e.value, value)) out.push(`\\${r} ${a}°`);
    }
  }
  return out;
}

/**
 * Exact value of ratio(angle), with the working, and a verdict on `answer`
 * if one was typed.
 * @param {string} ratio "sin" | "cos" | "tan"
 * @param {number|string} angleRaw 0, 30, 45, 60 or 90
 * @param {string} answer optional typed answer
 */
export function check(ratio, angleRaw, answer = "") {
  const angle = Number(angleRaw);
  const e = exact(ratio, angle);
  if (!e) return { error: "Choose sin, cos or tan and an angle of 0°, 30°, 45°, 60° or 90°." };

  const label = `\\${ratio} ${angle}°`;
  const result = {
    answer: `$${label} = ${e.tex}$${e.alt ? ` (also written $${e.alt}$)` : ""}`,
    steps: working(ratio, angle),
    value: e.value,
    verdict: null,
    note: "",
  };
  if (e.value !== null && e.irrational) result.steps.push(`As a decimal, $${label} \\approx ${e.value.toFixed(4)}$, but the exact value is the surd.`);

  const typed = readAnswer(answer);
  if (!typed) return result;
  if (typed.error) {
    result.verdict = "unread";
    result.note = "I couldn't read that answer. Type it like sqrt3/2, 1/sqrt2, 1/2 or undefined.";
    return result;
  }

  if (e.value === null) {
    if (typed.undefined) {
      result.verdict = "correct";
      result.note = "Correct. tan 90° is undefined, because cos 90° = 0 and you can't divide by 0.";
    } else {
      result.verdict = "wrong";
      result.note = "Not quite. tan 90° has no value: it is undefined, because tan 90° = sin 90° ÷ cos 90° = 1 ÷ 0.";
    }
    return result;
  }
  if (typed.undefined) {
    result.verdict = "wrong";
    result.note = `Not quite. Only tan 90° is undefined here. $${label} = ${e.tex}$.`;
    return result;
  }

  const v = typed.value;
  if (close(v, e.value)) {
    if (typed.decimal && e.irrational) {
      result.verdict = "approx";
      result.note = `That decimal is close, but it isn't exact. The exact value is $${e.tex}$.`;
    } else {
      result.verdict = "correct";
      result.note = `Correct: $${label} = ${e.tex}$${e.alt ? `, which is the same as $${e.alt}$` : ""}.`;
    }
    return result;
  }
  if (close(v, e.value, 0.005)) {
    result.verdict = "approx";
    result.note = `That decimal is close, but it isn't exact. The exact value is $${e.tex}$.`;
    return result;
  }

  result.verdict = "wrong";
  const m = matches(v);
  if (e.value !== 0 && close(v, 1 / e.value)) {
    result.note = `Not quite. Your answer is the ratio upside down. Check which side goes on the bottom: for ${ratio} it is the ${BOTTOM[ratio]}.`;
  } else if (m.length) {
    result.note = `Not quite. Your answer is the value of $${m.join("$ and $")}$, not $${label}$. ${angle === 30 || angle === 60 ? "In the triangle with angles 30°, 60° and 90°, the side of length 1 is opposite the 30° angle." : "Check which side is opposite and which is adjacent."}`;
  } else {
    result.note = `Not quite. $${label} = ${e.tex}$. Have a look at the working below.`;
  }
  return result;
}
