// Square and cube root checker engine for RootsCalc.jsx. For a number n it
// says whether n is a perfect square (or cube), gives the exact root when it
// is, and otherwise finds the two whole numbers the root lies between and
// which one it is closer to, with a 2 decimal place estimate. For whole
// numbers it also shows the prime factorisation, since a whole number is a
// perfect square exactly when every prime power is even (a perfect cube
// when every power is a multiple of 3). Decimals like 0.49 are checked
// exactly by scaling to a whole number. Plain arithmetic, no AI. Kept free of
// imports so the logic can be tested on its own.

export const MODES = {
  sq: { tab: "Square root", label: "Number", start: "50", word: "square", sym: "\\sqrt" },
  cb: { tab: "Cube root", label: "Number", start: "100", word: "cube", sym: "\\sqrt[3]" },
};



// Exact integer root of a non-negative BigInt, or null if not exact.
function exactIntRoot(N, k) {
  if (N < 0n) return null;
  if (N < 2n) return N;
  let r = BigInt(Math.round(Number(N) ** (1 / k)));
  for (const c of [r - 1n, r, r + 1n]) {
    if (c >= 0n && c ** BigInt(k) === N) return c;
  }
  return null;
}

// "0.49" -> { N: 49n, d: 2 }, "-125" -> { N: -125n, d: 0 }
function toScaled(s) {
  const m = /^(-?)(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (m[2] === "" && (m[3] ?? "") === "")) return null;
  const frac = (m[3] ?? "").replace(/0+$/, "");
  const N = BigInt((m[1] || "") + ((m[2] || "0") + frac).replace(/^0+(?=\d)/, ""));
  return { N, d: frac.length };
}

function fmtScaled(R, d) {
  const neg = R < 0n;
  let s = (neg ? -R : R).toString();
  if (d > 0) {
    s = s.padStart(d + 1, "0");
    s = `${s.slice(0, -d)}.${s.slice(-d)}`.replace(/\.?0+$/, "");
  }
  return (neg ? "-" : "") + s;
}

export function primeFactors(n) {
  const out = [];
  let m = n;
  for (let p = 2; p * p <= m; p += p === 2 ? 1 : 2) {
    let e = 0;
    while (m % p === 0) {
      m /= p;
      e += 1;
    }
    if (e) out.push([p, e]);
  }
  if (m > 1) out.push([m, 1]);
  return out;
}

const pf = (fs) => fs.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(" \\times ");

export function fmt2(x) {
  return (Math.round(x * 100) / 100).toFixed(2);
}

