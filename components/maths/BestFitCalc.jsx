"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES, START, tidy } from "./best-fit-engine";
import ScatterPlot from "./ScatterPlot";
import { trackEvent } from "@/lib/analytics";

// Line of best fit calculator: from a list of data (least squares) or from
// two points read off a hand-drawn line, with the graph, a prediction and
// the working. Logic lives in best-fit-engine.js.

const show = (n) => tidy(n).replace("-", "−");

export default function BestFitCalc({ placement = "best_fit_calc" }) {
  const [mode, setMode] = useState("data");
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solve("data", START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function pick(k) {
    setMode(k);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `best_fit_${mode}`, placement });
  }

  const marks = res && !res.error
    ? [
        ...(res.mx !== undefined ? [{ x: res.mx, y: res.my, label: "mean point" }] : []),
        ...res.marks.map((p) => {
          // Keep each label inside the graph and off the line.
          const right = p.x === Math.max(...res.marks.map((q) => q.x));
          return { ...p, at: right ? (res.m < 0 ? "bl" : "tl") : (res.m < 0 ? "tr" : "br"), label: `(${show(p.x)}, ${show(p.y)})` };
        }),
      ]
    : [];

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Line of best fit calculator">
      <div className="mx-calc__tabs" role="group" aria-label="What do you have?">
        {Object.entries(MODES).map(([k, m]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{m.tab}</button>
        ))}
      </div>
      {mode === "data" ? (
        <div className="mx-calc__row" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
          <label>x-values<textarea rows={2} value={v.xs} onChange={set("xs")} /></label>
          <label>y-values, in the same order<textarea rows={2} value={v.ys} onChange={set("ys")} /></label>
        </div>
      ) : (
        <div className="mx-calc__row mx-calc__row--pair">
          <label>First point: x<input value={v.x1} onChange={set("x1")} autoComplete="off" /></label>
          <label>First point: y<input value={v.y1} onChange={set("y1")} autoComplete="off" /></label>
          <label>Second point: x<input value={v.x2} onChange={set("x2")} autoComplete="off" /></label>
          <label>Second point: y<input value={v.y2} onChange={set("y2")} autoComplete="off" /></label>
        </div>
      )}
      <div className="mx-calc__row">
        <label>Predict y when x is (optional)<input value={v.at} onChange={set("at")} autoComplete="off" /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Find the line</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
            <span>{res.equation}</span>
            {res.pred && <span>{`When x = ${show(res.pred.x)}, y ≈ ${show(res.pred.y)}`}</span>}
          </p>
          <ScatterPlot points={res.points} line={{ m: res.m, c: res.c }} marks={marks} label={`Graph of the line ${res.equation}${res.points.length ? ` through a scatterplot of ${res.points.length} points` : " through your two points"}`} />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} style={{ minWidth: 0, overflowWrap: "anywhere" }} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">{MODES[mode].hint} Answers are rounded to 2 decimal places, or 3 significant figures if they are smaller than 1.</p>
    </form>
  );
}
