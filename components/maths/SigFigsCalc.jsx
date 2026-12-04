"use client";

import { useState } from "react";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./sig-figs-engine";
import { trackEvent } from "@/lib/analytics";

// Significant figures rounder and counter with working. Logic lives in
// sig-figs-engine.js (string-based, so no floating-point errors).

const PART_STYLE = {
  lead: { opacity: 0.45 },
  kept: { fontWeight: 700, background: "rgba(37, 99, 235, 0.14)", borderRadius: 4, padding: "0 1px" },
  decider: { fontWeight: 700, textDecoration: "underline", textDecorationThickness: 3, textUnderlineOffset: 5 },
  rest: { opacity: 0.45 },
  plain: {},
};

export default function SigFigsCalc({ placement = "sig_figs_calc" }) {
  const [mode, setMode] = useState("round");
  const [vals, setVals] = useState(MODES.round.start);
  const [res, setRes] = useState(() => solve("round", MODES.round.start));

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `sig_figs_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Significant figures calculator">
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to do?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>Number<input inputMode="decimal" value={vals[0]} onChange={set(0)} placeholder="e.g. 0.004381" /></label>
        {mode === "round" && (
          <label>Significant figures<input inputMode="numeric" value={vals[1]} onChange={set(1)} placeholder="e.g. 2" /></label>
        )}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          {res.parts && (
            <p style={{ fontSize: "1.6rem", letterSpacing: "0.04em", margin: "0.25rem 0 0.5rem", overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums" }}>
              {res.parts.map((p, i) => <span key={i} style={PART_STYLE[p.t]}>{p.s}</span>)}
            </p>
          )}
          {res.parts && (
            <p className="mx-calc__hint" style={{ marginTop: 0 }}>Shaded: the digits kept. Underlined: the digit that decides whether to round up.</p>
          )}
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Spaces and commas in the number are fine. Rounding follows the school rule: 5 or more rounds up.</p>
    </form>
  );
}
