"use client";

import { useState } from "react";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./round-dp-engine";
import { trackEvent } from "@/lib/analytics";

// Decimal places rounder and 5 cent cash rounder, with working. Logic lives
// in round-dp-engine.js (string-based, so no floating-point errors).

const PART_STYLE = {
  kept: { fontWeight: 700, background: "rgba(37, 99, 235, 0.14)", borderRadius: 4, padding: "0 1px" },
  decider: { fontWeight: 700, textDecoration: "underline", textDecorationThickness: 3, textUnderlineOffset: 5 },
  rest: { opacity: 0.45 },
};

export default function RoundDecimalsCalc({ placement = "round_dp_calc" }) {
  const [mode, setMode] = useState("dp");
  const [vals, setVals] = useState(MODES.dp.start);
  const [res, setRes] = useState(() => solve("dp", MODES.dp.start));

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `round_dp_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Rounding decimals calculator">
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to do?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {mode === "dp" ? (
          <>
            <label>Number<input inputMode="decimal" value={vals[0]} onChange={set(0)} placeholder="e.g. 3.0962" /></label>
            <label>Decimal places<input inputMode="numeric" value={vals[1]} onChange={set(1)} placeholder="0 = whole number" /></label>
          </>
        ) : (
          <label>Total in dollars<input inputMode="decimal" value={vals[0]} onChange={set(0)} placeholder="e.g. 24.62" /></label>
        )}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          {res.parts && (
            <>
              <p style={{ fontSize: "1.6rem", letterSpacing: "0.04em", margin: "0.25rem 0 0.5rem", overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums" }}>
                {res.parts.map((p, i) => <span key={i} style={PART_STYLE[p.t]}>{p.s}</span>)}
              </p>
              <p className="mx-calc__hint" style={{ marginTop: 0 }}>Shaded: the digits kept. Underlined: the digit that decides whether to round up.</p>
            </>
          )}
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">
        {mode === "dp"
          ? "Use 0 decimal places for the nearest whole number, 2 for the nearest cent. Rounding follows the school rule: 5 or more rounds up."
          : "Enter the whole bill in dollars and cents. Only cash payments are rounded; cards are charged the exact amount."}
      </p>
    </form>
  );
}
