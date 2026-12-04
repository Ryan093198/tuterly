// Significant figures engine for SigFigsCalc.jsx. Two jobs: round a number to
// a chosen number of significant figures (with each step written out), and
// count the significant figures in a number. Works on the digits as a string,
// so there are no floating-point surprises (0.1 + 0.2 style), and rounds the
// school way: look at the next digit, 5 or more rounds up. Plain arithmetic,
// no AI. Kept free of imports so the logic can be tested on its own.

export const MODES = {
  round: { tab: "Round to significant figures", start: ["48372", "2"] },
  count: { tab: "Count significant figures", start: ["0.04050", ""] },
};

const PLACE = {
  9: "billions", 8: "hundred millions", 7: "ten millions", 6: "millions",
  5: "hundred thousands", 4: "ten thousands", 3: "thousands", 2: "hundreds",
  1: "tens", 0: "ones", [-1]: "tenths", [-2]: "hundredths", [-3]: "thousandths",
  [-4]: "ten-thousandths", [-5]: "hundred-thousandths", [-6]: "millionths",
};
export const placeName = (e) => PLACE[e] || `10^${e} place`;

const ORD = ["", "1st", "2nd", "3rd"];
const ord = (n) => ORD[n] || `${n}th`;

// "48372" -> { neg, digits: "48372", point: 5, text: "48372" }.
// point = how many digits sit before the decimal point.
export function parse(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,  ]/g, "").replace(/^−/, "-");
  if (!s) return { error: "Type a number." };
  const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (m[2] + (m[3] || "")).length === 0) return { error: "That doesn't look like a number. Use digits and at most one decimal point, like 0.004 381 or 52 760." };
  const int = m[2] || "";
  const frac = m[3] ?? null;
  return { neg: m[1] === "-", int, frac, hasPoint: frac !== null, digits: int + (frac || ""), point: int.length };
}

