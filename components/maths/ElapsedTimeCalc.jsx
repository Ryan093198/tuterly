"use client";

import { useState } from "react";
import "./maths.css";
import { solve, MODES } from "./elapsed-time-engine";
import { trackEvent } from "@/lib/analytics";

// Elapsed time calculator with working: the time between two times
// (crossing midnight if needed), the finishing time after a duration, or
// the starting time before one. Logic lives in elapsed-time-engine.js.

const LABELS = {
  between: ["Starting time", "Finishing time"],
  add: ["Starting time", "Hours", "Minutes"],
  sub: ["Finishing time", "Hours", "Minutes"],
};

export default function ElapsedTimeCalc({ placement = "elapsed_time_calc" }) {
  const [mode, setMode] = useState("between");
  const [vals, setVals] = useState(MODES.between.start);
  const [res, setRes] = useState(() => solve("between", MODES.between.start));
  const labels = LABELS[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `elapsed_time_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Elapsed time calculator">
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to find?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className={`mx-calc__row${mode === "between" ? " mx-calc__row--pair" : ""}`}>
        {labels.map((l, i) => (
          <label key={l}>
            {l}
            <input value={vals[i] ?? ""} onChange={set(i)} inputMode={i === 0 || mode === "between" ? "text" : "numeric"} placeholder={i === 0 || mode === "between" ? "9:45 am or 14:20" : "0"} />
          </label>
        ))}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          {res.extra?.map((x, i) => <p key={i} className="mx-calc__hint">{x}</p>)}
        </div>
      )}
      <p className="mx-calc__hint">Type 12-hour times with am or pm (9:45 am, 2pm) or 24-hour times (14:20 or 1420). If the finishing time is earlier in the day than the starting time, the calculator counts on past midnight.</p>
    </form>
  );
}
