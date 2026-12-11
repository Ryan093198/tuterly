"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./rhombus-kite-engine";
import { trackEvent } from "@/lib/analytics";

// Area of a rhombus or kite calculator with working: the area from the
// diagonals, a missing diagonal, and a rhombus's side, perimeter and height
// from its diagonals. Logic lives in rhombus-kite-engine.js.

export default function RhombusKiteCalc({ placement = "rhombus_kite_calc" }) {
  const [mode, setMode] = useState("area");
  const [vals, setVals] = useState(MODES.area.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("area", MODES.area.start, "cm"));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals, unit);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `rhombus_kite_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Area of a rhombus or kite calculator">
      <svg className="mx-tri" viewBox="0 0 260 150" role="img" aria-label="A rhombus on the left and a kite on the right, each with its two diagonals drawn as dashed lines crossing at right angles, labelled d1 and d2">
        <polygon points="65,12 115,75 65,138 15,75" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="65" y1="12" x2="65" y2="138" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="15" y1="75" x2="115" y2="75" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <polygon points="195,12 240,50 195,138 150,50" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="195" y1="12" x2="195" y2="138" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="150" y1="50" x2="240" y2="50" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <text x="70" y="112" fontSize="14">d₁</text>
        <text x="88" y="70" fontSize="14">d₂</text>
        <text x="200" y="100" fontSize="14">d₁</text>
        <text x="208" y="68" fontSize="14">d₂</text>
      </svg>
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to find?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {m.labels.map((lab, i) => (
          <label key={`${mode}-${i}`}>{lab}<input inputMode="decimal" value={vals[i] ?? ""} onChange={set(i)} /></label>
        ))}
        <label>Units (optional)<input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="cm, m…" /></label>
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
      <p className="mx-calc__hint">Use the full length of each diagonal, from corner to corner, in the same units. If you measured from the centre, double it first.</p>
    </form>
  );
}
