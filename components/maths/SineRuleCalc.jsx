"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./sine-rule-engine";
import { trackEvent } from "@/lib/analytics";

// Sine rule calculator with working: a missing side from a side and its
// opposite angle plus one more angle, or a missing angle from a side, its
// opposite angle and one more side (with the ambiguous case). Logic lives in
// sine-rule-engine.js.

export default function SineRuleCalc({ placement = "sine_rule_calc" }) {
  const [mode, setMode] = useState("side");
  const [vals, setVals] = useState(MODES.side.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("side", MODES.side.start, "cm"));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `sine_rule_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Sine rule calculator">
      <svg className="mx-tri" viewBox="0 0 240 170" role="img" aria-label="Triangle ABC. Side a is opposite angle A, side b is opposite angle B, and side c is opposite angle C">
        <polygon points="30,140 210,140 150,30" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 140 A28 28 0 0 0 53 124" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="14" y="156">A</text>
        <text x="214" y="156">B</text>
        <text x="146" y="22">C</text>
        <text x="186" y="82">a</text>
        <text x="74" y="78">b</text>
        <text x="116" y="160">c</text>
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
      <p className="mx-calc__hint">Angles are in degrees. Side a must be opposite angle A. Sides are rounded to 2 decimal places and angles to 1 decimal place, with full accuracy kept in between.</p>
    </form>
  );
}