// Group whole-number digits in threes with a space once there are 5 or more
// (Australian style: 4800, 48 000).
export function group(intStr) {
  if (intStr.length < 5) return intStr;
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
function show(intStr, fracStr) {
  const i = group(intStr || "0");
  return fracStr ? `${i}.${fracStr}` : i;
}
// Write K × 10^e as a decimal string.
function compose(K, e) {
  if (e >= 0) return { int: K + "0".repeat(e), frac: "" };
  const d = -e;
  const padded = K.padStart(d + 1, "0");
  return { int: padded.slice(0, padded.length - d), frac: padded.slice(padded.length - d) };
}

export function roundSig(raw, nRaw) {
  const p = parse(raw);
  if (p.error) return { error: p.error };
  const nStr = String(nRaw ?? "").trim();
  if (!/^\d+$/.test(nStr) || Number(nStr) < 1) return { error: "Choose how many significant figures: a whole number, 1 or more." };
  const n = Number(nStr);
  if (n > 15) return { error: "Pick 15 significant figures or fewer." };
  const D = p.digits;
  const f = D.search(/[1-9]/);
  if (f < 0) return { error: "Zero has no significant figures to round. Try a number that isn't zero." };

  const sign = p.neg ? "−" : "";
  const original = sign + show(p.int, p.frac);
  const steps = [];
  const firstE = p.point - 1 - f;
  steps.push(`The first significant figure is the first digit that isn't zero: the ${D[f]} in the ${placeName(firstE)} place.${f > 0 && firstE < 0 ? " The zeros in front of it only hold the place, so they don't count." : ""}`);

  const L = f + n - 1; // index of the last digit kept
  const eL = p.point - 1 - L;
  const padded = D.padEnd(L + 2, "0");
  const keptDigits = padded.slice(f, L + 1);
  const lastDigit = padded[L];
  const decider = padded[L + 1];
  const short = L >= D.length; // the number has fewer than n significant digits

  steps.push(`Count ${n} significant figure${n === 1 ? "" : "s"} from there: ${keptDigits.split("").join(", ")}. The last one kept is the ${lastDigit} in the ${placeName(eL)} place.`);

  let K = BigInt(keptDigits);
  let e = eL;
  let carried = false;
  if (short) {
    steps.push(`The number only has ${D.length - f} significant figure${D.length - f === 1 ? "" : "s"} written, so nothing is rounded off. Add zeros after the decimal point to show ${n} significant figures.`);
  } else if (Number(decider) >= 5) {
    const before = keptDigits;
    K += 1n;
    let after = K.toString();
    carried = after.length > n;
    if (carried) {
      after = after.slice(0, -1);
      K = BigInt(after);
      e += 1;
    }
    if (lastDigit === "9") {
      steps.push(`Look at the next digit: ${decider}. It's 5 or more, so round up. The ${lastDigit} can't go up to 10, so it carries: ${before} becomes ${(BigInt(before) + 1n).toString()}.${carried ? ` That has an extra digit, so the final zero just holds a place and the answer still has ${n} significant figure${n === 1 ? "" : "s"}.` : ""}`);
    } else {
      steps.push(`Look at the next digit: ${decider}. It's 5 or more, so round the ${lastDigit} up to ${Number(lastDigit) + 1}.`);
    }
  } else {
    steps.push(`Look at the next digit: ${decider}. It's less than 5, so the ${lastDigit} stays as it is.`);
  }

  const out = compose(K.toString(), e);
  const answer = sign + show(out.int, out.frac);
  if (e > 0) {
    steps.push(`The kept digits end in the ${placeName(e)} place, so fill the places up to the decimal point with zeros. The zeros keep the number the right size: ${answer}.`);
  } else if (carried) {
    steps.push(`So the answer is ${answer}.`);
  } else if (!short) {
    const dropped = D.length - 1 - L;
    if (dropped > 0) steps.push(`Drop every digit after the ${placeName(e)} place: ${answer}.`);
  }
  if (out.frac && /0$/.test(out.frac)) {
    steps.push(`Keep the zero${/00$/.test(out.frac) ? "s" : ""} at the end of ${answer}. ${/00$/.test(out.frac) ? "They are significant: they show" : "It is significant: it shows"} the answer is accurate to ${n} significant figures.`);
  }
  if (e > 0 && /0$/.test(K.toString())) {
    steps.push(`Here some of the zeros are significant even though they look like placeholders. If you need to make that clear, write it in scientific notation.`);
  }
  return {
    answer: `${original} ≈ ${answer} (${n} s.f.)`,
    value: answer,
    steps,
    parts: short ? null : partsOf(p, f, L),
  };
}

// The original number cut into: leading zeros, kept digits, the deciding
// digit, and the rest, keeping the decimal point where it was.
function partsOf(p, f, L) {
  const out = [];
  const push = (t, ch) => {
    if (out.length && out[out.length - 1].t === t) out[out.length - 1].s += ch;
    else out.push({ t, s: ch });
  };
  if (p.neg) push("lead", "−");
  if (p.point === 0) push("lead", "0");
  for (let i = 0; i < p.digits.length; i++) {
    if (p.hasPoint && i === p.point) push("plain", ".");
    push(i < f ? "lead" : i <= L ? "kept" : i === L + 1 ? "decider" : "rest", p.digits[i]);
  }
  return out;
}

export function countSig(raw) {
  const p = parse(raw);
  if (p.error) return { error: p.error };
  const D = p.digits;
  const f = D.search(/[1-9]/);
  if (f < 0) return { error: "Zero on its own has no significant figures in school maths. Try another number." };
  let last = D.length - 1;
  while (D[last] === "0") last--;
  const core = last - f + 1; // first non-zero to last non-zero
  const trailing = D.length - 1 - last;
  const steps = [];
  const shown = (p.neg ? "−" : "") + show(p.int, p.frac);

  if (f > 0) {
    const leadZeros = D.slice(0, f);
    steps.push(`Leading zeros never count. ${leadZeros.length === 1 ? "The zero" : `The ${leadZeros.length} zeros`} before the ${D[f]} only show the place value.`);
  }
  const coreDigits = D.slice(f, last + 1);
  const captive = (coreDigits.match(/0/g) || []).length;
  steps.push(`Every digit from the first non-zero digit to the last non-zero digit counts: ${coreDigits.split("").join(", ")}. That's ${core}.${captive ? ` Zeros sandwiched between non-zero digits count too.` : ""}`);

  if (trailing === 0) {
    return { answer: `${shown} has ${core} significant figure${core === 1 ? "" : "s"}.`, min: core, max: core, steps };
  }
  if (p.hasPoint) {
    steps.push(`There ${trailing === 1 ? "is 1 zero" : `are ${trailing} zeros`} at the end and the number has a decimal point, so ${trailing === 1 ? "it counts" : "they count"}. Someone measured to that accuracy and wrote the zero${trailing === 1 ? "" : "s"} on purpose.`);
    const total = core + trailing;
    return { answer: `${shown} has ${total} significant figures.`, min: total, max: total, steps };
  }
  steps.push(`The ${trailing === 1 ? "zero" : `${trailing} zeros`} at the end of a whole number might be significant or might just hold places. You can't tell without more information, such as how it was measured or rounded.`);
  const max = core + trailing;
  return {
    answer: `${shown} has between ${core} and ${max} significant figures.`,
    min: core,
    max,
    steps: [...steps, `If it was rounded to the nearest ${group(String(10 ** trailing))}, it has ${core}. If every zero was measured, it has ${max}.`],
  };
}

export function solve(mode, vals) {
  return mode === "count" ? countSig(vals[0]) : roundSig(vals[0], vals[1]);
}
