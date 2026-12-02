"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES } from "./std-dev-engine";
import { trackEvent } from "@/lib/analytics";

// Standard deviation with the hand-working table: from a list of values or
// from a frequency table. Shows the x − x̄ and (x − x̄)² columns a student
// writes in class, then σ and s. Logic lives in std-dev-engine.js.

export default function StdDevTableCalc({ placement = "std_dev_table_calc" }) {
  const [mode, setMode] = useState("list");
  const [vals, setVals] = useState(MODES.list.start);
  const [res, setRes] = useState(() => solve("list", MODES.list.start));

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `std_dev_${mode}`, placement });
  }
  const set = (k) => (e) => setVals((old) => ({ ...old, [k]: e.target.value }));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Standard deviation calculator with a working table">
      <div className="mx-calc__tabs" role="group" aria-label="How is your data given?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      {mode === "list" ? (
        <label>Your data (separate with commas or spaces)
          <textarea rows={2} value={vals.list ?? ""} onChange={set("list")} />
        </label>
      ) : (
        <div className="mx-calc__row mx-calc__row--pair">
          <label>Values (x)<input value={vals.xs ?? ""} onChange={set("xs")} /></label>
          <label>Frequencies (f)<input value={vals.fs ?? ""} onChange={set("fs")} /></label>
        </div>
      )}
      <div className="mx-calc__btns" style={{ marginTop: 12 }}><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <div className="mx-table mx-table--tight">
            <table>
              <thead>
                <tr>{res.table.head.map((h, i) => <th key={i} scope="col" dangerouslySetInnerHTML={{ __html: stepHtml(h) }} />)}</tr>
              </thead>
              <tbody>
                {res.table.body.map((row, i) => (
                  <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
                ))}
                <tr>{res.table.total.map((c, j) => <th key={j} scope={j === 0 ? "row" : undefined}>{c}</th>)}</tr>
              </tbody>
            </table>
          </div>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">{mode === "freq" ? "Put each value once, with how many times it occurs underneath in the same order. For grouped data, use the class centres as the values." : "The x − x̄ column always adds to 0. If yours doesn’t, the mean is wrong."}</p>
    </form>
  );
}
