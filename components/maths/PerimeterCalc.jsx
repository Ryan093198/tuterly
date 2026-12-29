"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solvePerimeter, MODES, UNITS, START } from "./perimeter-engine";
import { trackEvent } from "@/lib/analytics";

// Perimeter calculator: rectangles and squares, triangles, regular polygons,
// any shape from its side lengths, and missing sides, with the working.
// Logic (and the tests' entry point) lives in perimeter-engine.js.

const FIELDS = {
  rectangle: [["l", "Length", "14"], ["w", "Width", "9.5"]],
  triangle: [["a", "Side a", "7"], ["b", "Side b", "8"], ["c", "Side c", "10"]],
  regular: [["n", "Number of sides", "6", "numeric"], ["s", "Side length", "4.5"]],
  sides: [["list", "Side lengths, separated by commas", "12, 10, 5, 4, 7, 6", "text"]],
  rectmiss: [["p", "Perimeter", "56"], ["side", "Side you know", "17"]],
  missing: [["p2", "Perimeter", "40"], ["known", "The sides you know, separated by commas", "9, 8, 12", "text"]],
};

export default function PerimeterCalc({ placement = "perimeter_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solvePerimeter(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = solvePerimeter(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "perimeter", placement, mode: v.mode });
  }

  function pick(mode) {
    const next = { ...v, mode };
    setV(next);
    setRes(solvePerimeter(next));
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Perimeter calculator">
      <div className="mx-calc__tabs" role="group" aria-label="Shape">
        {Object.entries(MODES).map(([k, name]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={v.mode === k} onClick={() => pick(k)}>{name}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {FIELDS[v.mode].map(([k, label, ph, mode]) => (
          <label key={k}>
            {label}
            <input inputMode={mode || "decimal"} value={v[k]} onChange={set(k)} placeholder={ph} />
          </label>
        ))}
        <label>
          Units
          <select value={v.unit} onChange={set("unit")}>
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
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
      <p className="mx-calc__hint">Enter every length in the same unit. If a diagram mixes units (say metres and centimetres), convert them first.</p>
    </form>
  );
}
