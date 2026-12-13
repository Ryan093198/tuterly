"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./percentage-error-engine";
import { trackEvent } from "@/lib/analytics";

// Percentage error calculator with working: measured vs actual, a reading
// from a scale with a known smallest unit, or a measurement given as
// value ± error. Logic lives in percentage-error-engine.js.

export default function PercentageErrorCalc({ placement = "percentage_error_calc" }) {
  const [mode, setMode] = useState("ma");
  const [vals, setVals] = useState(MODES.ma.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("ma", MODES.ma.start, "cm"));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setUnit(k === "pm" ? "g" : "cm");
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals, unit);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `percentage_error_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Percentage error calculator">
      <div className="mx-calc__tabs" role="group" aria-label="What do you know?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>{m.labels[0]}<input inputMode="decimal" value={vals[0]} onChange={set(0)} /></label>
        <label>{m.labels[1]}<input inputMode="decimal" value={vals[1]} onChange={set(1)} /></label>
        <label>Units (optional)<input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="cm, g, mL…" /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Use the same units for both numbers. Percentages are rounded to 2 decimal places.</p>
    </form>
  );
}