export function solve(mode, raw) {
  const M = MODES[mode];
  if (!M) return { error: "Pick square root or cube root." };
  const s = String(raw ?? "").trim().replace(/,/g, "").replace(/\s+/g, "").replace(/^\+/, "").replace(/^−/, "-");
  if (!s) return { error: "Type a number first." };
  const sc = toScaled(s);
  if (!sc) return { error: "Enter a number only, like 50, 0.49 or -27." };
  const n = Number(s);
  if (Math.abs(n) > 1e10) return { error: "That number is too big for this checker." };
  if (sc.d > 8) return { error: "Use 8 decimal places or fewer." };
  const k = mode === "sq" ? 2 : 3;
  if (k === 2 && n < 0) {
    return {
      error: `There is no real square root of ${s}. Any number times itself is positive or 0, so a negative number has no square root (in Years 7 to 10). Cube roots of negatives do exist: try the cube root tab.`,
    };
  }
  const steps = [];
  const neg = n < 0;
  const sym = M.sym;
  const shown = s;
  const absShown = s.replace(/^-/, "");
  const root = (x) => (x.startsWith("-") ? `(${x})` : x);

  // Exact check: scale so the number of decimal places is a multiple of k.
  let { N, d } = sc;
  while (d % k !== 0) {
    N *= 10n;
    d += 1;
  }
  const absN = N < 0n ? -N : N;
  const R = exactIntRoot(absN, k);
  const isWholeInput = sc.d === 0;

  if (R !== null) {
    const rootStr = fmtScaled(neg ? -R : R, d / k);
    const rootTex = rootStr;
    const prod = Array(k).fill(rootStr.startsWith("-") ? `(${rootTex})` : rootTex).join(" \\times ");
    steps.push(`Look for a number that multiplies by itself${k === 3 ? " three times" : ""} to give $${shown}$.`);
    steps.push(`$${prod} = ${shown}$`);
    if (isWholeInput && !neg && n >= 4 && n <= 1e9) {
      const fs = primeFactors(n);
      const half = fs.map(([p, e]) => [p, e / k]);
      steps.push(`Check with prime factors: $${n} = ${pf(fs)}$. Every power is ${k === 2 ? "even" : "a multiple of 3"}, so ${k === 2 ? "halve each one" : "divide each one by 3"}: $${pf(half)} = ${rootTex}$`);
    } else if (neg) {
      steps.push(`A negative number times itself three times stays negative, so the cube root of a negative number is negative.`);
    } else if (!isWholeInput) {
      steps.push(`With decimals, the root has ${k === 2 ? "half" : "a third of"} the decimal places: $${shown}$ has ${d} decimal place${d === 1 ? "" : "s"} (counting any zero needed), so the root has ${d / k}.`);
    }
    steps.push(`So $${sym}{${shown}} = ${rootTex}$, and $${shown}$ is a perfect ${M.word}${isWholeInput ? "" : " (of a decimal)"}.`);
    return { answer: `${k === 2 ? "√" : "∛"}${root(s)} = ${rootStr} exactly`, steps, exact: true, root: Number(rootStr), perfect: true };
  }

  // Not exact: bound it between consecutive whole numbers.
  const a = Math.abs(n);
  const r = a ** (1 / k);
  let lo = Math.floor(r + 1e-12);
  while ((lo + 1) ** k <= a) lo += 1;
  while (lo ** k > a) lo -= 1;
  const hi = lo + 1;
  const val = neg ? -r : r;
  steps.push(`$${shown}$ is not a perfect ${M.word}, so its ${M.word} root is not a whole number${isWholeInput ? "" : " or a tidy decimal"}.`);
  if (!neg) {
    steps.push(`Find the perfect ${M.word}s either side: $${lo}^{${k}} = ${lo ** k}$ and $${hi}^{${k}} = ${hi ** k}$.`);
    steps.push(`$${lo ** k} < ${shown} < ${hi ** k}$, so $${lo} < ${sym}{${shown}} < ${hi}$.`);
  } else {
    steps.push(`Work with $${absShown}$ first: $${lo}^{${k}} = ${lo ** k}$ and $${hi}^{${k}} = ${hi ** k}$, so $${lo} < ${sym}{${absShown}} < ${hi}$.`);
    steps.push(`The cube root of a negative number is negative, so $-${hi} < ${sym}{${shown}} < -${lo}$.`);
  }
  const closer = r - lo < hi - r ? lo : hi;
  const nearTxt = neg ? `-${closer}` : `${closer}`;
  if (Math.abs(r - (lo + 0.5)) > 0.005) {
    steps.push(`It is closer to $${nearTxt}$, because $${lo}.5^{${k}} = ${fmtNum((lo + 0.5) ** k)}$ and $${absShown}$ is ${a < (lo + 0.5) ** k ? "below" : "above"} that.`);
  }
  steps.push(`With a calculator: $${sym}{${shown}} \\approx ${fmt2(val)}$ (2 decimal places).`);
  if (k === 2 && isWholeInput && a <= 1e9 && a >= 4) {
    const fs = primeFactors(a);
    const odd = fs.filter(([, e]) => e % 2 === 1).map(([p]) => p);
    steps.push(`Why it isn't a perfect square: $${a} = ${pf(fs)}$, and ${odd.length === 1 ? `the power of $${odd[0]}$ is` : `the powers of $${odd.join(", ")}$ are`} odd.`);
  }
  return {
    answer: `${k === 2 ? "√" : "∛"}${root(s)} is between ${neg ? `-${hi} and -${lo}` : `${lo} and ${hi}`}, about ${fmt2(val)}`,
    steps,
    exact: false,
    lo: neg ? -hi : lo,
    hi: neg ? -lo : hi,
    approx: Number(fmt2(val)),
    closer: neg ? -closer : closer,
    perfect: false,
  };
}

function fmtNum(x) {
  return String(Math.round(x * 1e6) / 1e6);
}
