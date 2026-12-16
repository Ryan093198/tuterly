"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./circle-equation-engine";
import CirclePlot from "./CirclePlot";
import { trackEvent } from "@/lib/analytics";

// Equation of a circle checker: from the centre and radius, the expanded
// equation, or the centre and a point, it gives the equation, the graph and
// the working, and it tests whether a point is inside, on or outside. Logic
// lives in circle-equation-engine.js.

export default function CircleEquationCalc({ placement = "circle_equation_calc" }) {
  const [mode, setMode] = useState("cr");
  const [v, setV] = useState(MODES.cr.start);
  const [res, setRes] = useState(() => solve("cr", MODES.cr.start));
  const set = (i) => (e) => setV((old) => old.map((x, j) => (j === i ? e.target.value : x)));

  function pick(k) {
    setMode(k);
    setV(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `circle_equation_${mode}`, placement });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Equation of a circle checker">
      <div className="mx-calc__tabs" role="group" aria-label="What do you know about the circle?">
        {Object.entries(MODES).map(([k, x]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{x.tab}</button>
        ))}
      </div>
      <div className={`mx-calc__row${MODES[mode].fields.length === 4 ? " mx-calc__row--pair" : ""}`}>
        {MODES[mode].fields.map((f, i) => (
          <label key={f}>{f}<input value={v[i]} onChange={set(i)} autoComplete="off" /></label>
        ))}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Check the circle</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          {!res.none && (
            <CirclePlot h={res.h} k={res.k} r={res.r} points={res.points} radiusTo={res.radiusTo} label={`Graph of the circle ${res.equation} with centre ${res.centre} and radius ${res.radius}`} />
          )}
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">{MODES[mode].hint} Decimals like 1.5 and fractions like 2/3 work too.</p>
    </form>
  );
}
