"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, METHODS } from "./quadratic-equations-engine";
import { trackEvent } from "@/lib/analytics";

// Quadratic equation solver that shows the working for the method the
// student picks: factorising and the null factor law, completing the
// square, or the quadratic formula. Logic lives in
// quadratic-equations-engine.js.

export default function QuadraticMethodsCalc({ placement = "quadratic_methods_calc" }) {
  const [method, setMethod] = useState("factorise");
  const [a, setA] = useState("2");
  const [b, setB] = useState("-5");
  const [c, setC] = useState("-3");
  const [res, setRes] = useState(() => solve("factorise", "2", "-5", "-3"));

  function run(m) {
    const r = solve(m, a, b, c);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `quadratic_${m}`, placement });
  }
  function pick(k) {
    setMethod(k);
    run(k);
  }
  function go(e) {
    e?.preventDefault();
    run(method);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Quadratic equation solver">
      <p className="mx-calc__eq" dangerouslySetInnerHTML={{ __html: stepHtml("Solve $ax^2 + bx + c = 0$") }} />
      <div className="mx-calc__row">
        <label>a<input inputMode="decimal" value={a} onChange={(e) => setA(e.target.value)} /></label>
        <label>b<input inputMode="decimal" value={b} onChange={(e) => setB(e.target.value)} /></label>
        <label>c<input inputMode="decimal" value={c} onChange={(e) => setC(e.target.value)} /></label>
      </div>
      <div className="mx-calc__tabs" role="group" aria-label="Which method?">
        {Object.entries(METHODS).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={method === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          {res.exactTex && <p className="mx-calc__exact" dangerouslySetInnerHTML={{ __html: stepHtml(`Exact: $${res.exactTex}$`) }} />}
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
          {res.tip && <p className="mx-calc__hint" dangerouslySetInnerHTML={{ __html: stepHtml(`Which method? ${res.tip}`) }} />}
        </div>
      )}
      <p className="mx-calc__hint">Rearrange the equation so one side is 0 first. If a term is missing, enter 0 (for x² − 16 = 0, b is 0).</p>
    </form>
  );
}
