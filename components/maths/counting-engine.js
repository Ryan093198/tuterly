// Counting engine for CountingCalc.jsx: factorials, permutations (nPr),
// combinations (nCr) and arrangements with repetition (n^r). Exact integer
// arithmetic with BigInt, so large answers are never rounded.

export const MODES = {
  fact: "Factorial (n!)",
  perm: "Permutations (nPr)",
  comb: "Combinations (nCr)",
  rep: "Repeats allowed (nʳ)",
};

const MAX_N = 200;
const MAX_REP_R = 40;

function factBig(n) {
  let out = 1n;
  for (let i = 2n; i <= BigInt(n); i++) out *= i;
  return out;
}

function fallingBig(n, r) {
  let out = 1n;
  for (let i = 0; i < r; i++) out *= BigInt(n - i);
  return out;
}

export function permBig(n, r) {
  return fallingBig(n, r);
}

export function combBig(n, r) {
  const k = Math.min(r, n - r);
  return fallingBig(n, k) / factBig(k);
}

// 3628800 -> "3 628 800" (plain) or "3\,628\,800" (TeX).
export function group(big, tex = false) {
  const s = big.toString();
  if (s.length <= 4) return s;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, tex ? "\\," : " ");
}

// Scientific form for very long answers: about 9.33 × 10^157.
function sci(big) {
  const s = big.toString();
  if (s.length <= 15) return null;
  let lead = (Number(s.slice(0, 6)) / 100000).toFixed(2);
  let exp = s.length - 1;
  if (lead === "10.00") { lead = "1.00"; exp += 1; }
  return { text: `about ${lead} × 10^${exp}`, tex: `\\approx ${lead} \\times 10^{${exp}}` };
}

function product(from, count) {
  // from × (from − 1) × ... for `count` factors, written out if short.
  if (count <= 0) return "1";
  if (count <= 8) {
    return Array.from({ length: count }, (_, i) => String(from - i)).join(" \\times ");
  }
  return `${from} \\times ${from - 1} \\times \\dots \\times ${from - count + 1}`;
}

function readInt(raw, name) {
  const s = String(raw ?? "").trim();
  if (!s) return { error: `Enter a value for ${name}.` };
  if (!/^-?\d+$/.test(s)) return { error: `${name} must be a whole number.` };
  const v = Number(s);
  if (v < 0) return { error: `${name} can't be negative.` };
  return { value: v };
}

function finish(big, steps, extra) {
  const s = sci(big);
  const answer = s ? `${group(big)} (${s.text})` : group(big);
  if (s) steps.push(`That is a ${big.toString().length}-digit number, $${s.tex}$.`);
  return { value: big, answer, steps, extra };
}

export function solveCounting(mode, input) {
  const nr = readInt(input.n, "n");
  if (nr.error) return { error: nr.error };
  const n = nr.value;
  if (n > MAX_N) return { error: `Keep n at ${MAX_N} or less.` };

  if (mode === "fact") {
    const big = factBig(n);
    const steps = [];
    if (n === 0) {
      steps.push("$0! = 1$ by definition. There is exactly one way to arrange nothing.");
    } else if (n === 1) {
      steps.push("$1! = 1$");
    } else {
      steps.push(`$${n}! = ${product(n, n)}$`);
      steps.push(`$${n}! = ${group(big, true)}$`);
    }
    return finish(big, steps, [`${n}! is the number of ways to arrange ${n} different objects in a row.`]);
  }

  const rr = readInt(input.r, "r");
  if (rr.error) return { error: rr.error };
  const r = rr.value;

  if (mode === "rep") {
    if (n === 0) return { error: "n must be at least 1 when choices can repeat." };
    if (r > MAX_REP_R) return { error: `Keep r at ${MAX_REP_R} or less.` };
    const big = BigInt(n) ** BigInt(r);
    const steps = [];
    if (r === 0) {
      steps.push(`$${n}^0 = 1$. Filling no places can only be done one way.`);
    } else {
      const factors = r <= 8 ? Array(r).fill(String(n)).join(" \\times ") : `${n} \\times ${n} \\times \\dots \\times ${n}`;
      steps.push(`Each of the ${r} place${r === 1 ? "" : "s"} can be any of the ${n} choices, so multiply ${n} by itself ${r} time${r === 1 ? "" : "s"}.`);
      steps.push(`$${n}^{${r}} = ${factors} = ${group(big, true)}$`);
    }
    return finish(big, steps, ["Repetition allowed, like the digits of a PIN, where 1 1 2 3 is fine."]);
  }

  if (r > n) {
    return { error: `r can't be bigger than n: you can't choose ${r} different things from only ${n}.` };
  }

  const P = permBig(n, r);
  if (mode === "perm") {
    const steps = [`$^{${n}}P_{${r}} = \\dfrac{${n}!}{(${n} - ${r})!} = \\dfrac{${n}!}{${n - r}!}$`];
    if (r === 0) {
      steps.push(`Choosing and arranging none of them can be done one way, so $^{${n}}P_{0} = 1$.`);
    } else {
      steps.push(`Everything from $${n - r}!$ down cancels, leaving the top ${r} factor${r === 1 ? "" : "s"}: $${product(n, r)}$`);
      steps.push(`$^{${n}}P_{${r}} = ${group(P, true)}$`);
    }
    return finish(P, steps, ["Order matters: first, second and third place are different, so ABC and CBA count separately."]);
  }

  if (mode === "comb") {
    const C = combBig(n, r);
    const steps = [`$^{${n}}C_{${r}} = \\dfrac{${n}!}{${r}!\\,(${n} - ${r})!} = \\dfrac{${n}!}{${r}!\\,${n - r}!}$`];
    if (r === 0 || r === n) {
      steps.push(`There is only one way to choose ${r === 0 ? "none of them" : "all of them"}, so $^{${n}}C_{${r}} = 1$.`);
    } else {
      steps.push(`First count the ordered choices: $^{${n}}P_{${r}} = ${product(n, r)} = ${group(P, true)}$`);
      steps.push(`Each group of ${r} has been counted $${r}! = ${group(factBig(r), true)}$ times (once for every order), so divide: $${group(P, true)} \\div ${group(factBig(r), true)} = ${group(C, true)}$`);
    }
    const extra = ["Order doesn't matter: a group of A, B and C is the same group as C, B, A."];
    if (r !== n - r) extra.push(`Choosing ${r} to take is the same as choosing ${n - r} to leave behind, so ${n}C${r} = ${n}C${n - r}.`);
    return finish(C, steps, extra);
  }

  return { error: "Choose what to find." };
}
