"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./similar-triangles-engine";
import { trackEvent } from "@/lib/analytics";

// Similar triangles calculator with working: a missing side from one
// matching pair, a height from shadows, a triangle cut by a parallel line,
// and an SSS similarity check. Logic lives in similar-triangles-engine.js.

const START_UNIT = { side: "cm", shadow: "m", parallel: "cm", check: "" };

function Diagram({ mode }) {
  if (mode === "parallel") {
    return (
      <svg className="mx-tri" viewBox="0 0 240 160" role="img" aria-label="Triangle ABC with A at the top. Point D is on side AB and point E is on side AC, and the line DE is parallel to the base BC">
        <polygon points="120,15 20,140 220,140" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <line x1="72" y1="75" x2="168" y2="75" stroke="currentColor" strokeWidth="3" />
        <text x="114" y="12">A</text>
        <text x="6" y="152">B</text>
        <text x="224" y="152">C</text>
        <text x="56" y="76">D</text>
        <text x="172" y="76">E</text>
      </svg>
    );
  }
  if (mode === "shadow") {
    return (
      <svg className="mx-tri" viewBox="0 0 240 160" role="img" aria-label="A short stick and a tall tree on flat ground, each with a shadow, and parallel sun rays making two similar right-angled triangles">
        <line x1="10" y1="140" x2="230" y2="140" stroke="currentColor" strokeWidth="2" />
        <line x1="30" y1="140" x2="30" y2="105" stroke="currentColor" strokeWidth="4" />
        <line x1="30" y1="105" x2="62" y2="140" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="110" y1="140" x2="110" y2="30" stroke="currentColor" strokeWidth="4" />
        <line x1="110" y1="30" x2="210" y2="140" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        <text x="14" y="125">h₁</text>
        <text x="38" y="155">s₁</text>
        <text x="90" y="88">h₂</text>
        <text x="150" y="155">s₂</text>
      </svg>
    );
  }
  return (
    <svg className="mx-tri" viewBox="0 0 240 160" role="img" aria-label="A small triangle and a larger triangle with the same shape, with matching sides marked">
      <polygon points="20,130 80,130 35,90" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="105,140 225,140 135,60" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <text x="40" y="150">1</text>
      <text x="158" y="157">2</text>
    </svg>
  );
}

export default function SimilarTrianglesCalc({ placement = "similar_triangles_calc" }) {
  const [mode, setMode] = useState("side");
  const [vals, setVals] = useState(MODES.side.start);
  const [unit, setUnit] = useState("cm");
  const [res, setRes] = useState(() => solve("side", MODES.side.start, "cm"));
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
    if (!r.error) trackEvent?.("calculator_use", { calculator: `similar_triangles_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Similar triangles calculator">
      <Diagram mode={mode} />
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to find?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {m.labels.map((lab, i) => (
          <label key={`${mode}-${i}`}>{lab}<input inputMode={mode === "check" ? "text" : "decimal"} value={vals[i] ?? ""} onChange={set(i)} /></label>
        ))}
        {mode !== "check" && (
          <label>Units (optional)<input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="cm, m…" /></label>
        )}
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
      <p className="mx-calc__hint">Matching sides sit opposite equal angles. Use the same units for every length.</p>
    </form>
  );
}
