"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, val, MODES } from "./line-graph-engine";
import LinePlot from "./LinePlot";
import { trackEvent } from "@/lib/analytics";

// Straight line graph checker: from y = mx + c, ax + by = c, a gradient and a
// point, or two points, it gives the equation, intercepts, a sketch and the
// working. Logic lives in line-graph-engine.js.

export default function LineGraphCalc({ placement = "line_graph_calc" }) {
  const [mode, setMode] = useState("mc");
  const [v, setV] = useState(MODES.mc.start);
  const [res, setRes] = useState(() => solve("mc", MODES.mc.start));
  const set = (i) => (e) => setV((old) => old.map((x, j) => (j === i ? e.target.value : x)));

  function pick(k) {
    setMode(k);
    setV(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `line_graph_${mode}`, placement });
  }

  // Mark both intercepts and any points that were typed in.
  const marks = res && !res.error
    ? [
        ...res.points.filter((p) => mode !== "mc" && mode !== "abc" ? true : p.x === 0),
        ...(res.xInt && !res.vertical ? [{ x: val(res.xInt), y: 0, label: `(${fracText(res.xInt)}, 0)` }] : []),
        ...(res.second && (mode === "mc" || mode === "abc") && !res.yInt.n ? [res.points[res.points.length - 1]] : []),
      ]
    : [];

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Straight line graph checker">
      <div className="mx-calc__tabs" role="group" aria-label="What do you know about the line?">
        {Object.entries(MODES).map(([k, x]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{x.tab}</button>
        ))}
      </div>
      <div className={`mx-calc__row${MODES[mode].fields.length % 2 === 0 ? " mx-calc__row--pair" : ""}`}>
        {MODES[mode].fields.map((f, i) => (
          <label key={f}>{f}<input value={v[i]} onChange={set(i)} autoComplete="off" /></label>
        ))}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the graph</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <LinePlot
            m={res.vertical ? 0 : val(res.m)}
            c={res.vertical ? 0 : val(res.c)}
            vertical={res.vertical ? val(res.k) : null}
            points={marks}
            label={`Graph of the line ${res.equation}`}
          />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Whole numbers, decimals like 1.5 and fractions like 2/3 all work. Sketch the line yourself first, then compare.</p>
    </form>
  );
}

function fracText(a) {
  return (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`).replace("-", "−");
}
