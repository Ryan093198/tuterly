"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./sphere-volume-engine";
import { trackEvent } from "@/lib/analytics";

// Volume of a sphere calculator with working: a sphere from its radius or
// diameter, a hemisphere from its radius, or the radius from the volume.
// Logic lives in sphere-volume-engine.js.

export default function SphereVolumeCalc({ placement = "sphere_volume_calc" }) {
  const [mode, setMode] = useState("radius");
  const [val, setVal] = useState(MODES.radius.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("radius", MODES.radius.start, "cm"));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVal(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, val, unit);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `sphere_volume_${mode}`, placement });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Volume of a sphere calculator">
      <svg className="mx-tri" viewBox="0 0 220 180" role="img" aria-label="A sphere with its centre marked and the radius r drawn from the centre to the surface">
        <circle cx="110" cy="90" r="75" fill="currentColor" opacity="0.08" />
        <circle cx="110" cy="90" r="75" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M35 90 A75 20 0 0 0 185 90" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M35 90 A75 20 0 0 1 185 90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 5" />
        <line x1="110" y1="90" x2="185" y2="90" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="110" cy="90" r="3.5" fill="currentColor" />
        <text x="142" y="82">r</text>
      </svg>
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to work out?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>{m.label}<input inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} /></label>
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
      <p className="mx-calc__hint">For a volume, enter cubic units that match the length (cm³ with cm). For a bowl or dome, enter the inside radius.</p>
    </form>
  );
}
