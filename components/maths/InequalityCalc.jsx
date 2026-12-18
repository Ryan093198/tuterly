"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, START, EXAMPLES } from "./inequality-engine";
import NumberLine from "./NumberLine";
import { trackEvent } from "@/lib/analytics";

// Linear inequality checker: solves a single or double inequality with each
// step shown, draws the number line, and tests a value if one is given.
// Logic lives in inequality-engine.js.

export default function InequalityCalc({ placement = "inequality_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solve(START.ineq, START.test));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function run(next) {
    const r = solve(next.ineq, next.test);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "linear_inequality", placement });
  }
  function go(e) {
    e?.preventDefault();
    run(v);
  }
  function pick(ex) {
    const next = { ineq: ex, test: "" };
    setV(next);
    run(next);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Linear inequality checker">
      <div className="mx-calc__row" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
        <label>Inequality<input value={v.ineq} onChange={set("ineq")} autoComplete="off" spellCheck={false} inputMode="text" /></label>
      </div>
      <div className="mx-calc__row">
        <label>Test a value (optional)<input value={v.test} onChange={set("test")} autoComplete="off" inputMode="decimal" /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Solve it</button></div>
      <p className="mx-calc__hint" style={{ marginTop: 10 }}>
        Try:{" "}
        {EXAMPLES.map((ex, i) => (
          <span key={ex}>
            <button type="button" className="mx-calc__tab" style={{ padding: "4px 10px", fontSize: 14, margin: "4px 2px" }} onClick={() => pick(ex)}>{ex}</button>
            {i < EXAMPLES.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" style={{ overflowWrap: "anywhere" }}>{res.answer}</p>
          {res.line && <NumberLine line={res.line} label={`Number line showing ${res.answer}`} />}
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} style={{ minWidth: 0, overflowWrap: "anywhere" }} dangerouslySetInnerHTML={{ __html: stepHtml(s.replace(/\*\*([^*]+)\*\*/g, "$1")) }} />)}
          </ol>
          {res.test && (
            res.test.error
              ? <p className="mx-calc__err" role="alert">{res.test.error}</p>
              : <p className="mx-calc__exact" style={{ marginTop: 12, overflowWrap: "anywhere" }} dangerouslySetInnerHTML={{ __html: stepHtml(res.test.text.replace(/\*\*([^*]+)\*\*/g, "$1")) }} />
          )}
        </div>
      )}
      <p className="mx-calc__hint">Type &lt;= for ≤ and &gt;= for ≥. Brackets, fractions such as (x + 1)/3, decimals and double inequalities such as -5 &lt; 2x + 3 &lt;= 11 all work. Use one letter.</p>
    </form>
  );
}
