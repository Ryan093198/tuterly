"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./sphere-surface-engine";
import { trackEvent } from "@/lib/analytics";

// Surface area of a sphere calculator with working: a sphere from its radius
// or diameter, the curved surface of a hemisphere, a solid hemisphere, or the
// radius from the surface area. Logic lives in sphere-surface-engine.js.

export default function SphereSurfaceCalc({ placement = "sphere_surface_calc" }) {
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `sphere_surface_${mode}`, placement });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Surface area of a sphere calculator">
      <svg className="mx-tri" viewBox="0 0 220 180" role="img" aria-label="A sphere with a shaded outer surface and the radius r drawn from the centre to the surface">
        <circle cx="110" cy="90" r="75" fill="currentColor" opacity="0.14" />
        <circle cx="110" cy="90" r="75" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M110 15 A30 75 0 0 0 110 165" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M110 15 A30 75 0 0 1 110 165" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 5" />
        <line x1="110" y1="90" x2="163" y2="37" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="110" cy="90" r="3.5" fill="currentColor" />
        <text x="140" y="74">r</text>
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
      <p className="mx-calc__hint">For a surface area, enter square units that match the length (cm² with cm). An open bowl or dome is the curved surface only; a solid half ball also has its flat circle.</p>
    </form>
  );
}
