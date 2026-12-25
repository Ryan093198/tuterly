// GST engine for GstCalc.jsx. Australian GST is 10%. Everything is worked
// in whole cents so the parts always add back to the total: adding GST
// rounds the GST to the nearest cent; removing it takes GST = total ÷ 11
// (to the nearest cent) and the price before GST is what's left.

export const MODES = {
  add: "Add GST to a price",
  remove: "Remove GST from a price",
};

const money = (cents) => {
  const neg = cents < 0;
  const c = Math.abs(cents);
  const whole = String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${neg ? "-" : ""}$${whole}.${String(c % 100).padStart(2, "0")}`;
};
// Money inside KaTeX: no raw $ (the step renderer splits on $), braced commas.
const mt = (cents) => money(cents).replace("$", "\\text{\\textdollar}").replace(/,/g, "{,}");
// A plain decimal for inside a calculation, up to 4 places.
const dec = (x) => String(Math.round(x * 1e4) / 1e4);

function cents(v) {
  const s = String(v ?? "").trim().replace(/[,$\s]/g, "");
  if (!s) return null;
  if (!/^\d*\.?\d*$/.test(s) || s === ".") return NaN;
  const [w, f = ""] = s.split(".");
  if (f.length > 2) return "dp";
  return Number(w || "0") * 100 + Number((f + "00").slice(0, 2));
}

/**
 * @param {"add"|"remove"} mode add GST to a pre-GST price, or take it out of a GST-inclusive price
 * @param {string} raw the price as typed, in dollars
 */
export function solveGst(mode, raw) {
  if (!MODES[mode]) return { error: "Choose whether to add or remove GST." };
  const c = cents(raw);
  if (c === null) return { error: "Enter a price, like 80 or 49.95." };
  if (c === "dp") return { error: "Enter the price in dollars and cents, with at most 2 decimal places." };
  if (Number.isNaN(c)) return { error: "Enter a number only, like 80 or 49.95." };
  if (c <= 0) return { error: "The price has to be more than $0." };
  if (c > 1e11) return { error: "That price is too big for this calculator." };

  const steps = [];
  let ex, gst, inc;
  if (mode === "add") {
    ex = c;
    const exact = c / 10;
    gst = Math.round(exact);
    inc = ex + gst;
    steps.push(`GST is $10\\%$ of the price before GST: $${mt(ex)} \\times 0.1 = ${exact === gst ? mt(gst) : `\\text{\\textdollar}${dec(exact / 100)}`}$.`);
    if (exact !== gst) steps.push(`Round to the nearest cent: GST $= ${mt(gst)}$.`);
    steps.push(`Add it on: $${mt(ex)} + ${mt(gst)} = ${mt(inc)}$.`);
    steps.push(`Shortcut: multiply by $1.1$ in one step, $${mt(ex)} \\times 1.1 = ${exact === gst ? mt(inc) : `\\text{\\textdollar}${dec((ex * 1.1) / 100)}`}$${exact === gst ? "" : `, which rounds to $${mt(inc)}$`}.`);
  } else {
    inc = c;
    const exact = c / 11;
    gst = Math.round(exact);
    ex = inc - gst;
    steps.push(`A GST-inclusive price is $110\\%$ of the price before GST, so the GST is $\\dfrac{10}{110} = \\dfrac{1}{11}$ of it.`);
    steps.push(`GST: $${mt(inc)} \\div 11 ${c % 11 === 0 ? "=" : "\\approx"} ${c % 11 === 0 ? mt(gst) : `\\text{\\textdollar}${dec(exact / 100)}`}$${c % 11 === 0 ? "" : `, which rounds to $${mt(gst)}$`}.`);
    steps.push(`Price before GST: $${mt(inc)} - ${mt(gst)} = ${mt(ex)}$. (Or divide by $1.1$: $${mt(inc)} \\div 1.1 ${c % 11 === 0 ? "=" : "\\approx"} ${c % 11 === 0 ? mt(ex) : `\\text{\\textdollar}${dec(inc / 1.1 / 100)}`}$.)`);
    steps.push(`Check: $${mt(ex)} + ${mt(gst)} = ${mt(inc)}$ ✓`);
  }
  return {
    steps,
    ex,
    gst,
    inc,
    exText: money(ex),
    gstText: money(gst),
    incText: money(inc),
  };
}
