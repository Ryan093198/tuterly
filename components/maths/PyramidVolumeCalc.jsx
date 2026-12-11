"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./pyramid-volume-engine";
import { trackEvent } from "@/lib/analytics";

// Volume of a pyramid calculator with working: square, rectangular and
// triangular bases, a square base with the slant height of a face, and the
// height from the volume. Logic lives in pyramid-volume-engine.js.

export default function PyramidVolumeCalc({ placement = "pyramid_volume_calc" }) {
  const [mode, setMode] = useState("square");
  const [vals, setVals] = useState(MODES.square.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("square", MODES.square.start, "cm"));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `pyramid_volume_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Volume of a pyramid calculator">
      <svg className="mx-tri" viewBox="0 0 240 170" role="img" aria-label="A square-based pyramid with its perpendicular height drawn as a dashed line from the apex down to the centre of the base, and the slant height drawn up the middle of the front face">
        <polygon points="30,140 160,140 210,105 80,105" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round" />
        <polygon points="30,140 160,140 120,20" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="160,140 210,105 120,20" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="120" y1="20" x2="120" y2="122" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="120" y1="20" x2="95" y2="140" stroke="currentColor" strokeWidth="2" />
        <polyline points="120,112 130,112 130,122" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="125" y="80">h</text>
        <text x="86" y="92">l</text>
        <text x="88" y="160">s</text>
      </svg>
      <div className="mx-calc__tabs" role="group" aria-label="What kind of pyramid?">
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
      <p className="mx-calc__hint">The height is the perpendicular height, straight down from the apex to the base. Use the same units for every length.</p>
    </form>
  );
}
