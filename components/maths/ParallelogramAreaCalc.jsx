"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./parallelogram-area-engine";
import { trackEvent } from "@/lib/analytics";

// Area of a parallelogram calculator with working: the area, the missing
// height, the missing base, and the area from the slanted side and the
// overhang. Logic lives in parallelogram-area-engine.js.

const START_UNIT = { area: "cm", height: "m", base: "cm", slant: "cm" };

export default function ParallelogramAreaCalc({ placement = "parallelogram_area_calc" }) {
  const [mode, setMode] = useState("area");
  const [vals, setVals] = useState(MODES.area.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("area", MODES.area.start, "cm"));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setUnit(START_UNIT[k]);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals, unit);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `parallelogram_area_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Area of a parallelogram calculator">
      <svg className="mx-tri" viewBox="0 0 240 160" role="img" aria-label="A parallelogram leaning to the right, with the base b along the bottom, the slanted side s on the left, the overhang x along the bottom, and the perpendicular height h drawn as a dashed line">
        <polygon points="20,130 170,130 220,30 70,30" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="70" y1="30" x2="70" y2="130" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <polyline points="70,118 82,118 82,130" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="114" y="152">b</text>
        <text x="76" y="86">h</text>
        <text x="28" y="78">s</text>
        <text x="40" y="146" fontSize="13">x</text>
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
      <p className="mx-calc__hint">Use the same units for every length. The height must be at right angles to the base you use, not the slanted side.</p>
    </form>
  );
}
