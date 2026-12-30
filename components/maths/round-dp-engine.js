// Rounding engine for RoundDecimalsCalc.jsx. Two jobs: round a number to a
// chosen number of decimal places (0 means the nearest whole number), with
// each step written out, and round a cash total to the nearest 5 cents the
// way Australian shops do. Works on the digits as a string, so there are no
// floating-point surprises, and rounds the school way: look at the next
// digit, 5 or more rounds up. Plain arithmetic, no AI, no imports, so the
// logic can be tested on its own.

export const MODES = {
  dp: { tab: "Round to decimal places", start: ["12.4867", "2"] },
  cash: { tab: "Round cash to 5 cents", start: ["17.83", ""] },
};

const PLACE = {
  4: "ten thousands", 3: "thousands", 2: "hundreds", 1: "tens", 0: "ones",
  [-1]: "tenths", [-2]: "hundredths", [-3]: "thousandths", [-4]: "ten-thousandths",
  [-5]: "hundred-thousandths", [-6]: "millionths",
};
export const placeName = (e) => PLACE[e] || (e > 0 ? `10^${e} place` : `${-e}th decimal place`);

// "−12.48" -> { neg: true, int: "12", frac: "48", digits: "1248", point: 2 }
export function parse(raw) {
  const s = String(raw ?? "").trim().replace(/[\s,\u00a0\u202f$]/g, "").replace(/^−/, "-");
  if (!s) return { error: "Type a number." };
  const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (m[2] + (m[3] || "")).length === 0) return { error: "That doesn't look like a number. Use digits and at most one decimal point, like 12.4867." };
  const int = (m[2] || "0").replace(/^0+(?=\d)/, "");
  const frac = m[3] ?? "";
  return { neg: m[1] === "-", int, frac, digits: int + frac, point: int.length };
}

