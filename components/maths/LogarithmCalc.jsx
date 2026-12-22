"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./logarithm-engine";
import { trackEvent } from "@/lib/analytics";

// Logarithm calculator with working: evaluate log_b(x), find the number x
// from the base and the logarithm, or find the base. Each answer shows the
// index form it comes from. Logic lives in logarithm-engine.js.

export default function LogarithmCalc({ placement = "logarithm_calc" }) {
  const [mode, setMode] = useState("evaluate");
  const [vals, setVals] = useState(MODES.evaluate.start);
  const [res, setRes] = useState(() => solve("evaluate", MODES.evaluate.start));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `logarithm_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Logarithm calculator">
      <div className="mx-formula" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stepHtml("$\\log_b x = y \\iff b^{y} = x$") }} />
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to find?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {m.labels.map((lab, i) => (
          <label key={`${mode}-${i}`}>{lab}<input inputMode="text" value={vals[i] ?? ""} onChange={set(i)} /></label>
        ))}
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
      <p className="mx-calc__hint">You can type fractions such as 1/8. The base must be positive and not 1, and you can only take the log of a positive number.</p>
    </form>
  );
}
