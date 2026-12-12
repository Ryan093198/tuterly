"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./cone-surface-engine";
import { trackEvent } from "@/lib/analytics";

// Surface area of a cone calculator with working: total surface area from the
// radius or diameter and the slant height, from the radius and the height,
// the curved surface of an open cone, or the slant height from the total.
// Logic lives in cone-surface-engine.js.

export default function ConeSurfaceCalc({ placement = "cone_surface_calc" }) {
  const [mode, setMode] = useState("rl");
  const [vals, setVals] = useState(MODES.rl.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("rl", MODES.rl.start, "cm"));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `cone_surface_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Surface area of a cone calculator">
      <svg className="mx-tri" viewBox="0 0 220 200" role="img" aria-label="A cone with its radius r across the circular base, its perpendicular height h from the apex to the centre of the base, and its slant height l along the sloping side">
        <path d="M110 20 L40 160 A70 20 0 0 0 180 160 Z" fill="currentColor" opacity="0.1" />
        <line x1="110" y1="20" x2="40" y2="160" stroke="currentColor" strokeWidth="3" />
        <line x1="110" y1="20" x2="180" y2="160" stroke="currentColor" strokeWidth="4" />
        <path d="M40 160 A70 20 0 0 0 180 160" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M40 160 A70 20 0 0 1 180 160" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <line x1="110" y1="20" x2="110" y2="160" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="110" y1="160" x2="180" y2="160" stroke="currentColor" strokeWidth="2" />
        <path d="M110 150 L120 150 L120 160" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="110" cy="160" r="3.5" fill="currentColor" />
        <text x="96" y="100">h</text>
        <text x="142" y="178">r</text>
        <text x="152" y="86">l</text>
      </svg>
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to work out?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>{m.labels[0]}<input inputMode="decimal" value={vals[0]} onChange={set(0)} /></label>
        <label>{m.labels[1]}<input inputMode="decimal" value={vals[1]} onChange={set(1)} /></label>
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
      <p className="mx-calc__hint">The slant height l runs along the sloping side from the tip to the edge of the base. Use the same units for every length; the answer is in square units.</p>
    </form>
  );
}
