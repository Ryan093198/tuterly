"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./roots-engine";
import { trackEvent } from "@/lib/analytics";

// Square and cube root checker with working: is it a perfect square or cube,
// the exact root if so, otherwise the two whole numbers it lies between and a
// 2 decimal place estimate. Logic lives in roots-engine.js.

export default function RootsCalc({ placement = "roots_calc" }) {
  const [mode, setMode] = useState("sq");
  const [val, setVal] = useState(MODES.sq.start);
  const [res, setRes] = useState(() => solve("sq", MODES.sq.start));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVal(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, val);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `roots_${mode}`, placement });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Square root and cube root checker">
      <div className="mx-calc__tabs" role="group" aria-label="Which root?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>{m.label}<input inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Check it</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Try a whole number, a decimal like 0.49, or a negative number for a cube root. Estimates are rounded to 2 decimal places.</p>
    </form>
  );
}