function group(intStr) {
  if (intStr.length < 5) return intStr;
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
const show = (int, frac) => (frac ? `${group(int || "0")}.${frac}` : group(int || "0"));

// K × 10^(−n) as { int, frac } strings.
function compose(K, n) {
  if (n === 0) return { int: K, frac: "" };
  const padded = K.padStart(n + 1, "0");
  return { int: padded.slice(0, padded.length - n), frac: padded.slice(padded.length - n) };
}

export function roundDp(raw, nRaw) {
  const p = parse(raw);
  if (p.error) return { error: p.error };
  const nStr = String(nRaw ?? "").trim();
  if (!/^\d+$/.test(nStr)) return { error: "Choose how many decimal places: 0 for the nearest whole number, or 1, 2, 3 and so on." };
  const n = Number(nStr);
  if (n > 10) return { error: "Pick 10 decimal places or fewer." };

  const original = (p.neg ? "−" : "") + show(p.int, p.frac);
  const steps = [];
  const lastE = -n;
  const L = p.point - 1 + n; // index of the last digit kept
  const lastDigit = p.digits[L] ?? "0";

  if (n === 0) {
    steps.push(`Rounding to the nearest whole number means keeping no digits after the decimal point. The last digit kept is the ones digit, ${lastDigit}.`);
  } else {
    steps.push(`Rounding to ${n} decimal place${n === 1 ? "" : "s"} means keeping ${n} digit${n === 1 ? "" : "s"} after the decimal point. The last digit kept is the ${lastDigit} in the ${placeName(lastE)} place.`);
  }

  if (p.frac.length <= n) {
    const padded = p.frac.padEnd(n, "0");
    const answer = (p.neg && /[1-9]/.test(p.digits) ? "−" : "") + show(p.int, padded);
    if (p.frac.length === n) steps.push(`The number already has exactly ${n} decimal place${n === 1 ? "" : "s"}, so nothing changes.`);
    else steps.push(`There are no digits after the ${n === 0 ? "ones" : placeName(lastE)} place to round off. ${n > p.frac.length ? `Add zero${n - p.frac.length === 1 ? "" : "s"} on the end to show ${n} decimal places: ${answer}.` : ""}`.trim());
    return { answer: `${original} = ${answer} (${n === 0 ? "nearest whole number" : `${n} d.p.`})`, value: answer, steps, parts: null };
  }

  const decider = p.digits[L + 1];
  let K = BigInt(p.digits.slice(0, L + 1) || "0");
  if (Number(decider) >= 5) {
    const before = p.digits.slice(0, L + 1);
    K += 1n;
    if (lastDigit === "9") {
      const after = K.toString();
      // Show only the digits that change in the carry, e.g. 2.996 -> 2.99 becomes 3.00.
      const b = compose(before.replace(/^0+(?=\d)/, ""), n);
      const a = compose(after, n);
      steps.push(`Look at the next digit: ${decider} in the ${placeName(lastE - 1)} place. It's 5 or more, so round up. The ${lastDigit} can't go up to 10, so it becomes 0 and 1 carries to the digit on its left, exactly like adding: ${show(b.int, b.frac)} becomes ${show(a.int, a.frac)}.`);
    } else {
      steps.push(`Look at the next digit: ${decider} in the ${placeName(lastE - 1)} place. It's 5 or more, so round the ${lastDigit} up to ${Number(lastDigit) + 1}.`);
    }
  } else {
    steps.push(`Look at the next digit: ${decider} in the ${placeName(lastE - 1)} place. It's less than 5, so the ${lastDigit} stays as it is.`);
  }

  const out = compose(K.toString(), n);
  const isZero = K === 0n;
  const answer = (p.neg && !isZero ? "−" : "") + show(out.int, out.frac);
  steps.push(n === 0 ? `Drop the decimal point and every digit after it: ${answer}.` : `Drop every digit after the ${placeName(lastE)} place. Don't replace them with zeros after the decimal point: ${answer}.`);
  if (out.frac && /0$/.test(out.frac)) {
    steps.push(`Keep the zero${/00$/.test(out.frac) ? "s" : ""} at the end of ${answer}. ${n} decimal places means ${n} digit${n === 1 ? "" : "s"} after the point, even when ${/00$/.test(out.frac) ? "they are" : "it is"} zero.`);
  }
  if (p.neg && !isZero) steps.push("For a negative number, round the digits exactly as if it were positive, then keep the minus sign.");
  if (p.neg && isZero) steps.push("The number is so close to zero that it rounds to zero, which has no sign.");

  return {
    answer: `${original} ≈ ${answer} (${n === 0 ? "nearest whole number" : `${n} d.p.`})`,
    value: answer,
    steps,
    parts: partsOf(p, L),
  };
}

// The original number cut into kept digits, the deciding digit and the rest.
function partsOf(p, L) {
  const out = [];
  const push = (t, ch) => {
    if (out.length && out[out.length - 1].t === t) out[out.length - 1].s += ch;
    else out.push({ t, s: ch });
  };
  if (p.neg) push("kept", "−");
  for (let i = 0; i < p.digits.length; i++) {
    if (p.frac && i === p.point) push(i <= L ? "kept" : "rest", ".");
    push(i <= L ? "kept" : i === L + 1 ? "decider" : "rest", p.digits[i]);
  }
  return out;
}

// Australian cash rounding: the total is rounded to the nearest 5 cents.
// Cents ending in 1 or 2 round down to 0, 3 or 4 up to 5, 6 or 7 down to 5,
// 8 or 9 up to the next 10.
export function roundCash(raw) {
  const p = parse(raw);
  if (p.error) return { error: p.error };
  if (p.neg) return { error: "Type the amount to pay as a positive number of dollars, like 17.83." };
  if (p.frac.length > 2) return { error: "Type dollars and cents with at most 2 decimal places, like 17.83. Round to the nearest cent first if you need to." };
  const cents = Number(p.int) * 100 + Number(p.frac.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents)) return { error: "That amount is too large." };
  const money = (c) => `$${group(String(Math.floor(c / 100)))}.${String(c % 100).padStart(2, "0")}`;
  const last = cents % 10;
  const r = cents % 5;
  const steps = [`The total is ${money(cents)}. Australia has had no 1 or 2 cent coins since 1992, so shops round a cash total to the nearest 5 cents. Look at the last digit of the cents: ${last}.`];
  let to = cents;
  if (r === 0) {
    steps.push(`It ends in ${last}, which is already a multiple of 5 cents, so nothing changes.`);
  } else if (r <= 2) {
    to = cents - r;
    steps.push(`A last digit of ${last} is ${r} cent${r === 1 ? "" : "s"} above ${to % 10}, and ${5 - r} below ${(to % 10) + 5}. It's closer to ${to % 10}, so round down by ${r} cent${r === 1 ? "" : "s"}.`);
  } else {
    to = cents + (5 - r);
    steps.push(`A last digit of ${last} is ${5 - r} cent${5 - r === 1 ? "" : "s"} below ${to % 10 === 0 ? 10 : to % 10}, and ${r} above ${last - r}. It's closer to ${to % 10 === 0 ? 10 : to % 10}, so round up by ${5 - r} cent${5 - r === 1 ? "" : "s"}.`);
  }
  steps.push(`Pay ${money(to)} in cash. Card payments are charged the exact amount, ${money(cents)}, and the rounding applies to the whole bill, not to each item.`);
  return { answer: `${money(cents)} → ${money(to)} in cash`, value: money(to), steps, parts: null };
}

export function solve(mode, vals) {
  return mode === "cash" ? roundCash(vals[0]) : roundDp(vals[0], vals[1]);
}
