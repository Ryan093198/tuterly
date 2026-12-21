"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./prism-surface-engine";
import { trackEvent } from "@/lib/analytics";

// Surface area of a prism calculator with working: closed rectangular
// prisms, open boxes with no lid, right-angled triangular prisms, any prism
// from its cross-section area and perimeter, and the missing height of a
// rectangular prism. Logic lives in prism-surface-engine.js.

export default function PrismSurfaceCalc({ placement = "prism_surface_calc" }) {
  const [mode, setMode] = useState("rect");
  const [vals, setVals] = useState(MODES.rect.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("rect", MODES.rect.start, "cm"));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `prism_surface_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Surface area of a prism calculator">
      <svg className="mx-tri" viewBox="0 0 240 170" role="img" aria-label="A rectangular prism with its length l along the front, its width w going back and its height h up the side">
        <polygon points="30,60 150,60 150,150 30,150" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="30,60 80,25 200,25 150,60" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="150,60 200,25 200,115 150,150" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="30" y1="150" x2="80" y2="115" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="80" y1="115" x2="200" y2="115" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="80" y1="115" x2="80" y2="25" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <text x="86" y="166">l</text>
        <text x="180" y="146">w</text>
        <text x="14" y="110">h</text>
      </svg>
      <div className="mx-calc__tabs" role="group" aria-label="What kind of prism?">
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
      <p className="mx-calc__hint">Put every length in the same unit before you start. Surface area is always in square units, such as cm² or m².</p>
    </form>
  );
}
