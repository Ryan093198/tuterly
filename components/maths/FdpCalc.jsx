"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./fdp-engine";
import { trackEvent } from "@/lib/analytics";

// Fractions, decimals and percentages converter with working: fraction (or
// mixed number) to decimal and percentage with recurring decimals shown by
// a bar, decimal (including recurring, typed as 0.1(6)) to a fraction, and
// percentage to fraction and decimal. Logic lives in fdp-engine.js.

export default function FdpCalc({ placement = "fdp_calc" }) {
  const [mode, setMode] = useState("fraction");
  const [val, setVal] = useState(MODES.fraction.start);
  const [res, setRes] = useState(() => solve("fraction", MODES.fraction.start));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `fdp_${mode}`, placement });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Fractions, decimals and percentages converter">
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to convert?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label key={mode}>{m.label}<input inputMode="text" autoComplete="off" value={val} onChange={(e) => setVal(e.target.value)} /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Convert and show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" style={{ overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: stepHtml(res.answer) }} />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} style={{ overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">{m.hint}</p>
    </form>
  );
}
